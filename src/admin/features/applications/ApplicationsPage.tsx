import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Archive, Download, Plus, UserCheck } from 'lucide-react';
import {
  AdminUser,
  Application,
  ApplicationType,
  Decision,
  ReviewStatus,
} from '../../types';
import { applicationsService } from '../../services/applicationsService';
import { staffService } from '../../services/peopleService';
import { can } from '../../lib/permissions';
import { formatDate } from '../../lib/dates';
import { exportToCsv } from '../../lib/csv';
import { PageHeader } from '../../components/PageHeader';
import { FilterBar } from '../../components/FilterBar';
import { ColumnDef, DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorState } from '../../components/States';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useToast } from '../../components/Toast';
import { adminPrimaryBtnClass, adminSecondaryBtnClass, adminSelectClass } from '../../components/FormField';

interface ApplicationsPageProps {
  user: AdminUser;
}

const APP_TYPES: ApplicationType[] = [
  'Job Application',
  'Internship',
  'Incubation',
  'Research',
  'Consultancy',
];
const REVIEW_STATUSES: ReviewStatus[] = ['New', 'Under Review', 'Reviewed'];
const DECISIONS: Decision[] = ['Pending', 'Accepted', 'Declined'];

export const ApplicationsPage: React.FC<ApplicationsPageProps> = ({ user }) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const search = searchParams.get('q') ?? '';
  const typeFilter = (searchParams.get('type') ?? 'all') as ApplicationType | 'all';
  const statusFilter = (searchParams.get('status') ?? 'all') as ReviewStatus | 'all';
  const decisionFilter = (searchParams.get('decision') ?? 'all') as Decision | 'all';
  const includeArchived = searchParams.get('archived') === '1';

  const [rows, setRows] = useState<Application[]>([]);
  const [staff, setStaff] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkStatus, setBulkStatus] = useState<ReviewStatus | ''>('');
  const [bulkReviewer, setBulkReviewer] = useState('');
  const [archiveConfirmOpen, setArchiveConfirmOpen] = useState(false);

  const staffMap = useMemo(
    () => new Map(staff.map((s) => [s.id, s.name])),
    [staff]
  );

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === '0') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [apps, staffList] = await Promise.all([
        applicationsService.list({
          search,
          type: typeFilter,
          status: statusFilter,
          decision: decisionFilter,
          includeArchived,
        }),
        staffService.list(),
      ]);
      setRows(apps);
      setStaff(staffList);
      setSelectedIds([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load applications.');
    } finally {
      setLoading(false);
    }
  }, [search, typeFilter, statusFilter, decisionFilter, includeArchived]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleBulkStatus = async () => {
    if (!bulkStatus || selectedIds.length === 0) return;
    try {
      const count = await applicationsService.bulkUpdate(selectedIds, { status: bulkStatus });
      showToast(`Updated status to ${bulkStatus} for ${count} application(s).`);
      setBulkStatus('');
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Bulk update failed.', 'error');
    }
  };

  const handleBulkAssign = async () => {
    if (!bulkReviewer || selectedIds.length === 0) return;
    try {
      const count = await applicationsService.bulkUpdate(selectedIds, { reviewerId: bulkReviewer });
      showToast(`Assigned reviewer to ${count} application(s).`);
      setBulkReviewer('');
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Assignment failed.', 'error');
    }
  };

  const handleBulkArchive = async () => {
    try {
      const count = await applicationsService.bulkUpdate(selectedIds, { archived: true });
      showToast(`Archived ${count} application(s).`);
      setArchiveConfirmOpen(false);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Archive failed.', 'error');
    }
  };

  const handleExport = () => {
    const sourceRows =
      selectedIds.length > 0 ? rows.filter((r) => selectedIds.includes(r.id)) : rows;
    exportToCsv(
      'atirc-applications.csv',
      ['Reference', 'Applicant', 'Email', 'Type', 'Opportunity', 'Date', 'Status', 'Decision', 'Reviewer', 'Source'],
      sourceRows.map((r) => [
        r.id,
        r.applicant.name,
        r.applicant.email,
        r.type,
        r.opportunityTitle,
        formatDate(r.submittedAt),
        r.status,
        r.decision,
        r.reviewerId ? staffMap.get(r.reviewerId) ?? 'Unassigned' : 'Unassigned',
        r.source === 'admin' ? 'Added by admin' : 'Website',
      ])
    );
    showToast(`Exported ${sourceRows.length} application(s) to CSV.`);
  };

  const columns: ColumnDef<Application>[] = [
    {
      key: 'id',
      header: 'Reference',
      sortable: true,
      sortValue: (r) => r.id,
      render: (r) => (
        <div className="space-y-0.5">
          <span className="font-mono text-[12.5px] font-medium text-[#344054]">{r.id}</span>
          {r.source === 'admin' && (
            <div>
              <StatusBadge status="admin" />
            </div>
          )}
        </div>
      ),
    },
    {
      key: 'applicant',
      header: 'Applicant',
      sortable: true,
      sortValue: (r) => r.applicant.name.toLowerCase(),
      render: (r) => (
        <div className="min-w-[160px]">
          <p className="font-medium text-[#101828]">{r.applicant.name}</p>
          <p className="text-[12.5px] text-[#667085]">{r.applicant.email}</p>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      sortValue: (r) => r.type,
      render: (r) => <span className="whitespace-nowrap text-[13.5px]">{r.type}</span>,
    },
    {
      key: 'opportunity',
      header: 'Opportunity',
      render: (r) => (
        <span className="block max-w-[220px] truncate text-[13.5px] text-[#344054]">
          {r.opportunityTitle}
        </span>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      sortValue: (r) => new Date(r.submittedAt).getTime(),
      render: (r) => (
        <span className="whitespace-nowrap text-[13px] text-[#667085]">
          {formatDate(r.submittedAt)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: 'decision',
      header: 'Decision',
      sortable: true,
      sortValue: (r) => r.decision,
      render: (r) => <StatusBadge status={r.decision} />,
    },
    {
      key: 'reviewer',
      header: 'Reviewer',
      render: (r) => (
        <span className="whitespace-nowrap text-[13px] text-[#667085]">
          {r.reviewerId ? staffMap.get(r.reviewerId) ?? 'Assigned' : 'Unassigned'}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Applications"
        description="Track, filter, assign, and review submissions across jobs, internships, incubation, research, and consultancy."
        action={
          <>
            {can(user.role, 'applications:export') && (
              <button type="button" onClick={handleExport} className={adminSecondaryBtnClass}>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            )}
            {can(user.role, 'applications:add') && (
              <Link to="/applications/new" className={adminPrimaryBtnClass}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add application</span>
              </Link>
            )}
          </>
        }
      />

      <FilterBar
        search={search}
        onSearchChange={(v) => setParam('q', v)}
        searchPlaceholder="Search by reference, name, email, or opportunity…"
        filters={[
          {
            key: 'type',
            label: 'Filter by type',
            value: typeFilter,
            options: [
              { label: 'All types', value: 'all' },
              ...APP_TYPES.map((t) => ({ label: t, value: t })),
            ],
            onChange: (v) => setParam('type', v),
          },
          {
            key: 'status',
            label: 'Filter by status',
            value: statusFilter,
            options: [
              { label: 'All statuses', value: 'all' },
              ...REVIEW_STATUSES.map((s) => ({ label: s, value: s })),
            ],
            onChange: (v) => setParam('status', v),
          },
          {
            key: 'decision',
            label: 'Filter by decision',
            value: decisionFilter,
            options: [
              { label: 'All decisions', value: 'all' },
              ...DECISIONS.map((d) => ({ label: d, value: d })),
            ],
            onChange: (v) => setParam('decision', v),
          },
        ]}
        onClear={() => setSearchParams({}, { replace: true })}
        extra={
          <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#344054] cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={includeArchived}
              onChange={(e) => setParam('archived', e.target.checked ? '1' : '0')}
              className="h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
            />
            <span>Show archived</span>
          </label>
        }
      />

      {/* Bulk actions bar */}
      {selectedIds.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-[10px] border border-[#fecdd3] bg-[#fee9ea]/50 px-4 py-3">
          <span className="font-sans text-[13.5px] font-semibold text-[#801719]">
            {selectedIds.length} selected
          </span>

          {can(user.role, 'applications:review') && (
            <div className="flex items-center gap-1.5">
              <select
                aria-label="Bulk status"
                value={bulkStatus}
                onChange={(e) => setBulkStatus(e.target.value as ReviewStatus | '')}
                className={`${adminSelectClass} h-[36px] text-[13px] min-w-[140px]`}
              >
                <option value="">Set status…</option>
                {REVIEW_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={!bulkStatus}
                onClick={handleBulkStatus}
                className={`${adminSecondaryBtnClass} h-[36px] px-3 text-[13px]`}
              >
                Apply
              </button>
            </div>
          )}

          {can(user.role, 'applications:assign') && (
            <div className="flex items-center gap-1.5">
              <select
                aria-label="Bulk assign reviewer"
                value={bulkReviewer}
                onChange={(e) => setBulkReviewer(e.target.value)}
                className={`${adminSelectClass} h-[36px] text-[13px] min-w-[156px]`}
              >
                <option value="">Assign reviewer…</option>
                {staff
                  .filter((s) => s.active)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
              </select>
              <button
                type="button"
                disabled={!bulkReviewer}
                onClick={handleBulkAssign}
                className={`${adminSecondaryBtnClass} h-[36px] px-3 text-[13px]`}
              >
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Assign</span>
              </button>
            </div>
          )}

          {can(user.role, 'applications:archive') && (
            <button
              type="button"
              onClick={() => setArchiveConfirmOpen(true)}
              className="ml-auto inline-flex h-[36px] items-center gap-1.5 rounded-[8px] border border-[#fecdca] bg-white px-3 text-[13px] font-semibold text-[#b42318] hover:bg-[#fef3f2] cursor-pointer"
            >
              <Archive className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Archive</span>
            </button>
          )}
        </div>
      )}

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        <DataTable
          rows={rows}
          columns={columns}
          loading={loading}
          selectable
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          onRowClick={(r) => navigate(`/applications/${r.id}`)}
          emptyTitle="No applications match"
          emptyDescription="Adjust your search or filters, or manually log an application received by email or post."
          renderMobileCard={(r) => (
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-[14px] text-[#101828]">{r.applicant.name}</p>
                  <p className="text-[12px] text-[#667085]">{r.id} · {r.type}</p>
                </div>
                <StatusBadge status={r.status} />
              </div>
              <p className="text-[13px] text-[#344054] truncate">{r.opportunityTitle}</p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[12px] text-[#667085]">{formatDate(r.submittedAt)}</span>
                <StatusBadge status={r.decision} />
              </div>
            </div>
          )}
        />
      )}

      <ConfirmDialog
        open={archiveConfirmOpen}
        title="Archive selected applications?"
        description={`${selectedIds.length} application(s) will be moved to the archive and hidden from the default list.`}
        confirmLabel="Archive"
        onCancel={() => setArchiveConfirmOpen(false)}
        onConfirm={handleBulkArchive}
      />
    </div>
  );
};
