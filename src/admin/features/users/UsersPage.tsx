import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlatformUser } from '../../types';
import { usersService } from '../../services/peopleService';
import { formatDate } from '../../lib/dates';
import { PageHeader } from '../../components/PageHeader';
import { FilterBar } from '../../components/FilterBar';
import { ColumnDef, DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorState } from '../../components/States';

export const UsersPage: React.FC = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState<PlatformUser[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await usersService.list(search));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load users.');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    void load();
  }, [load]);

  const columns: ColumnDef<PlatformUser>[] = [
    {
      key: 'name',
      header: 'User',
      sortable: true,
      sortValue: (u) => u.name.toLowerCase(),
      render: (u) => (
        <div>
          <p className="font-medium text-[#101828]">{u.name}</p>
          <p className="text-[12.5px] text-[#667085]">{u.email}</p>
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'Phone',
      render: (u) => <span className="text-[13.5px] text-[#344054]">{u.phone || '—'}</span>,
    },
    {
      key: 'joined',
      header: 'Joined',
      sortable: true,
      sortValue: (u) => new Date(u.joinedAt).getTime(),
      render: (u) => <span className="text-[13px] text-[#667085]">{formatDate(u.joinedAt)}</span>,
    },
    {
      key: 'lastLogin',
      header: 'Last Login',
      render: (u) => <span className="text-[13px] text-[#667085]">{formatDate(u.lastLogin)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (u) => <StatusBadge status={u.status} />,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Platform Users"
        description="Search public user accounts, inspect linked applications and enrolments, disable, or delete accounts."
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search users by name or email…"
        onClear={() => setSearch('')}
      />

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        <DataTable
          rows={rows}
          columns={columns}
          loading={loading}
          onRowClick={(u) => navigate(`/users/${u.id}`)}
          emptyTitle="No users found"
          emptyDescription="Try searching by another name or email address."
        />
      )}
    </div>
  );
};
