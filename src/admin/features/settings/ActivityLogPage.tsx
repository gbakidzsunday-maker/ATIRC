import React, { useCallback, useEffect, useState } from 'react';
import { ActivityLogEntry } from '../../types';
import { activityService } from '../../services/systemService';
import { ROLE_LABELS } from '../../lib/permissions';
import { formatDateTime } from '../../lib/dates';
import { PageHeader } from '../../components/PageHeader';
import { FilterBar } from '../../components/FilterBar';
import { ColumnDef, DataTable } from '../../components/DataTable';
import { ErrorState } from '../../components/States';

export const ActivityLogPage: React.FC = () => {
  const [rows, setRows] = useState<ActivityLogEntry[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await activityService.list(search));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load activity log.');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    void load();
  }, [load]);

  const columns: ColumnDef<ActivityLogEntry>[] = [
    {
      key: 'at',
      header: 'Timestamp',
      sortable: true,
      sortValue: (e) => new Date(e.at).getTime(),
      render: (e) => (
        <span className="text-[13px] text-[#667085] whitespace-nowrap">
          {formatDateTime(e.at)}
        </span>
      ),
    },
    {
      key: 'actor',
      header: 'Staff Member',
      render: (e) => (
        <div>
          <p className="font-medium text-[#101828]">{e.actorName}</p>
          <p className="text-[12px] text-[#667085]">{ROLE_LABELS[e.actorRole]}</p>
        </div>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      render: (e) => <span className="font-medium text-[#344054]">{e.action}</span>,
    },
    {
      key: 'target',
      header: 'Record',
      render: (e) => (
        <span className="text-[13.5px] text-[#667085]">
          <strong className="font-medium text-[#344054]">{e.targetType}:</strong> {e.targetLabel}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Activity Log"
        description="Read-only audit trail recording sign-ins, content updates, decisions, and administrative actions."
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by staff name, action, or record…"
        onClear={() => setSearch('')}
      />

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        <DataTable
          rows={rows}
          columns={columns}
          loading={loading}
          emptyTitle="No matching activity"
          emptyDescription="Actions taken across the admin panel appear here automatically."
        />
      )}
    </div>
  );
};
