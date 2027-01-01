import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Archive, Download, Edit3, Plus } from 'lucide-react';
import { AdminCourse, AdminUser, Enrolment, PaymentState, PublishState } from '../../types';
import { coursesService } from '../../services/coursesService';
import { can } from '../../lib/permissions';
import { formatDate, formatNaira } from '../../lib/dates';
import { exportToCsv } from '../../lib/csv';
import { PageHeader } from '../../components/PageHeader';
import { FilterBar } from '../../components/FilterBar';
import { ColumnDef, DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorState } from '../../components/States';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useToast } from '../../components/Toast';
import { adminPrimaryBtnClass, adminSecondaryBtnClass, adminSelectClass } from '../../components/FormField';

interface CoursesPageProps {
  user: AdminUser;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ user }) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const activeTab = searchParams.get('tab') === 'enrolments' ? 'enrolments' : 'courses';
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState<PublishState | 'all'>('all');
  const [paymentFilter, setPaymentFilter] = useState('all');

  const [courses, setCourses] = useState<AdminCourse[]>([]);
  const [enrolments, setEnrolments] = useState<Enrolment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [archiveTarget, setArchiveTarget] = useState<AdminCourse | null>(null);

  const canEdit = can(user.role, 'courses:edit');
  const canArchive = can(user.role, 'courses:archive');
  const canExport = can(user.role, 'courses:export');

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (activeTab === 'courses') {
        setCourses(await coursesService.list({ search, state: stateFilter }));
      } else {
        setEnrolments(
          await coursesService.listEnrolments({ search, paymentState: paymentFilter })
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load learning data.');
    } finally {
      setLoading(false);
    }
  }, [activeTab, search, stateFilter, paymentFilter]);

  useEffect(() => {
    void load();
  }, [load]);

  const handlePaymentUpdate = async (enrolment: Enrolment, paymentState: PaymentState) => {
    try {
      await coursesService.updateEnrolmentPayment(enrolment.id, paymentState);
      showToast(`Payment status updated to ${paymentState}.`);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Update failed.', 'error');
    }
  };

  const handleArchiveCourse = async () => {
    if (!archiveTarget) return;
    try {
      await coursesService.archive(archiveTarget.id);
      showToast(`Archived "${archiveTarget.title}".`);
      setArchiveTarget(null);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Archive failed.', 'error');
    }
  };

  const handleExportEnrolments = () => {
    exportToCsv(
      'atirc-course-enrolments.csv',
      ['Learner', 'Email', 'Phone', 'Course', 'Date', 'Amount', 'Payment State'],
      enrolments.map((e) => [
        e.learnerName,
        e.learnerEmail,
        e.learnerPhone,
        e.courseTitle,
        formatDate(e.enrolledAt),
        formatNaira(e.amount),
        e.paymentState,
      ])
    );
    showToast(`Exported ${enrolments.length} enrolment(s).`);
  };

  const setTab = (tab: 'courses' | 'enrolments') => {
    setSearch('');
    const next = new URLSearchParams(searchParams);
    if (tab === 'enrolments') next.set('tab', 'enrolments');
    else next.delete('tab');
    setSearchParams(next, { replace: true });
  };

  const courseColumns: ColumnDef<AdminCourse>[] = [
    {
      key: 'title',
      header: 'Course',
      sortable: true,
      sortValue: (c) => c.title.toLowerCase(),
      render: (c) => (
        <div className="flex items-center gap-3 min-w-[200px]">
          {c.image && (
            <img
              src={c.image}
              alt={c.imageAlt || c.title}
              className="h-10 w-14 rounded-[6px] object-cover border border-[#eaecf0] shrink-0 hidden sm:block"
            />
          )}
          <div className="min-w-0">
            <p className="font-medium text-[#101828] truncate">{c.title}</p>
            <p className="text-[12.5px] text-[#667085]">{c.category} · {c.instructor}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'level',
      header: 'Format',
      render: (c) => (
        <span className="text-[13.5px] text-[#344054] whitespace-nowrap">
          {c.level} · {c.type}
        </span>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      sortable: true,
      sortValue: (c) => c.price,
      render: (c) => (
        <span className="font-medium text-[#101828] tabular-nums whitespace-nowrap">
          {formatNaira(c.price)}
        </span>
      ),
    },
    {
      key: 'cohort',
      header: 'Cohort Start',
      render: (c) => (
        <span className="text-[13px] text-[#667085] whitespace-nowrap">
          {formatDate(c.cohortStart)}
        </span>
      ),
    },
    {
      key: 'state',
      header: 'State',
      render: (c) => <StatusBadge status={c.state} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (c) => (
        <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          {canEdit && (
            <Link
              to={`/courses/${c.id}`}
              aria-label={`Edit ${c.title}`}
              className="rounded-[6px] p-1.5 text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828]"
            >
              <Edit3 className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          {canArchive && c.state !== 'archived' && (
            <button
              type="button"
              aria-label={`Archive ${c.title}`}
              onClick={() => setArchiveTarget(c)}
              className="rounded-[6px] p-1.5 text-[#b42318] hover:bg-[#fef3f2] cursor-pointer"
            >
              <Archive className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      ),
    },
  ];

  const enrolmentColumns: ColumnDef<Enrolment>[] = [
    {
      key: 'learner',
      header: 'Learner',
      sortable: true,
      sortValue: (e) => e.learnerName.toLowerCase(),
      render: (e) => (
        <div>
          <p className="font-medium text-[#101828]">{e.learnerName}</p>
          <p className="text-[12.5px] text-[#667085]">{e.learnerEmail}</p>
        </div>
      ),
    },
    {
      key: 'course',
      header: 'Course',
      render: (e) => <span className="text-[13.5px] text-[#344054]">{e.courseTitle}</span>,
    },
    {
      key: 'date',
      header: 'Enrolled',
      sortable: true,
      sortValue: (e) => new Date(e.enrolledAt).getTime(),
      render: (e) => (
        <span className="text-[13px] text-[#667085] whitespace-nowrap">
          {formatDate(e.enrolledAt)}
        </span>
      ),
    },
    {
      key: 'amount',
      header: 'Fee',
      render: (e) => (
        <span className="font-medium tabular-nums whitespace-nowrap">{formatNaira(e.amount)}</span>
      ),
    },
    {
      key: 'payment',
      header: 'Payment State',
      render: (e) =>
        canEdit ? (
          <select
            aria-label={`Payment state for ${e.learnerName}`}
            value={e.paymentState}
            onChange={(ev) => handlePaymentUpdate(e, ev.target.value as PaymentState)}
            className={`${adminSelectClass} h-[34px] text-[13px] w-[120px]`}
          >
            <option value="Unpaid">Unpaid</option>
            <option value="Paid">Paid</option>
            <option value="Free">Free</option>
          </select>
        ) : (
          <StatusBadge status={e.paymentState} />
        ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Courses & Enrolments"
        description="Manage learning programmes, pricing, cohort schedules, and learner payment records."
        action={
          activeTab === 'courses'
            ? canEdit && (
                <Link to="/courses/new" className={adminPrimaryBtnClass}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>New Course</span>
                </Link>
              )
            : canExport && (
                <button type="button" onClick={handleExportEnrolments} className={adminSecondaryBtnClass}>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Export CSV</span>
                </button>
              )
        }
      />

      {/* Tabs */}
      <div className="mb-4 inline-flex rounded-[10px] border border-[#eaecf0] bg-white p-1">
        <button
          type="button"
          onClick={() => setTab('courses')}
          className={`rounded-[7px] px-4 py-2 font-sans text-[13.5px] font-semibold cursor-pointer ${
            activeTab === 'courses'
              ? 'bg-[#fee9ea] text-[#cf1c25]'
              : 'text-[#667085] hover:text-[#101828]'
          }`}
        >
          Courses
        </button>
        <button
          type="button"
          onClick={() => setTab('enrolments')}
          className={`rounded-[7px] px-4 py-2 font-sans text-[13.5px] font-semibold cursor-pointer ${
            activeTab === 'enrolments'
              ? 'bg-[#fee9ea] text-[#cf1c25]'
              : 'text-[#667085] hover:text-[#101828]'
          }`}
        >
          Enrolments
        </button>
      </div>

      {activeTab === 'courses' ? (
        <>
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search courses by title, category, or instructor…"
            filters={[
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
              rows={courses}
              columns={courseColumns}
              loading={loading}
              onRowClick={canEdit ? (c) => navigate(`/courses/${c.id}`) : undefined}
              emptyTitle="No courses found"
              emptyDescription="Create a new course or broaden your filters."
            />
          )}
        </>
      ) : (
        <>
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search learners or course titles…"
            filters={[
              {
                key: 'payment',
                label: 'Payment state',
                value: paymentFilter,
                options: [
                  { label: 'All payments', value: 'all' },
                  { label: 'Paid', value: 'Paid' },
                  { label: 'Unpaid', value: 'Unpaid' },
                  { label: 'Free', value: 'Free' },
                ],
                onChange: setPaymentFilter,
              },
            ]}
            onClear={() => {
              setSearch('');
              setPaymentFilter('all');
            }}
          />
          {error ? (
            <ErrorState message={error} onRetry={load} />
          ) : (
            <DataTable
              rows={enrolments}
              columns={enrolmentColumns}
              loading={loading}
              emptyTitle="No enrolments yet"
              emptyDescription="Learner registrations will appear here as cohorts fill up."
            />
          )}
        </>
      )}

      <ConfirmDialog
        open={Boolean(archiveTarget)}
        title="Archive course?"
        description={`"${archiveTarget?.title}" will be hidden from the Learning page.`}
        confirmLabel="Archive"
        onCancel={() => setArchiveTarget(null)}
        onConfirm={handleArchiveCourse}
      />
    </div>
  );
};
