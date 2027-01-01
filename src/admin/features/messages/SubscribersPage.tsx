import React, { useCallback, useEffect, useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { Subscriber } from '../../types';
import { subscribersService } from '../../services/commsService';
import { formatDate } from '../../lib/dates';
import { exportToCsv } from '../../lib/csv';
import { PageHeader } from '../../components/PageHeader';
import { FilterBar } from '../../components/FilterBar';
import { ColumnDef, DataTable } from '../../components/DataTable';
import { ErrorState } from '../../components/States';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useToast } from '../../components/Toast';
import { adminSecondaryBtnClass } from '../../components/FormField';

export const SubscribersPage: React.FC = () => {
  const { showToast } = useToast();
  const [rows, setRows] = useState<Subscriber[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [removeTarget, setRemoveTarget] = useState<Subscriber | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await subscribersService.list(search));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load subscribers.');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleRemove = async () => {
    if (!removeTarget) return;
    try {
      await subscribersService.archive(removeTarget.id);
      showToast(`Removed ${removeTarget.email}.`);
      setRemoveTarget(null);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Remove failed.', 'error');
    }
  };

  const handleExport = () => {
    exportToCsv(
      'atirc-newsletter-subscribers.csv',
      ['Email', 'Name', 'Source', 'Subscribed'],
      rows.map((s) => [s.email, s.name ?? '', s.source, formatDate(s.subscribedAt)])
    );
    showToast(`Exported ${rows.length} subscriber(s).`);
  };

  const columns: ColumnDef<Subscriber>[] = [
    {
      key: 'email',
      header: 'Email',
      sortable: true,
      sortValue: (s) => s.email.toLowerCase(),
      render: (s) => <span className="font-medium text-[#101828]">{s.email}</span>,
    },
    {
      key: 'name',
      header: 'Name',
      render: (s) => <span className="text-[#344054]">{s.name || '—'}</span>,
    },
    {
      key: 'source',
      header: 'Source',
      render: (s) => <span className="text-[13px] text-[#667085]">{s.source}</span>,
    },
    {
      key: 'date',
      header: 'Subscribed',
      sortable: true,
      sortValue: (s) => new Date(s.subscribedAt).getTime(),
      render: (s) => <span className="text-[13px] text-[#667085]">{formatDate(s.subscribedAt)}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (s) => (
        <button
          type="button"
          aria-label={`Remove ${s.email}`}
          onClick={() => setRemoveTarget(s)}
          className="inline-flex items-center gap-1 rounded-[6px] px-2 py-1 text-[12.5px] font-medium text-[#b42318] hover:bg-[#fef3f2] cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Remove</span>
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Newsletter Subscribers"
        description="View active newsletter sign-ups, remove unsubscribes, and export mailing lists."
        action={
          <button type="button" onClick={handleExport} className={adminSecondaryBtnClass}>
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
        }
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search subscribers by email or name…"
        onClear={() => setSearch('')}
      />

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        <DataTable
          rows={rows}
          columns={columns}
          loading={loading}
          emptyTitle="No subscribers found"
          emptyDescription="People who subscribe from the website footer will appear here."
        />
      )}

      <ConfirmDialog
        open={Boolean(removeTarget)}
        title="Remove subscriber?"
        description={`${removeTarget?.email} will be unsubscribed and removed from the active list.`}
        confirmLabel="Remove"
        onCancel={() => setRemoveTarget(null)}
        onConfirm={handleRemove}
      />
    </div>
  );
};
