import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  FileText,
  GraduationCap,
  Mail,
  Newspaper,
  Plus,
} from 'lucide-react';
import { AdminUser, Application, ContactMessage, Opportunity } from '../../types';
import { applicationsService } from '../../services/applicationsService';
import { opportunitiesService } from '../../services/opportunitiesService';
import { coursesService } from '../../services/coursesService';
import { messagesService } from '../../services/commsService';
import { can } from '../../lib/permissions';
import { daysUntil, formatDate, isClosingWithinDays } from '../../lib/dates';
import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorState, SkeletonRows } from '../../components/States';
import { adminPrimaryBtnClass, adminSecondaryBtnClass } from '../../components/FormField';

interface DashboardPageProps {
  user: AdminUser;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ user }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apps, setApps] = useState<Application[]>([]);
  const [opps, setOpps] = useState<Opportunity[]>([]);
  const [enrolmentCount, setEnrolmentCount] = useState(0);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [appList, oppList, enrolList, msgList] = await Promise.all([
        applicationsService.list(),
        opportunitiesService.list(),
        coursesService.listEnrolments(),
        messagesService.list(),
      ]);
      setApps(appList);
      setOpps(oppList);
      setEnrolmentCount(enrolList.length);
      setMessages(msgList);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const newAppsCount = apps.filter((a) => a.status === 'New').length;
  const openOppsCount = opps.filter((o) => o.state === 'published').length;
  const unreadMsgsCount = messages.filter((m) => m.state === 'unread').length;
  const closingSoon = opps.filter(
    (o) => o.state === 'published' && isClosingWithinDays(o.deadline, 7)
  );
  const latestApps = apps.slice(0, 10);
  const latestMessages = messages.filter((m) => m.state !== 'archived').slice(0, 5);

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user.name.split(' ')[0]}`}
        description="Overview of active applications, opportunities, enrolments, and incoming messages."
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            {can(user.role, 'applications:add') && (
              <Link to="/applications/new" className={adminSecondaryBtnClass}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add application</span>
              </Link>
            )}
            {can(user.role, 'opportunities:edit') && (
              <Link to="/opportunities/new" className={adminPrimaryBtnClass}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>New opportunity</span>
              </Link>
            )}
          </div>
        }
      />

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : loading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-[136px] rounded-[12px] border border-[#eaecf0] bg-white animate-pulse p-5"
              />
            ))}
          </div>
          <SkeletonRows rows={6} />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard
              label="New Applications"
              value={newAppsCount}
              helper={`${apps.length} total active`}
              to={can(user.role, 'applications:view') ? '/applications?status=New' : undefined}
              icon={<FileText className="h-5 w-5" aria-hidden="true" />}
              accent="red"
            />
            <StatCard
              label="Open Opportunities"
              value={openOppsCount}
              helper={`${closingSoon.length} closing within 7 days`}
              to="/opportunities?state=published"
              icon={<Briefcase className="h-5 w-5" aria-hidden="true" />}
            />
            <StatCard
              label="Course Enrolments"
              value={enrolmentCount}
              helper="Across active cohorts"
              to="/courses?tab=enrolments"
              icon={<GraduationCap className="h-5 w-5" aria-hidden="true" />}
            />
            <StatCard
              label="Unread Messages"
              value={unreadMsgsCount}
              helper={`${messages.filter((m) => m.state !== 'archived').length} in inbox`}
              to={can(user.role, 'messages:manage') ? '/messages?state=unread' : undefined}
              icon={<Mail className="h-5 w-5" aria-hidden="true" />}
              accent={unreadMsgsCount > 0 ? 'red' : 'neutral'}
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Latest 10 applications */}
            <section className="xl:col-span-2 rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-[#eaecf0] px-5 py-4">
                <div>
                  <h2 className="font-sans text-[16px] font-semibold text-[#101828]">
                    Latest Applications
                  </h2>
                  <p className="font-sans text-[13px] text-[#667085]">
                    10 most recent submissions requiring review or tracking
                  </p>
                </div>
                {can(user.role, 'applications:view') && (
                  <Link
                    to="/applications"
                    className="inline-flex items-center gap-1 font-sans text-[13px] font-semibold text-[#cf1c25] hover:underline whitespace-nowrap"
                  >
                    <span>View all</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>

              {can(user.role, 'applications:view') ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#f9fafb] border-b border-[#eaecf0]">
                      <tr>
                        <th className="px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#667085]">
                          Applicant
                        </th>
                        <th className="px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#667085] hidden md:table-cell">
                          Type
                        </th>
                        <th className="px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#667085] hidden sm:table-cell">
                          Submitted
                        </th>
                        <th className="px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#667085]">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eaecf0]">
                      {latestApps.map((app) => (
                        <tr key={app.id} className="hover:bg-[#f9fafb]">
                          <td className="px-5 py-3">
                            <Link
                              to={`/applications/${app.id}`}
                              className="block font-sans text-[13.5px] font-medium text-[#101828] hover:text-[#cf1c25]"
                            >
                              {app.applicant.name}
                            </Link>
                            <span className="font-sans text-[12px] text-[#667085]">
                              {app.id} · {app.opportunityTitle}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-[13px] text-[#344054] hidden md:table-cell whitespace-nowrap">
                            {app.type}
                          </td>
                          <td className="px-4 py-3 text-[13px] text-[#667085] hidden sm:table-cell whitespace-nowrap">
                            {formatDate(app.submittedAt)}
                          </td>
                          <td className="px-4 py-3">
                            <StatusBadge status={app.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-6 text-[14px] text-[#667085]">
                  Application records are restricted to Reviewer and Super Admin roles.
                </div>
              )}
            </section>

            {/* Right column: Closing soon + Latest messages + Quick actions */}
            <div className="space-y-6">
              <section className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden">
                <div className="flex items-center gap-2 border-b border-[#eaecf0] px-5 py-3.5">
                  <CalendarClock className="h-4 w-4 text-[#cf1c25]" aria-hidden="true" />
                  <h2 className="font-sans text-[15px] font-semibold text-[#101828]">
                    Closing Within 7 Days
                  </h2>
                </div>
                {closingSoon.length === 0 ? (
                  <p className="p-5 font-sans text-[13.5px] text-[#667085]">
                    No published opportunities have deadlines inside the next 7 days.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#eaecf0]">
                    {closingSoon.map((opp) => (
                      <li key={opp.id} className="px-5 py-3.5 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            to={`/opportunities/${opp.id}`}
                            className="block truncate font-sans text-[13.5px] font-medium text-[#101828] hover:text-[#cf1c25]"
                          >
                            {opp.title}
                          </Link>
                          <p className="text-[12px] text-[#667085]">{opp.type}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#fff7ed] border border-[#fed7aa] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#c2410c]">
                          {daysUntil(opp.deadline)}d left
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {can(user.role, 'messages:manage') && (
                <section className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden">
                  <div className="flex items-center justify-between border-b border-[#eaecf0] px-5 py-3.5">
                    <h2 className="font-sans text-[15px] font-semibold text-[#101828]">
                      Recent Messages
                    </h2>
                    <Link
                      to="/messages"
                      className="text-[12.5px] font-semibold text-[#cf1c25] hover:underline"
                    >
                      Inbox
                    </Link>
                  </div>
                  <ul className="divide-y divide-[#eaecf0]">
                    {latestMessages.map((msg) => (
                      <li key={msg.id} className="px-5 py-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-sans text-[13.5px] font-medium text-[#101828]">
                            {msg.senderName}
                          </span>
                          {msg.state === 'unread' && <StatusBadge status="unread" />}
                        </div>
                        <p className="mt-0.5 truncate text-[12.5px] text-[#667085]">
                          {msg.subject}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="rounded-[12px] border border-[#eaecf0] bg-white p-5">
                <h2 className="font-sans text-[15px] font-semibold text-[#101828] mb-3">
                  Quick Actions
                </h2>
                <div className="space-y-2">
                  {can(user.role, 'content:manage') && (
                    <Link
                      to="/content/news"
                      className="flex items-center justify-between rounded-[8px] border border-[#eaecf0] px-3.5 py-2.5 text-[13.5px] font-medium text-[#344054] hover:border-[#cf1c25] hover:text-[#cf1c25]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Newspaper className="h-4 w-4" aria-hidden="true" />
                        <span>Post News or Event</span>
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                  {can(user.role, 'courses:edit') && (
                    <Link
                      to="/courses/new"
                      className="flex items-center justify-between rounded-[8px] border border-[#eaecf0] px-3.5 py-2.5 text-[13.5px] font-medium text-[#344054] hover:border-[#cf1c25] hover:text-[#cf1c25]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        <span>Create Course</span>
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                  {can(user.role, 'applications:view') && (
                    <Link
                      to="/applications"
                      className="flex items-center justify-between rounded-[8px] border border-[#eaecf0] px-3.5 py-2.5 text-[13.5px] font-medium text-[#344054] hover:border-[#cf1c25] hover:text-[#cf1c25]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        <span>Review Applications</span>
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
