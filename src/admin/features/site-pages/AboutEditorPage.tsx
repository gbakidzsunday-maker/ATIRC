import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Globe, Plus, Save, Trash2 } from 'lucide-react';
import { AboutPageContent, AboutPerson, AboutValue, PublishState } from '../../types';
import { sitePagesService } from '../../services/sitePagesService';
import { makeId } from '../../services/storage';
import { PageHeader } from '../../components/PageHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { FileUpload } from '../../components/FileUpload';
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

type AboutTab = 'story' | 'mvp' | 'values' | 'advisory' | 'team';

const TABS: { key: AboutTab; label: string }[] = [
  { key: 'story', label: 'Headline & story' },
  { key: 'mvp', label: 'Mission / Vision / Purpose' },
  { key: 'values', label: 'Core values' },
  { key: 'advisory', label: 'Advisory board' },
  { key: 'team', label: 'Core team' },
];

export const AboutEditorPage: React.FC = () => {
  const { showToast } = useToast();
  const [data, setData] = useState<AboutPageContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<AboutTab>('story');
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await sitePagesService.getAbout());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load About page.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSave = async (nextState: PublishState) => {
    if (!data) return;
    setSaving(true);
    try {
      const { versions: _v, updatedAt: _u, ...rest } = data;
      const saved = await sitePagesService.saveAbout(
        { ...rest, state: nextState },
        nextState === 'published' ? 'Published About page' : 'Saved About draft'
      );
      setData(saved);
      showToast(nextState === 'published' ? 'About page published.' : 'Draft saved.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Save failed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const moveItem = <T,>(arr: T[], index: number, dir: -1 | 1): T[] => {
    const target = index + dir;
    if (target < 0 || target >= arr.length) return arr;
    const copy = [...arr];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    return copy;
  };

  const updatePersonList = (key: 'advisoryBoard' | 'coreTeam', next: AboutPerson[]) => {
    if (!data) return;
    setData({ ...data, [key]: next });
  };

  if (loading) return <SkeletonRows rows={6} />;
  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!data) return null;

  return (
    <div>
      <PageHeader
        title="About Page Editor"
        description="Update ATIRC headline, story, mission, values, advisory board, and core team."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={data.state} />
            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              className={adminSecondaryBtnClass}
            >
              {showPreview ? 'Hide preview' : 'Preview'}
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
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? 'Saving…' : 'Publish'}</span>
            </button>
          </div>
        }
      />

      {/* Tabs */}
      <div className="mb-5 flex flex-wrap gap-1.5 rounded-[10px] border border-[#eaecf0] bg-white p-1.5">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-[7px] px-3.5 py-2 font-sans text-[13px] font-semibold cursor-pointer ${
              tab === t.key
                ? 'bg-[#fee9ea] text-[#cf1c25]'
                : 'text-[#667085] hover:text-[#101828] hover:bg-[#f9fafb]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          {showPreview ? (
            <PreviewPanel title="About Page Preview">
              <div className="space-y-5">
                <h2 className="font-display font-bold text-[26px] text-[#101828]">
                  {data.headline}
                </h2>
                <p className="text-[14.5px] text-[#667085]">{data.subheadline}</p>
                {data.storyImage && (
                  <img
                    src={data.storyImage}
                    alt={data.storyTitle}
                    className="w-full h-48 object-cover rounded-[10px]"
                  />
                )}
                <div>
                  <h3 className="font-sans font-semibold text-[16px] text-[#101828]">
                    {data.storyTitle}
                  </h3>
                  <p className="mt-1 text-[14px] leading-[22px] text-[#344054] whitespace-pre-line">
                    {data.storyBody}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { l: 'Mission', v: data.mission },
                    { l: 'Vision', v: data.vision },
                    { l: 'Purpose', v: data.purpose },
                  ].map((item) => (
                    <div key={item.l} className="rounded-[8px] border border-[#eaecf0] bg-[#f9fafb] p-3">
                      <p className="text-[12px] font-semibold text-[#cf1c25] uppercase">{item.l}</p>
                      <p className="mt-1 text-[13px] text-[#344054]">{item.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </PreviewPanel>
          ) : (
            <div className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-5">
              {tab === 'story' && (
                <>
                  <FormField label="Headline" htmlFor="ab-headline">
                    <input
                      id="ab-headline"
                      type="text"
                      value={data.headline}
                      onChange={(e) => setData({ ...data, headline: e.target.value })}
                      className={adminInputClass}
                    />
                  </FormField>
                  <FormField label="Subheadline" htmlFor="ab-sub">
                    <textarea
                      id="ab-sub"
                      rows={2}
                      value={data.subheadline}
                      onChange={(e) => setData({ ...data, subheadline: e.target.value })}
                      className={adminTextareaClass}
                    />
                  </FormField>
                  <FormField label="Story Section Title" htmlFor="ab-stitle">
                    <input
                      id="ab-stitle"
                      type="text"
                      value={data.storyTitle}
                      onChange={(e) => setData({ ...data, storyTitle: e.target.value })}
                      className={adminInputClass}
                    />
                  </FormField>
                  <FormField label="Our Story Body" htmlFor="ab-sbody">
                    <textarea
                      id="ab-sbody"
                      rows={6}
                      value={data.storyBody}
                      onChange={(e) => setData({ ...data, storyBody: e.target.value })}
                      className={adminTextareaClass}
                    />
                  </FormField>
                  <FileUpload
                    label="Story Image"
                    mode="image"
                    valueUrl={data.storyImage}
                    valueName={data.storyImage ? 'About story image' : undefined}
                    onSelect={(_f, url) => setData({ ...data, storyImage: url })}
                    onClear={() => setData({ ...data, storyImage: undefined })}
                  />
                </>
              )}

              {tab === 'mvp' && (
                <>
                  <FormField label="Mission" htmlFor="ab-mission">
                    <textarea
                      id="ab-mission"
                      rows={4}
                      value={data.mission}
                      onChange={(e) => setData({ ...data, mission: e.target.value })}
                      className={adminTextareaClass}
                    />
                  </FormField>
                  <FormField label="Vision" htmlFor="ab-vision">
                    <textarea
                      id="ab-vision"
                      rows={4}
                      value={data.vision}
                      onChange={(e) => setData({ ...data, vision: e.target.value })}
                      className={adminTextareaClass}
                    />
                  </FormField>
                  <FormField label="Purpose" htmlFor="ab-purpose">
                    <textarea
                      id="ab-purpose"
                      rows={4}
                      value={data.purpose}
                      onChange={(e) => setData({ ...data, purpose: e.target.value })}
                      className={adminTextareaClass}
                    />
                  </FormField>
                </>
              )}

              {tab === 'values' && (
                <div className="space-y-4">
                  {data.values.map((val, idx) => (
                    <div
                      key={val.id}
                      className="rounded-[10px] border border-[#eaecf0] bg-[#fcfcfd] p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold text-[#667085]">
                          Value #{idx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            aria-label="Move up"
                            onClick={() =>
                              setData({ ...data, values: moveItem(data.values, idx, -1) })
                            }
                            className="p-1 text-[#667085] hover:bg-[#eaecf0] rounded cursor-pointer"
                          >
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label="Move down"
                            onClick={() =>
                              setData({ ...data, values: moveItem(data.values, idx, 1) })
                            }
                            className="p-1 text-[#667085] hover:bg-[#eaecf0] rounded cursor-pointer"
                          >
                            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label="Remove value"
                            onClick={() =>
                              setData({
                                ...data,
                                values: data.values.filter((v) => v.id !== val.id),
                              })
                            }
                            className="p-1 text-[#b42318] hover:bg-[#fef3f2] rounded cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        value={val.title}
                        onChange={(e) => {
                          const next: AboutValue[] = data.values.map((v) =>
                            v.id === val.id ? { ...v, title: e.target.value } : v
                          );
                          setData({ ...data, values: next });
                        }}
                        placeholder="Value title"
                        className={adminInputClass}
                      />
                      <textarea
                        rows={2}
                        value={val.description}
                        onChange={(e) => {
                          const next: AboutValue[] = data.values.map((v) =>
                            v.id === val.id ? { ...v, description: e.target.value } : v
                          );
                          setData({ ...data, values: next });
                        }}
                        placeholder="Short description"
                        className={adminTextareaClass}
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setData({
                        ...data,
                        values: [...data.values, { id: makeId('val'), title: '', description: '' }],
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#cf1c25] hover:underline cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add core value</span>
                  </button>
                </div>
              )}

              {(tab === 'advisory' || tab === 'team') && (
                <div className="space-y-4">
                  {(tab === 'advisory' ? data.advisoryBoard : data.coreTeam).map((person, idx, list) => {
                    const key = tab === 'advisory' ? 'advisoryBoard' : 'coreTeam';
                    return (
                      <div
                        key={person.id}
                        className="rounded-[10px] border border-[#eaecf0] bg-[#fcfcfd] p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12px] font-semibold text-[#667085]">
                            Member #{idx + 1}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              aria-label="Move up"
                              onClick={() => updatePersonList(key, moveItem(list, idx, -1))}
                              className="p-1 text-[#667085] hover:bg-[#eaecf0] rounded cursor-pointer"
                            >
                              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label="Move down"
                              onClick={() => updatePersonList(key, moveItem(list, idx, 1))}
                              className="p-1 text-[#667085] hover:bg-[#eaecf0] rounded cursor-pointer"
                            >
                              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label="Remove member"
                              onClick={() =>
                                updatePersonList(
                                  key,
                                  list.filter((p) => p.id !== person.id)
                                )
                              }
                              className="p-1 text-[#b42318] hover:bg-[#fef3f2] rounded cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={person.name}
                            onChange={(e) =>
                              updatePersonList(
                                key,
                                list.map((p) =>
                                  p.id === person.id ? { ...p, name: e.target.value } : p
                                )
                              )
                            }
                            placeholder="Full name"
                            className={adminInputClass}
                          />
                          <input
                            type="text"
                            value={person.role}
                            onChange={(e) =>
                              updatePersonList(
                                key,
                                list.map((p) =>
                                  p.id === person.id ? { ...p, role: e.target.value } : p
                                )
                              )
                            }
                            placeholder="Role / Title"
                            className={adminInputClass}
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={person.bio}
                          onChange={(e) =>
                            updatePersonList(
                              key,
                              list.map((p) =>
                                p.id === person.id ? { ...p, bio: e.target.value } : p
                              )
                            )
                          }
                          placeholder="Short biography"
                          className={adminTextareaClass}
                        />
                        <FileUpload
                          label="Portrait (optional)"
                          mode="image"
                          valueUrl={person.image}
                          valueName={person.image ? person.name : undefined}
                          onSelect={(_f, url) =>
                            updatePersonList(
                              key,
                              list.map((p) => (p.id === person.id ? { ...p, image: url } : p))
                            )
                          }
                          onClear={() =>
                            updatePersonList(
                              key,
                              list.map((p) =>
                                p.id === person.id ? { ...p, image: undefined } : p
                              )
                            )
                          }
                        />
                      </div>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      const key = tab === 'advisory' ? 'advisoryBoard' : 'coreTeam';
                      const list = tab === 'advisory' ? data.advisoryBoard : data.coreTeam;
                      updatePersonList(key, [
                        ...list,
                        { id: makeId('per'), name: '', role: '', bio: '' },
                      ]);
                    }}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#cf1c25] hover:underline cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add {tab === 'advisory' ? 'advisory board member' : 'team member'}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <VersionHistory
            versions={data.versions}
            onRestore={(snap) => {
              setData({ ...snap.data, versions: data.versions });
              showToast(`Restored version from ${snap.author}. Click Save or Publish to keep.`);
            }}
          />
        </div>
      </div>
    </div>
  );
};
