import React, { useCallback, useEffect, useState } from 'react';
import { Globe, Plus, Save } from 'lucide-react';
import { AdminUser, LegalPage, PublishState } from '../../types';
import { sitePagesService } from '../../services/sitePagesService';
import { makeId } from '../../services/storage';
import { can } from '../../lib/permissions';
import { formatDate, todayIso } from '../../lib/dates';
import { PageHeader } from '../../components/PageHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { RichTextEditor, RichTextRenderer } from '../../components/RichTextEditor';
import { PreviewPanel } from '../../components/PreviewPanel';
import { VersionHistory } from '../../components/VersionHistory';
import { ErrorState, SkeletonRows } from '../../components/States';
import { useToast } from '../../components/Toast';
import {
  adminInputClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminTextareaClass,
  FormField,
} from '../../components/FormField';

interface LegalPagesPageProps {
  user: AdminUser;
}

export const LegalPagesPage: React.FC<LegalPagesPageProps> = ({ user }) => {
  const { showToast } = useToast();
  const canPublish = can(user.role, 'legal:publish');

  const [pages, setPages] = useState<LegalPage[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [draft, setDraft] = useState<LegalPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await sitePagesService.listLegal();
      setPages(list);
      const first = list.find((p) => p.id === selectedId) ?? list[0] ?? null;
      if (first) {
        setSelectedId(first.id);
        setDraft(first);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load legal pages.');
    } finally {
      setLoading(false);
    }
  }, [selectedId]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSelect = (page: LegalPage) => {
    setSelectedId(page.id);
    setDraft(page);
    setShowPreview(false);
  };

  const handleCreateNew = () => {
    const newPage: LegalPage = {
      id: makeId('legal'),
      slug: 'new-policy',
      title: 'Refund Policy',
      summary: 'Policy governing course enrolment refunds and deferrals.',
      blocks: [{ type: 'h2', text: 'Overview' }, { type: 'p', text: 'Write policy details here.' }],
      lastUpdated: todayIso(),
      requireFreshAcceptance: false,
      state: 'draft',
      versions: [],
    };
    setPages((prev) => [newPage, ...prev]);
    setSelectedId(newPage.id);
    setDraft(newPage);
    setShowPreview(false);
  };

  const handleSave = async (nextState: PublishState) => {
    if (!draft) return;
    if (!draft.title.trim()) {
      showToast('Page title is required.', 'error');
      return;
    }
    setSaving(true);
    try {
      const saved = await sitePagesService.saveLegal(
        { ...draft, state: nextState },
        nextState === 'published' ? `Published ${draft.title}` : `Saved draft for ${draft.title}`
      );
      setPages((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
      setDraft(saved);
      showToast(nextState === 'published' ? 'Legal page published.' : 'Draft saved.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save legal page.', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <SkeletonRows rows={5} />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div>
      <PageHeader
        title="Legal Pages"
        description="Manage Privacy Policy, Terms of Use, Cookie Policy, and custom legal documents with version history."
        action={
          <button type="button" onClick={handleCreateNew} className={adminSecondaryBtnClass}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New legal page</span>
          </button>
        }
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {pages.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => handleSelect(p)}
            className={`inline-flex items-center gap-2 rounded-[8px] border px-3.5 py-2 text-[13.5px] font-medium cursor-pointer ${
              selectedId === p.id
                ? 'border-[#cf1c25] bg-[#fee9ea] text-[#801719]'
                : 'border-[#eaecf0] bg-white text-[#344054] hover:bg-[#f9fafb]'
            }`}
          >
            <span>{p.title}</span>
            <StatusBadge status={p.state} />
          </button>
        ))}
      </div>

      {draft && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#eaecf0]">
              <div>
                <p className="text-[12.5px] text-[#667085]">
                  Last updated: <strong className="text-[#101828]">{formatDate(draft.lastUpdated)}</strong>{' '}
                  (auto-updates on save)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPreview((v) => !v)}
                className={`${adminSecondaryBtnClass} h-[36px] text-[13px]`}
              >
                {showPreview ? 'Edit' : 'Preview'}
              </button>
            </div>

            {showPreview ? (
              <PreviewPanel title={draft.title}>
                <div className="space-y-4">
                  <h1 className="font-display font-bold text-[26px] text-[#101828]">
                    {draft.title}
                  </h1>
                  <p className="text-[13px] text-[#667085]">
                    Last updated {formatDate(draft.lastUpdated)}
                  </p>
                  <p className="text-[14.5px] text-[#344054]">{draft.summary}</p>
                  <RichTextRenderer blocks={draft.blocks} />
                </div>
              </PreviewPanel>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Page Title" htmlFor="leg-title" required>
                    <input
                      id="leg-title"
                      type="text"
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      className={adminInputClass}
                    />
                  </FormField>
                  <FormField label="URL Slug" htmlFor="leg-slug">
                    <input
                      id="leg-slug"
                      type="text"
                      value={draft.slug}
                      onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                      className={adminInputClass}
                    />
                  </FormField>
                </div>

                <FormField label="Short Summary" htmlFor="leg-sum">
                  <textarea
                    id="leg-sum"
                    rows={2}
                    value={draft.summary}
                    onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                    className={adminTextareaClass}
                  />
                </FormField>

                <label className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#344054] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.requireFreshAcceptance}
                    onChange={(e) =>
                      setDraft({ ...draft, requireFreshAcceptance: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
                  />
                  <span>Ask returning users to accept this updated policy again</span>
                </label>

                <div className="space-y-1.5">
                  <span className="block font-sans text-[13.5px] font-medium text-[#344054]">
                    Policy Content
                  </span>
                  <RichTextEditor
                    blocks={draft.blocks}
                    onChange={(blocks) => setDraft({ ...draft, blocks })}
                  />
                </div>
              </>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-[#eaecf0]">
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave('draft')}
                className={adminSecondaryBtnClass}
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>Save draft</span>
              </button>
              {canPublish ? (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave('published')}
                  className={adminPrimaryBtnClass}
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>{saving ? 'Publishing…' : 'Publish'}</span>
                </button>
              ) : (
                <span className="text-[12.5px] text-[#667085]">
                  Only Super Admins can publish legal pages.
                </span>
              )}
            </div>
          </div>

          <VersionHistory
            versions={draft.versions}
            onRestore={(snap) => {
              setDraft({
                ...draft,
                title: snap.data.title,
                summary: snap.data.summary,
                blocks: snap.data.blocks,
                lastUpdated: snap.data.lastUpdated,
              });
              showToast('Restored selected version into the editor.');
            }}
          />
        </div>
      )}
    </div>
  );
};
