import React, { useCallback, useEffect, useState } from 'react';
import { Archive, Plus, Upload } from 'lucide-react';
import { GalleryItem } from '../../types';
import { galleryService } from '../../services/contentService';
import { validateImageFile } from '../../lib/validation';
import { formatDate } from '../../lib/dates';
import { PageHeader } from '../../components/PageHeader';
import { FilterBar } from '../../components/FilterBar';
import { EmptyState, ErrorState, SkeletonRows } from '../../components/States';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useToast } from '../../components/Toast';
import {
  adminInputClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSelectClass,
  FormField,
} from '../../components/FormField';

const ALBUMS: GalleryItem['album'][] = [
  'Workshops',
  'Research Labs',
  'Incubation',
  'Community',
  'People',
];

interface PendingUpload {
  url: string;
  size: number;
  caption: string;
  alt: string;
  album: GalleryItem['album'];
}

export const GalleryPage: React.FC = () => {
  const { showToast } = useToast();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [albumFilter, setAlbumFilter] = useState('all');

  const [pending, setPending] = useState<PendingUpload[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [savingBatch, setSavingBatch] = useState(false);
  const [archiveTarget, setArchiveTarget] = useState<GalleryItem | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await galleryService.list({ search, album: albumFilter }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load gallery.');
    } finally {
      setLoading(false);
    }
  }, [search, albumFilter]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleFilesSelected = (files: FileList | null) => {
    if (!files?.length) return;
    setUploadError(null);
    Array.from(files).forEach((file) => {
      const err = validateImageFile(file);
      if (err) {
        setUploadError(`${file.name}: ${err}`);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPending((prev) => [
            ...prev,
            {
              url: reader.result as string,
              size: file.size,
              caption: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
              alt: '',
              album: 'Workshops',
            },
          ]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSaveBatch = async () => {
    if (pending.some((p) => !p.alt.trim())) {
      setUploadError('Every photo requires descriptive alt text before saving.');
      return;
    }
    setSavingBatch(true);
    setUploadError(null);
    try {
      for (const p of pending) {
        await galleryService.create({
          album: p.album,
          caption: p.caption.trim() || 'Gallery photo',
          alt: p.alt.trim(),
          imageUrl: p.url,
          size: p.size,
          state: 'published',
        });
      }
      showToast(`Added ${pending.length} photo(s) to the gallery.`);
      setPending([]);
      void load();
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setSavingBatch(false);
    }
  };

  const handleArchive = async () => {
    if (!archiveTarget) return;
    try {
      await galleryService.archive(archiveTarget.id);
      showToast('Photo archived.');
      setArchiveTarget(null);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Archive failed.', 'error');
    }
  };

  return (
    <div>
      <PageHeader
        title="Gallery"
        description="Upload and organize photography into albums. Alt text is required for every image."
        action={
          <label className={`${adminPrimaryBtnClass} cursor-pointer`}>
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>Upload photos</span>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              multiple
              className="sr-only"
              onChange={(e) => {
                handleFilesSelected(e.target.files);
                e.target.value = '';
              }}
            />
          </label>
        }
      />

      {uploadError && (
        <div
          role="alert"
          className="mb-4 rounded-[8px] border border-[#fecdca] bg-[#fef3f2] px-4 py-3 text-[13.5px] text-[#b42318]"
        >
          {uploadError}
        </div>
      )}

      {/* Multi-upload staging panel */}
      {pending.length > 0 && (
        <section className="mb-6 rounded-[12px] border border-[#fecdd3] bg-[#fff5f6] p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-sans text-[15px] font-semibold text-[#101828]">
              Complete details for {pending.length} new photo(s)
            </h2>
            <button
              type="button"
              onClick={() => setPending([])}
              className="text-[13px] font-medium text-[#667085] hover:text-[#101828] cursor-pointer"
            >
              Discard all
            </button>
          </div>
          <div className="space-y-3">
            {pending.map((p, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row gap-4 rounded-[10px] border border-[#eaecf0] bg-white p-4"
              >
                <img
                  src={p.url}
                  alt={p.alt || p.caption}
                  className="h-24 w-32 rounded-[8px] object-cover border border-[#eaecf0] shrink-0"
                />
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormField label="Caption" htmlFor={`gal-cap-${idx}`}>
                    <input
                      id={`gal-cap-${idx}`}
                      type="text"
                      value={p.caption}
                      onChange={(e) => {
                        const copy = [...pending];
                        copy[idx].caption = e.target.value;
                        setPending(copy);
                      }}
                      className={adminInputClass}
                    />
                  </FormField>
                  <FormField label="Alt Text" htmlFor={`gal-alt-${idx}`} required>
                    <input
                      id={`gal-alt-${idx}`}
                      type="text"
                      value={p.alt}
                      onChange={(e) => {
                        const copy = [...pending];
                        copy[idx].alt = e.target.value;
                        setPending(copy);
                      }}
                      placeholder="Describe this image…"
                      className={adminInputClass}
                    />
                  </FormField>
                  <FormField label="Album" htmlFor={`gal-alb-${idx}`}>
                    <select
                      id={`gal-alb-${idx}`}
                      value={p.album}
                      onChange={(e) => {
                        const copy = [...pending];
                        copy[idx].album = e.target.value as GalleryItem['album'];
                        setPending(copy);
                      }}
                      className={adminSelectClass}
                    >
                      {ALBUMS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </FormField>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setPending([])}
              className={adminSecondaryBtnClass}
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={savingBatch}
              onClick={handleSaveBatch}
              className={adminPrimaryBtnClass}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{savingBatch ? 'Saving…' : `Save ${pending.length} photo(s)`}</span>
            </button>
          </div>
        </section>
      )}

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search captions or alt text…"
        filters={[
          {
            key: 'album',
            label: 'Filter by album',
            value: albumFilter,
            options: [
              { label: 'All albums', value: 'all' },
              ...ALBUMS.map((a) => ({ label: a, value: a })),
            ],
            onChange: setAlbumFilter,
          },
        ]}
        onClear={() => {
          setSearch('');
          setAlbumFilter('all');
        }}
      />

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : loading ? (
        <SkeletonRows rows={4} />
      ) : items.length === 0 ? (
        <EmptyState
          title="No photos in this view"
          description="Upload images or switch to a different album filter."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#f2f4f7] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="rounded-full bg-[#f9fafb] border border-[#eaecf0] px-2.5 py-0.5 text-[11.5px] font-medium text-[#344054]">
                      {item.album}
                    </span>
                    <span className="text-[11.5px] text-[#667085]">
                      {formatDate(item.uploadedAt)}
                    </span>
                  </div>
                  <p className="font-sans text-[14px] font-medium text-[#101828]">
                    {item.caption}
                  </p>
                  <p className="mt-0.5 font-sans text-[12px] text-[#667085]">
                    Alt: {item.alt}
                  </p>
                </div>
                <div className="flex justify-end pt-2 border-t border-[#eaecf0]">
                  <button
                    type="button"
                    onClick={() => setArchiveTarget(item)}
                    className="inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-[12.5px] font-medium text-[#b42318] hover:bg-[#fef3f2] cursor-pointer"
                  >
                    <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Archive</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(archiveTarget)}
        title="Archive photo?"
        description={`"${archiveTarget?.caption}" will be removed from the public gallery.`}
        confirmLabel="Archive"
        onCancel={() => setArchiveTarget(null)}
        onConfirm={handleArchive}
      />
    </div>
  );
};
