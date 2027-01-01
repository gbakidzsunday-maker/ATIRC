import React, { useCallback, useEffect, useState } from 'react';
import { Archive, Edit3, Plus, Save, X } from 'lucide-react';
import { NewsKind, NewsPost, PublishState, RichBlock } from '../../types';
import { newsService } from '../../services/contentService';
import { formatDate, todayIso } from '../../lib/dates';
import { validateRequired, validateTitle } from '../../lib/validation';
import { PageHeader } from '../../components/PageHeader';
import { FilterBar } from '../../components/FilterBar';
import { ColumnDef, DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorState } from '../../components/States';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { FileUpload } from '../../components/FileUpload';
import { RichTextEditor, RichTextRenderer } from '../../components/RichTextEditor';
import { PreviewPanel } from '../../components/PreviewPanel';
import { useToast } from '../../components/Toast';
import {
  adminInputClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSelectClass,
  adminTextareaClass,
  FormField,
} from '../../components/FormField';

export const NewsPage: React.FC = () => {
  const { showToast } = useToast();
  const [rows, setRows] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState<PublishState | 'all'>('all');

  const [editing, setEditing] = useState<NewsPost | null | 'new'>(null);
  const [archiveTarget, setArchiveTarget] = useState<NewsPost | null>(null);

  // Editor form state
  const [kind, setKind] = useState<NewsKind>('news');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<NewsPost['category']>('News');
  const [excerpt, setExcerpt] = useState('');
  const [body, setBody] = useState<RichBlock[]>([{ type: 'p', text: '' }]);
  const [author, setAuthor] = useState('ATIRC Editorial');
  const [publishDate, setPublishDate] = useState(todayIso());
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [venue, setVenue] = useState('');
  const [coverImage, setCoverImage] = useState<string | undefined>(undefined);
  const [coverAlt, setCoverAlt] = useState('');
  const [postState, setPostState] = useState<PublishState>('draft');
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await newsService.list({ search, state: stateFilter }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load news posts.');
    } finally {
      setLoading(false);
    }
  }, [search, stateFilter]);

  useEffect(() => {
    void load();
  }, [load]);

  const openEditor = (post: NewsPost | 'new') => {
    setFormError(null);
    setPreviewMode(false);
    if (post === 'new') {
      setKind('news');
      setTitle('');
      setCategory('News');
      setExcerpt('');
      setBody([{ type: 'p', text: '' }]);
      setAuthor('ATIRC Editorial');
      setPublishDate(todayIso());
      setEventDate('');
      setEventTime('');
      setVenue('');
      setCoverImage(undefined);
      setCoverAlt('');
      setPostState('draft');
    } else {
      setKind(post.kind);
      setTitle(post.title);
      setCategory(post.category);
      setExcerpt(post.excerpt);
      setBody(post.body.length ? post.body : [{ type: 'p', text: '' }]);
      setAuthor(post.author);
      setPublishDate(post.publishDate);
      setEventDate(post.eventDate ?? '');
      setEventTime(post.eventTime ?? '');
      setVenue(post.venue ?? '');
      setCoverImage(post.coverImage);
      setCoverAlt(post.coverAlt ?? '');
      setPostState(post.state);
    }
    setEditing(post);
  };

  const handleSave = async (nextState: PublishState) => {
    const titleErr = validateTitle(title);
    const excerptErr = validateRequired(excerpt, 'Excerpt');
    if (titleErr || excerptErr) {
      setFormError(titleErr || excerptErr);
      return;
    }
    if (coverImage && !coverAlt.trim()) {
      setFormError('Cover image alt text is required.');
      return;
    }
    setSaving(true);
    setFormError(null);
    const payload: Omit<NewsPost, 'id' | 'updatedAt'> = {
      kind,
      title: title.trim(),
      category,
      excerpt: excerpt.trim(),
      body,
      author: author.trim() || 'ATIRC Editorial',
      publishDate,
      eventDate: kind === 'event' ? eventDate : undefined,
      eventTime: kind === 'event' ? eventTime : undefined,
      venue: kind === 'event' ? venue : undefined,
      coverImage,
      coverAlt: coverAlt.trim() || undefined,
      state: nextState,
    };
    try {
      if (editing && editing !== 'new') {
        await newsService.update(editing.id, payload);
      } else {
        await newsService.create(payload);
      }
      showToast(nextState === 'published' ? 'Post published.' : 'Draft saved.');
      setEditing(null);
      void load();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to save post.');
    } finally {
      setSaving(false);
    }
  };

  const handleArchive = async () => {
    if (!archiveTarget) return;
    try {
      await newsService.archive(archiveTarget.id);
      showToast('Post archived.');
      setArchiveTarget(null);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Archive failed.', 'error');
    }
  };

  const columns: ColumnDef<NewsPost>[] = [
    {
      key: 'title',
      header: 'Post',
      sortable: true,
      sortValue: (p) => p.title.toLowerCase(),
      render: (p) => (
        <div className="min-w-[200px]">
          <p className="font-medium text-[#101828]">{p.title}</p>
          <p className="text-[12.5px] text-[#667085]">{p.author}</p>
        </div>
      ),
    },
    {
      key: 'kind',
      header: 'Type',
      render: (p) => (
        <span className="capitalize text-[13.5px] text-[#344054]">
          {p.kind} · {p.category}
        </span>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      render: (p) => (
        <span className="text-[13px] text-[#667085] whitespace-nowrap">
          {formatDate(p.kind === 'event' && p.eventDate ? p.eventDate : p.publishDate)}
        </span>
      ),
    },
    {
      key: 'state',
      header: 'State',
      render: (p) => <StatusBadge status={p.state} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (p) => (
        <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            aria-label={`Edit ${p.title}`}
            onClick={() => openEditor(p)}
            className="rounded-[6px] p-1.5 text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828] cursor-pointer"
          >
            <Edit3 className="h-4 w-4" aria-hidden="true" />
          </button>
          {p.state !== 'archived' && (
            <button
              type="button"
              aria-label={`Archive ${p.title}`}
              onClick={() => setArchiveTarget(p)}
              className="rounded-[6px] p-1.5 text-[#b42318] hover:bg-[#fef3f2] cursor-pointer"
            >
              <Archive className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="News & Events"
        description="Publish announcements, articles, and upcoming events with structured rich text."
        action={
          <button type="button" onClick={() => openEditor('new')} className={adminPrimaryBtnClass}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New post</span>
          </button>
        }
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search posts by title or author…"
        filters={[
          {
            key: 'state',
            label: 'State',
            value: stateFilter,
            options: [
              { label: 'All states', value: 'all' },
              { label: 'Draft', value: 'draft' },
              { label: 'Published', value: 'published' },
              { label: 'Archived', value: 'archived' },
            ],
            onChange: (v) => setStateFilter(v as PublishState | 'all'),
          },
        ]}
        onClear={() => {
          setSearch('');
          setStateFilter('all');
        }}
      />

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        <DataTable
          rows={rows}
          columns={columns}
          loading={loading}
          onRowClick={(p) => openEditor(p)}
          emptyTitle="No news or events"
          emptyDescription="Create your first news update or event announcement."
        />
      )}

      {/* Editor drawer modal */}
      {editing && (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-[#101828]/50 backdrop-blur-[2px]"
          onClick={() => setEditing(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-[760px] overflow-y-auto bg-white shadow-2xl flex flex-col"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#eaecf0] bg-white px-6 py-4">
              <div className="flex items-center gap-2.5">
                <h2 className="font-sans text-[18px] font-semibold text-[#101828]">
                  {editing === 'new' ? 'New News / Event' : 'Edit Post'}
                </h2>
                <StatusBadge status={postState} />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewMode((v) => !v)}
                  className={`${adminSecondaryBtnClass} h-[36px] text-[13px]`}
                >
                  {previewMode ? 'Edit' : 'Preview'}
                </button>
                <button
                  type="button"
                  aria-label="Close editor"
                  onClick={() => setEditing(null)}
                  className="rounded-[6px] p-1.5 text-[#667085] hover:bg-[#f2f4f7] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 p-6 space-y-5">
              {previewMode ? (
                <PreviewPanel title="Post Preview">
                  <article className="space-y-4">
                    {coverImage && (
                      <img
                        src={coverImage}
                        alt={coverAlt || title}
                        className="w-full h-52 object-cover rounded-[10px]"
                      />
                    )}
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#667085]">
                      <span className="font-semibold text-[#cf1c25] uppercase">{category}</span>
                      <span>· {formatDate(publishDate)}</span>
                      <span>· {author}</span>
                    </div>
                    <h1 className="font-display font-bold text-[26px] text-[#101828]">
                      {title || 'Untitled Post'}
                    </h1>
                    {kind === 'event' && (eventDate || venue) && (
                      <div className="rounded-[8px] border border-[#eaecf0] bg-[#f9fafb] px-4 py-3 text-[13px] text-[#344054]">
                        {eventDate && <span>Date: {formatDate(eventDate)} </span>}
                        {eventTime && <span>· {eventTime} </span>}
                        {venue && <span>· {venue}</span>}
                      </div>
                    )}
                    <RichTextRenderer blocks={body} />
                  </article>
                </PreviewPanel>
              ) : (
                <>
                  {formError && (
                    <p
                      role="alert"
                      className="rounded-[8px] border border-[#fecdca] bg-[#fef3f2] px-3.5 py-2.5 text-[13.5px] text-[#b42318]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField label="Post Type" htmlFor="news-kind">
                      <select
                        id="news-kind"
                        value={kind}
                        onChange={(e) => setKind(e.target.value as NewsKind)}
                        className={adminSelectClass}
                      >
                        <option value="news">News Article</option>
                        <option value="event">Event</option>
                      </select>
                    </FormField>
                    <FormField label="Category" htmlFor="news-cat">
                      <select
                        id="news-cat"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as NewsPost['category'])}
                        className={adminSelectClass}
                      >
                        <option value="News">News</option>
                        <option value="Announcements">Announcements</option>
                        <option value="Learning">Learning</option>
                        <option value="Events">Events</option>
                        <option value="Others">Others</option>
                      </select>
                    </FormField>
                  </div>

                  <FormField label="Headline" htmlFor="news-title" required>
                    <input
                      id="news-title"
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className={adminInputClass}
                      placeholder="Clear, compelling title…"
                    />
                  </FormField>

                  <FormField label="Excerpt" htmlFor="news-excerpt" required>
                    <textarea
                      id="news-excerpt"
                      rows={2}
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                      className={adminTextareaClass}
                      placeholder="Short preview text shown on listing cards…"
                    />
                  </FormField>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField label="Author" htmlFor="news-author">
                      <input
                        id="news-author"
                        type="text"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className={adminInputClass}
                      />
                    </FormField>
                    <FormField label="Publish Date" htmlFor="news-pubdate">
                      <input
                        id="news-pubdate"
                        type="date"
                        value={publishDate}
                        onChange={(e) => setPublishDate(e.target.value)}
                        className={adminInputClass}
                      />
                    </FormField>
                  </div>

                  {kind === 'event' && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-[8px] border border-[#eaecf0] bg-[#f9fafb] p-4">
                      <FormField label="Event Date" htmlFor="evt-date">
                        <input
                          id="evt-date"
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className={adminInputClass}
                        />
                      </FormField>
                      <FormField label="Event Time" htmlFor="evt-time">
                        <input
                          id="evt-time"
                          type="text"
                          value={eventTime}
                          onChange={(e) => setEventTime(e.target.value)}
                          placeholder="10:00 AM WAT"
                          className={adminInputClass}
                        />
                      </FormField>
                      <FormField label="Venue" htmlFor="evt-venue">
                        <input
                          id="evt-venue"
                          type="text"
                          value={venue}
                          onChange={(e) => setVenue(e.target.value)}
                          placeholder="Abuja / Virtual"
                          className={adminInputClass}
                        />
                      </FormField>
                    </div>
                  )}

                  <FileUpload
                    label="Cover Image"
                    mode="image"
                    valueUrl={coverImage}
                    valueName={coverImage ? 'Cover image' : undefined}
                    onSelect={(_f, url) => setCoverImage(url)}
                    onClear={() => {
                      setCoverImage(undefined);
                      setCoverAlt('');
                    }}
                  />

                  {coverImage && (
                    <FormField label="Cover Image Alt Text" htmlFor="news-alt" required>
                      <input
                        id="news-alt"
                        type="text"
                        value={coverAlt}
                        onChange={(e) => setCoverAlt(e.target.value)}
                        className={adminInputClass}
                      />
                    </FormField>
                  )}

                  <div className="space-y-1.5">
                    <span className="block font-sans text-[13.5px] font-medium text-[#344054]">
                      Body Content
                    </span>
                    <RichTextEditor blocks={body} onChange={setBody} />
                  </div>
                </>
              )}
            </div>

            <div className="sticky bottom-0 flex items-center justify-end gap-2.5 border-t border-[#eaecf0] bg-white px-6 py-4">
              <button type="button" onClick={() => setEditing(null)} className={adminSecondaryBtnClass}>
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave('draft')}
                className={adminSecondaryBtnClass}
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>Save draft</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave('published')}
                className={adminPrimaryBtnClass}
              >
                {saving ? 'Publishing…' : 'Publish'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(archiveTarget)}
        title="Archive post?"
        description={`"${archiveTarget?.title}" will be archived and removed from News & Events.`}
        confirmLabel="Archive"
        onCancel={() => setArchiveTarget(null)}
        onConfirm={handleArchive}
      />
    </div>
  );
};
