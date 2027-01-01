import React, { useCallback, useEffect, useState } from 'react';
import { Archive, Edit3, ExternalLink, FileText, Plus, Save, X } from 'lucide-react';
import { PublishState, ResourceDoc } from '../../types';
import { resourcesService } from '../../services/contentService';
import { formatDate, formatFileSize } from '../../lib/dates';
import { validateTitle } from '../../lib/validation';
import { PageHeader } from '../../components/PageHeader';
import { FilterBar } from '../../components/FilterBar';
import { ColumnDef, DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorState } from '../../components/States';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { FileUpload } from '../../components/FileUpload';
import { useToast } from '../../components/Toast';
import {
  adminInputClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSelectClass,
  adminTextareaClass,
  FormField,
} from '../../components/FormField';

const CATEGORIES: ResourceDoc['category'][] = [
  'Research Paper',
  'Research Report',
  'Case Studies',
  'Plan',
  'File',
  'Others',
];

export const ResourcesPage: React.FC = () => {
  const { showToast } = useToast();
  const [rows, setRows] = useState<ResourceDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState<PublishState | 'all'>('all');

  const [editing, setEditing] = useState<ResourceDoc | null | 'new'>(null);
  const [archiveTarget, setArchiveTarget] = useState<ResourceDoc | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ResourceDoc['category']>('Research Paper');
  const [description, setDescription] = useState('');
  const [author, setAuthor] = useState('ATIRC Research');
  const [fileUrl, setFileUrl] = useState<string | undefined>(undefined);
  const [fileName, setFileName] = useState<string | undefined>(undefined);
  const [fileSize, setFileSize] = useState<number | undefined>(undefined);
  const [externalUrl, setExternalUrl] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await resourcesService.list({ search, state: stateFilter }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load resources.');
    } finally {
      setLoading(false);
    }
  }, [search, stateFilter]);

  useEffect(() => {
    void load();
  }, [load]);

  const openEditor = (doc: ResourceDoc | 'new') => {
    setFormError(null);
    if (doc === 'new') {
      setTitle('');
      setCategory('Research Paper');
      setDescription('');
      setAuthor('ATIRC Research');
      setFileUrl(undefined);
      setFileName(undefined);
      setFileSize(undefined);
      setExternalUrl('');
    } else {
      setTitle(doc.title);
      setCategory(doc.category);
      setDescription(doc.description);
      setAuthor(doc.author);
      setFileUrl(doc.fileUrl);
      setFileName(doc.fileName);
      setFileSize(doc.fileSize);
      setExternalUrl(doc.externalUrl ?? '');
    }
    setEditing(doc);
  };

  const handleSave = async (nextState: PublishState) => {
    const tErr = validateTitle(title);
    if (tErr) {
      setFormError(tErr);
      return;
    }
    if (!fileUrl && !externalUrl.trim()) {
      setFormError('Upload a document (PDF/DOCX) or provide an external link.');
      return;
    }
    setSaving(true);
    const payload: Omit<ResourceDoc, 'id' | 'updatedAt'> = {
      title: title.trim(),
      category,
      description: description.trim(),
      author: author.trim() || 'ATIRC Research',
      fileUrl,
      fileName,
      fileSize,
      externalUrl: externalUrl.trim() || undefined,
      state: nextState,
    };
    try {
      if (editing && editing !== 'new') {
        await resourcesService.update(editing.id, payload);
      } else {
        await resourcesService.create(payload);
      }
      showToast(nextState === 'published' ? 'Resource published.' : 'Draft saved.');
      setEditing(null);
      void load();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not save resource.');
    } finally {
      setSaving(false);
    }
  };

  const handleArchive = async () => {
    if (!archiveTarget) return;
    try {
      await resourcesService.archive(archiveTarget.id);
      showToast('Resource archived.');
      setArchiveTarget(null);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Archive failed.', 'error');
    }
  };

  const columns: ColumnDef<ResourceDoc>[] = [
    {
      key: 'title',
      header: 'Resource',
      sortable: true,
      sortValue: (r) => r.title.toLowerCase(),
      render: (r) => (
        <div className="flex items-start gap-2.5 min-w-[200px]">
          <FileText className="h-4 w-4 text-[#cf1c25] mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-medium text-[#101828]">{r.title}</p>
            <p className="text-[12.5px] text-[#667085]">{r.author}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (r) => <span className="text-[13.5px] text-[#344054]">{r.category}</span>,
    },
    {
      key: 'file',
      header: 'Source',
      render: (r) =>
        r.externalUrl ? (
          <span className="inline-flex items-center gap-1 text-[13px] text-[#cf1c25]">
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>External link</span>
          </span>
        ) : (
          <span className="text-[13px] text-[#667085]">
            {r.fileName || 'File'} {r.fileSize ? `(${formatFileSize(r.fileSize)})` : ''}
          </span>
        ),
    },
    {
      key: 'updated',
      header: 'Updated',
      render: (r) => (
        <span className="text-[13px] text-[#667085] whitespace-nowrap">
          {formatDate(r.updatedAt)}
        </span>
      ),
    },
    {
      key: 'state',
      header: 'State',
      render: (r) => <StatusBadge status={r.state} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (r) => (
        <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            aria-label={`Edit ${r.title}`}
            onClick={() => openEditor(r)}
            className="rounded-[6px] p-1.5 text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828] cursor-pointer"
          >
            <Edit3 className="h-4 w-4" aria-hidden="true" />
          </button>
          {r.state !== 'archived' && (
            <button
              type="button"
              aria-label={`Archive ${r.title}`}
              onClick={() => setArchiveTarget(r)}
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
        title="Resources"
        description="Manage downloadable research papers, policy reports, case studies, and external links."
        action={
          <button type="button" onClick={() => openEditor('new')} className={adminPrimaryBtnClass}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add resource</span>
          </button>
        }
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search resources by title or category…"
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
          onRowClick={(r) => openEditor(r)}
          emptyTitle="No resources yet"
          emptyDescription="Upload a PDF/DOCX or link to an external publication."
        />
      )}

      {editing && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#101828]/50 p-4 backdrop-blur-[2px]"
          onClick={() => setEditing(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[580px] max-h-[90vh] overflow-y-auto rounded-[12px] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#eaecf0] px-6 py-4">
              <h2 className="font-sans text-[18px] font-semibold text-[#101828]">
                {editing === 'new' ? 'Add Resource' : 'Edit Resource'}
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setEditing(null)}
                className="rounded-[6px] p-1 text-[#667085] hover:bg-[#f2f4f7] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {formError && (
                <p
                  role="alert"
                  className="rounded-[8px] border border-[#fecdca] bg-[#fef3f2] px-3.5 py-2.5 text-[13.5px] text-[#b42318]"
                >
                  {formError}
                </p>
              )}

              <FormField label="Title" htmlFor="res-title" required>
                <input
                  id="res-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={adminInputClass}
                />
              </FormField>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label="Category" htmlFor="res-cat">
                  <select
                    id="res-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ResourceDoc['category'])}
                    className={adminSelectClass}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </FormField>
                <FormField label="Author" htmlFor="res-author">
                  <input
                    id="res-author"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className={adminInputClass}
                  />
                </FormField>
              </div>

              <FormField label="Description" htmlFor="res-desc">
                <textarea
                  id="res-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={adminTextareaClass}
                />
              </FormField>

              <FileUpload
                label="Upload File (PDF / DOCX)"
                mode="document"
                valueUrl={fileUrl}
                valueName={fileName}
                valueSize={fileSize}
                onSelect={(f, url) => {
                  setFileUrl(url);
                  setFileName(f.name);
                  setFileSize(f.size);
                }}
                onClear={() => {
                  setFileUrl(undefined);
                  setFileName(undefined);
                  setFileSize(undefined);
                }}
              />

              <FormField
                label="Or External URL"
                htmlFor="res-url"
                help="Use this if the publication is hosted outside ATIRC."
              >
                <input
                  id="res-url"
                  type="url"
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder="https://…"
                  className={adminInputClass}
                />
              </FormField>
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-[#eaecf0] px-6 py-4">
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
                {saving ? 'Saving…' : 'Publish'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(archiveTarget)}
        title="Archive resource?"
        description={`"${archiveTarget?.title}" will be hidden from the Resources library.`}
        confirmLabel="Archive"
        onCancel={() => setArchiveTarget(null)}
        onConfirm={handleArchive}
      />
    </div>
  );
};
