import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Archive, Copy, Edit3, Eye, Plus, Globe, Lock } from 'lucide-react';
import { AdminUser, ApplicationType, Opportunity, PublishState } from '../../types';
import { opportunitiesService } from '../../services/opportunitiesService';
import { can } from '../../lib/permissions';
import { formatDate, isClosingWithinDays } from '../../lib/dates';
import { PageHeader } from '../../components/PageHeader';
import { FilterBar } from '../../components/FilterBar';
import { ColumnDef, DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorState } from '../../components/States';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { PreviewPanel } from '../../components/PreviewPanel';
import { useToast } from '../../components/Toast';
import { adminPrimaryBtnClass, adminSecondaryBtnClass } from '../../components/FormField';

interface OpportunitiesPageProps {
  user: AdminUser;
}

const OPP_TYPES: ApplicationType[] = [
  'Job Application',
  'Internship',
  'Incubation',
  'Research',
  'Consultancy',
];

export const OpportunitiesPage: React.FC<OpportunitiesPageProps> = ({ user }) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const search = searchParams.get('q') ?? '';
  const typeFilter = (searchParams.get('type') ?? 'all') as ApplicationType | 'all';
  const stateFilter = (searchParams.get('state') ?? 'all') as PublishState | 'all';

  const [rows, setRows] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [previewOpp, setPreviewOpp] = useState<Opportunity | null>(null);
  const [archiveTarget, setArchiveTarget] = useState<Opportunity | null>(null);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await opportunitiesService.list({
        search,
        type: typeFilter,
        state: stateFilter,
      });
      setRows(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load opportunities.');
    } finally {
      setLoading(false);
    }
  }, [search, typeFilter, stateFilter]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleStateChange = async (opp: Opportunity, state: PublishState) => {
    try {
      await opportunitiesService.update(opp.id, { state });
      showToast(`"${opp.title}" marked as ${state}.`);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not update state.', 'error');
    }
  };

  const handleDuplicate = async (opp: Opportunity) => {
    try {
      const copy = await opportunitiesService.duplicate(opp.id);
      showToast(`Created draft copy "${copy.title}".`);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Duplicate failed.', 'error');
    }
  };

  const handleArchive = async () => {
    if (!archiveTarget) return;
    try {
      await opportunitiesService.archive(archiveTarget.id);
      showToast(`Archived "${archiveTarget.title}".`);
      setArchiveTarget(null);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Archive failed.', 'error');
    }
  };

  const canEdit = can(user.role, 'opportunities:edit');
  const canPublish = can(user.role, 'opportunities:publish');
  const canArchive = can(user.role, 'opportunities:archive');

  const columns: ColumnDef<Opportunity>[] = [
    {
      key: 'title',
      header: 'Opportunity',
      sortable: true,
      sortValue: (o) => o.title.toLowerCase(),
      render: (o) => (
        <div className="min-w-[200px]">
          <p className="font-medium text-[#101828]">{o.title}</p>
          <p className="text-[12.5px] text-[#667085]">{o.location}</p>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      sortValue: (o) => o.type,
      render: (o) => <span className="whitespace-nowrap text-[13.5px]">{o.type}</span>,
    },
    {
      key: 'deadline',
      header: 'Deadline',
      sortable: true,
      sortValue: (o) => o.deadline,
      render: (o) => {
        const urgent = o.state === 'published' && isClosingWithinDays(o.deadline, 7);
        return (
          <div className="whitespace-nowrap">
            <span className="text-[13.5px] text-[#344054]">{formatDate(o.deadline)}</span>
            {urgent && (
              <span className="ml-2 rounded-full bg-[#fff7ed] border border-[#fed7aa] px-2 py-0.5 text-[11px] font-medium text-[#c2410c]">
                Soon
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: 'state',
      header: 'State',
      sortable: true,
      sortValue: (o) => o.state,
      render: (o) => <StatusBadge status={o.state} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (o) => (
        <div
          className="flex items-center justify-end gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            title="Preview"
            aria-label={`Preview ${o.title}`}
            onClick={() => setPreviewOpp(o)}
            className="rounded-[6px] p-1.5 text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828] cursor-pointer"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
          </button>
          {canEdit && (
            <Link
              to={`/opportunities/${o.id}`}
              title="Edit"
              aria-label={`Edit ${o.title}`}
              className="rounded-[6px] p-1.5 text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828]"
            >
              <Edit3 className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          {canEdit && (
            <button
              type="button"
              title="Duplicate as draft"
              aria-label={`Duplicate ${o.title}`}
              onClick={() => handleDuplicate(o)}
              className="rounded-[6px] p-1.5 text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828] cursor-pointer"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          {canPublish && o.state !== 'published' && o.state !== 'archived' && (
            <button
              type="button"
              title="Publish"
              aria-label={`Publish ${o.title}`}
              onClick={() => handleStateChange(o, 'published')}
              className="rounded-[6px] p-1.5 text-[#15803d] hover:bg-[#ecfdf3] cursor-pointer"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          {canPublish && o.state === 'published' && (
            <button
              type="button"
              title="Close applications"
              aria-label={`Close ${o.title}`}
              onClick={() => handleStateChange(o, 'closed')}
              className="rounded-[6px] p-1.5 text-[#b45309] hover:bg-[#fff7ed] cursor-pointer"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          {canArchive && o.state !== 'archived' && (
            <button
              type="button"
              title="Archive"
              aria-label={`Archive ${o.title}`}
              onClick={() => setArchiveTarget(o)}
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
        title="Opportunities"
        description="Manage jobs, internships, incubation cohorts, research calls, and consultancy openings."
        action={
          canEdit && (
            <Link to="/opportunities/new" className={adminPrimaryBtnClass}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>New Opportunity</span>
            </Link>
          )
        }
      />

      <FilterBar
        search={search}
        onSearchChange={(v) => setParam('q', v)}
        searchPlaceholder="Search opportunities by title or location…"
        filters={[
          {
            key: 'type',
            label: 'Filter by type',
            value: typeFilter,
            options: [
              { label: 'All types', value: 'all' },
              ...OPP_TYPES.map((t) => ({ label: t, value: t })),
            ],
            onChange: (v) => setParam('type', v),
          },
          {
            key: 'state',
            label: 'Filter by state',
            value: stateFilter,
            options: [
              { label: 'All states', value: 'all' },
              { label: 'Draft', value: 'draft' },
              { label: 'Published', value: 'published' },
              { label: 'Closed', value: 'closed' },
              { label: 'Archived', value: 'archived' },
            ],
            onChange: (v) => setParam('state', v),
          },
        ]}
        onClear={() => setSearchParams({}, { replace: true })}
      />

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        <DataTable
          rows={rows}
          columns={columns}
          loading={loading}
          onRowClick={canEdit ? (o) => navigate(`/opportunities/${o.id}`) : undefined}
          emptyTitle="No opportunities found"
          emptyDescription="Create a new opening or adjust your filters to see existing records."
        />
      )}

      {/* Preview drawer/modal */}
      {previewOpp && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#101828]/50 p-4 backdrop-blur-[2px]"
          onClick={() => setPreviewOpp(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[780px] max-h-[90vh] overflow-y-auto rounded-[12px] bg-white p-5 shadow-2xl space-y-4"
          >
            <PreviewPanel title={`Preview: ${previewOpp.title}`}>
              <div className="space-y-4">
                {previewOpp.image && (
                  <img
                    src={previewOpp.image}
                    alt={previewOpp.imageAlt || previewOpp.title}
                    className="w-full h-48 object-cover rounded-[10px]"
                  />
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={previewOpp.state} />
                  <span className="text-[12.5px] font-medium text-[#cf1c25]">{previewOpp.type}</span>
                  <span className="text-[12.5px] text-[#667085]">· {previewOpp.location}</span>
                </div>
                <h2 className="font-display font-bold text-[24px] text-[#101828]">
                  {previewOpp.title}
                </h2>
                <p className="text-[14.5px] text-[#344054]">{previewOpp.summary}</p>
                <p className="text-[14px] leading-[22px] text-[#475467] whitespace-pre-line">
                  {previewOpp.description}
                </p>
                {previewOpp.requirements.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-[14px] text-[#101828] mb-2">Requirements</h3>
                    <ul className="list-disc pl-5 space-y-1 text-[13.5px] text-[#344054]">
                      {previewOpp.requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </PreviewPanel>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPreviewOpp(null)}
                className={adminSecondaryBtnClass}
              >
                Close preview
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(archiveTarget)}
        title="Archive opportunity?"
        description={`"${archiveTarget?.title}" will be archived and removed from public listings.`}
        confirmLabel="Archive"
        onCancel={() => setArchiveTarget(null)}
        onConfirm={handleArchive}
      />
    </div>
  );
};
