import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Ban, CheckCircle2, Mail, Phone, Trash2 } from 'lucide-react';
import { Application, Enrolment, PlatformUser } from '../../types';
import { usersService } from '../../services/peopleService';
import { applicationsService } from '../../services/applicationsService';
import { coursesService } from '../../services/coursesService';
import { formatDate, formatDateTime, formatNaira } from '../../lib/dates';
import { PageHeader } from '../../components/PageHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { ErrorState, SkeletonRows } from '../../components/States';
import { useToast } from '../../components/Toast';
import { adminDangerBtnClass, adminSecondaryBtnClass } from '../../components/FormField';

export const UserDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [user, setUser] = useState<PlatformUser | null>(null);
  const [apps, setApps] = useState<Application[]>([]);
  const [enrolments, setEnrolments] = useState<Enrolment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const found = await usersService.get(id);
      setUser(found);
      if (found) {
        const [allApps, allEnrols] = await Promise.all([
          applicationsService.list({ includeArchived: true }),
          coursesService.listEnrolments(),
        ]);
        const lower = found.email.toLowerCase();
        setApps(allApps.filter((a) => a.applicant.email.toLowerCase() === lower));
        setEnrolments(allEnrols.filter((e) => e.learnerEmail.toLowerCase() === lower));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load user profile.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleToggleStatus = async () => {
    if (!user) return;
    setBusy(true);
    const next = user.status === 'active' ? 'disabled' : 'active';
    try {
      setUser(await usersService.setStatus(user.id, next));
      showToast(next === 'disabled' ? 'Account disabled.' : 'Account re-enabled.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Update failed.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!user) return;
    setBusy(true);
    try {
      await usersService.remove(user.id);
      showToast(`Deleted account ${user.email}.`);
      setDeleteOpen(false);
      navigate('/users');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Delete failed.', 'error');
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <SkeletonRows rows={5} />;
  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!user) {
    return (
      <div className="rounded-[12px] border border-[#eaecf0] bg-white p-8 text-center">
        <h2 className="text-[18px] font-semibold text-[#101828]">User not found</h2>
        <Link to="/users" className={`${adminSecondaryBtnClass} mt-4`}>
          Back to users
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        backLink={
          <Link
            to="/users"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#667085] hover:text-[#101828]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to users</span>
          </Link>
        }
        title={user.name}
        description={`Account joined ${formatDate(user.joinedAt)} · Last login ${formatDateTime(user.lastLogin)}`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={user.status} />
            <button
              type="button"
              disabled={busy}
              onClick={handleToggleStatus}
              className={adminSecondaryBtnClass}
            >
              {user.status === 'active' ? (
                <>
                  <Ban className="h-4 w-4" aria-hidden="true" />
                  <span>Disable account</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 text-[#16a34a]" aria-hidden="true" />
                  <span>Re-enable account</span>
                </>
              )}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => setDeleteOpen(true)}
              className={adminDangerBtnClass}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Delete</span>
            </button>
          </div>
        }
      />

      <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6">
        <h2 className="font-sans text-[16px] font-semibold text-[#101828] mb-3">Contact Info</h2>
        <div className="flex flex-wrap gap-6 text-[14px] text-[#344054]">
          <span className="inline-flex items-center gap-2">
            <Mail className="h-4 w-4 text-[#667085]" aria-hidden="true" />
            {user.email}
          </span>
          <span className="inline-flex items-center gap-2">
            <Phone className="h-4 w-4 text-[#667085]" aria-hidden="true" />
            {user.phone || '—'}
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden">
          <div className="border-b border-[#eaecf0] bg-[#f9fafb] px-5 py-3.5">
            <h2 className="font-sans text-[15px] font-semibold text-[#101828]">
              Applications ({apps.length})
            </h2>
          </div>
          {apps.length === 0 ? (
            <p className="p-5 text-[13.5px] text-[#667085]">No applications linked to this email.</p>
          ) : (
            <ul className="divide-y divide-[#eaecf0]">
              {apps.map((a) => (
                <li key={a.id} className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      to={`/applications/${a.id}`}
                      className="block truncate font-medium text-[14px] text-[#101828] hover:text-[#cf1c25]"
                    >
                      {a.opportunityTitle}
                    </Link>
                    <p className="text-[12px] text-[#667085]">
                      {a.id} · {formatDate(a.submittedAt)}
                    </p>
                  </div>
                  <StatusBadge status={a.decision} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden">
          <div className="border-b border-[#eaecf0] bg-[#f9fafb] px-5 py-3.5">
            <h2 className="font-sans text-[15px] font-semibold text-[#101828]">
              Course Enrolments ({enrolments.length})
            </h2>
          </div>
          {enrolments.length === 0 ? (
            <p className="p-5 text-[13.5px] text-[#667085]">No course enrolments found.</p>
          ) : (
            <ul className="divide-y divide-[#eaecf0]">
              {enrolments.map((e) => (
                <li key={e.id} className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[14px] text-[#101828]">
                      {e.courseTitle}
                    </p>
                    <p className="text-[12px] text-[#667085]">
                      {formatNaira(e.amount)} · {formatDate(e.enrolledAt)}
                    </p>
                  </div>
                  <StatusBadge status={e.paymentState} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <ConfirmDialog
        open={deleteOpen}
        title="Permanently delete user?"
        description={`This removes ${user.name} (${user.email}) from the platform directory. This action cannot be undone.`}
        confirmLabel="Delete account"
        requireTypedWord="DELETE"
        loading={busy}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
};
