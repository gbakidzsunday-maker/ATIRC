import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Archive, ArrowLeft, Eye, EyeOff, FileText, Mail, Phone, Send } from 'lucide-react';
import { AdminUser, Application, Decision, ReviewStatus } from '../../types';
import { applicationsService } from '../../services/applicationsService';
import { staffService } from '../../services/peopleService';
import { can } from '../../lib/permissions';
import { formatDateTime, formatFileSize } from '../../lib/dates';
import { PageHeader } from '../../components/PageHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorState, SkeletonRows } from '../../components/States';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useToast } from '../../components/Toast';
import {
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSelectClass,
  adminTextareaClass,
  FormField,
} from '../../components/FormField';

interface ApplicationDetailPageProps {
  user: AdminUser;
}

export const ApplicationDetailPage: React.FC<ApplicationDetailPageProps> = ({ user }) => {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [app, setApp] = useState<Application | null>(null);
  const [staff, setStaff] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [noteText, setNoteText] = useState('');
  const [noteVisible, setNoteVisible] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [savingField, setSavingField] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [found, staffList] = await Promise.all([
        applicationsService.get(id),
        staffService.list(),
      ]);
      setApp(found);
      setStaff(staffList);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load application.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleUpdate = async (patch: Partial<Application>, label: string) => {
    if (!app) return;
    setSavingField(true);
    try {
      const updated = await applicationsService.update(app.id, patch);
      setApp(updated);
      showToast(label);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Update failed.', 'error');
    } finally {
      setSavingField(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!app || !noteText.trim()) return;
    setSavingNote(true);
    try {
      const updated = await applicationsService.addNote(app.id, noteText, noteVisible);
      setApp(updated);
      setNoteText('');
      showToast(noteVisible ? 'Note added and visible to applicant.' : 'Internal note saved.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not save note.', 'error');
    } finally {
      setSavingNote(false);
    }
  };

  const handleArchive = async () => {
    if (!app) return;
    try {
      await applicationsService.archive(app.id);
      showToast('Application archived.');
      setArchiveOpen(false);
      navigate('/applications');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not archive application.', 'error');
    }
  };

  if (loading) return <SkeletonRows rows={6} />;
  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!app) {
    return (
      <div className="rounded-[12px] border border-[#eaecf0] bg-white p-8 text-center">
        <h2 className="font-sans text-[18px] font-semibold text-[#101828]">
          Application not found
        </h2>
        <p className="mt-1 text-[14px] text-[#667085]">
          Reference <strong>{id}</strong> does not exist or was removed.
        </p>
        <Link to="/applications" className={`${adminSecondaryBtnClass} mt-4`}>
          Back to applications
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        backLink={
          <Link
            to="/applications"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#667085] hover:text-[#101828]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to applications</span>
          </Link>
        }
        title={app.applicant.name}
        description={`${app.id} · ${app.type} · ${app.opportunityTitle}`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            {app.source === 'admin' && <StatusBadge status="admin" />}
            <StatusBadge status={app.status} />
            <StatusBadge status={app.decision} />
            {can(user.role, 'applications:archive') && !app.archived && (
              <button
                type="button"
                onClick={() => setArchiveOpen(true)}
                className={adminSecondaryBtnClass}
              >
                <Archive className="h-4 w-4 text-[#b42318]" aria-hidden="true" />
                <span>Archive</span>
              </button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="xl:col-span-2 space-y-6">
          {/* Applicant details */}
          <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6">
            <h2 className="font-sans text-[16px] font-semibold text-[#101828] mb-4">
              Applicant Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
              <div className="flex items-center gap-2.5 text-[#344054]">
                <Mail className="h-4 w-4 text-[#667085] shrink-0" aria-hidden="true" />
                <a href={`mailto:${app.applicant.email}`} className="hover:text-[#cf1c25] truncate">
                  {app.applicant.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#344054]">
                <Phone className="h-4 w-4 text-[#667085] shrink-0" aria-hidden="true" />
                <span>{app.applicant.phone || '—'}</span>
              </div>
            </div>
            <p className="mt-4 text-[13px] text-[#667085]">
              Submitted {formatDateTime(app.submittedAt)}
            </p>
          </section>

          {/* Submitted answers */}
          <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6">
            <h2 className="font-sans text-[16px] font-semibold text-[#101828] mb-4">
              Application Responses
            </h2>
            <dl className="space-y-4">
              {Object.entries(app.answers).map(([question, answer]) => (
                <div key={question} className="border-b border-[#eaecf0] pb-3 last:border-0 last:pb-0">
                  <dt className="font-sans text-[12.5px] font-medium text-[#667085]">{question}</dt>
                  <dd className="mt-1 font-sans text-[14px] leading-[21px] text-[#101828] whitespace-pre-line">
                    {answer || '—'}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Attached files */}
          <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6">
            <h2 className="font-sans text-[16px] font-semibold text-[#101828] mb-4">
              Submitted Files
            </h2>
            {app.files.length === 0 ? (
              <p className="text-[13.5px] text-[#667085]">No files were attached to this application.</p>
            ) : (
              <ul className="space-y-2.5">
                {app.files.map((file, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between gap-3 rounded-[8px] border border-[#eaecf0] bg-[#f9fafb] px-4 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText className="h-5 w-5 text-[#cf1c25] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="truncate font-sans text-[13.5px] font-medium text-[#101828]">
                          {file.name}
                        </p>
                        <p className="text-[12px] text-[#667085]">{formatFileSize(file.size)}</p>
                      </div>
                    </div>
                    {file.url && file.url !== '#' ? (
                      <a
                        href={file.url}
                        download={file.name}
                        className="text-[13px] font-semibold text-[#cf1c25] hover:underline shrink-0"
                      >
                        Download
                      </a>
                    ) : (
                      <span className="text-[12px] text-[#667085] shrink-0">Stored preview</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Notes */}
          <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6">
            <h2 className="font-sans text-[16px] font-semibold text-[#101828] mb-4">
              Review Notes
            </h2>
            {can(user.role, 'applications:review') && (
              <form onSubmit={handleAddNote} className="mb-6 space-y-3">
                <FormField label="Add a note" htmlFor="app-note-input">
                  <textarea
                    id="app-note-input"
                    rows={3}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Record review observations or applicant feedback…"
                    className={adminTextareaClass}
                  />
                </FormField>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#344054] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={noteVisible}
                      onChange={(e) => setNoteVisible(e.target.checked)}
                      className="h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
                    />
                    <span>Visible to applicant on status tracker</span>
                  </label>
                  <button
                    type="submit"
                    disabled={savingNote || !noteText.trim()}
                    className={adminPrimaryBtnClass}
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{savingNote ? 'Saving…' : 'Add note'}</span>
                  </button>
                </div>
              </form>
            )}

            {app.notes.length === 0 ? (
              <p className="text-[13.5px] text-[#667085]">No notes added yet.</p>
            ) : (
              <ul className="space-y-3">
                {app.notes.map((note) => (
                  <li
                    key={note.id}
                    className={`rounded-[8px] border p-4 ${
                      note.visible
                        ? 'border-[#bbf7d0] bg-[#ecfdf3]/40'
                        : 'border-[#eaecf0] bg-[#f9fafb]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-sans text-[13px] font-semibold text-[#101828]">
                        {note.author}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#667085]">
                        {note.visible ? (
                          <>
                            <Eye className="h-3.5 w-3.5 text-[#15803d]" aria-hidden="true" />
                            <span className="text-[#15803d]">Visible to applicant</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Internal only</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-[13.5px] leading-[20px] text-[#344054] whitespace-pre-line">
                      {note.text}
                    </p>
                    <p className="mt-2 text-[12px] text-[#667085]">{formatDateTime(note.at)}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Right rail: Controls + Timeline */}
        <div className="space-y-6">
          <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-4">
            <h2 className="font-sans text-[16px] font-semibold text-[#101828]">
              Review Controls
            </h2>

            <FormField label="Review Status" htmlFor="app-status-select">
              <select
                id="app-status-select"
                disabled={savingField || !can(user.role, 'applications:review')}
                value={app.status}
                onChange={(e) =>
                  handleUpdate(
                    { status: e.target.value as ReviewStatus },
                    `Status updated to ${e.target.value}.`
                  )
                }
                className={adminSelectClass}
              >
                <option value="New">New</option>
                <option value="Under Review">Under Review</option>
                <option value="Reviewed">Reviewed</option>
              </select>
            </FormField>

            <FormField
              label="Final Decision"
              htmlFor="app-decision-select"
              help={
                can(user.role, 'applications:decide')
                  ? 'Visible on the public application tracker.'
                  : 'Only Super Admins can record final decisions.'
              }
            >
              <select
                id="app-decision-select"
                disabled={savingField || !can(user.role, 'applications:decide')}
                value={app.decision}
                onChange={(e) =>
                  handleUpdate(
                    { decision: e.target.value as Decision },
                    `Decision updated to ${e.target.value}.`
                  )
                }
                className={adminSelectClass}
              >
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Declined">Declined</option>
              </select>
            </FormField>

            <FormField
              label="Assigned Reviewer"
              htmlFor="app-reviewer-select"
              help={
                can(user.role, 'applications:assign')
                  ? undefined
                  : 'Only Super Admins can reassign reviewers.'
              }
            >
              <select
                id="app-reviewer-select"
                disabled={savingField || !can(user.role, 'applications:assign')}
                value={app.reviewerId ?? ''}
                onChange={(e) =>
                  handleUpdate(
                    { reviewerId: e.target.value || undefined },
                    'Reviewer assignment updated.'
                  )
                }
                className={adminSelectClass}
              >
                <option value="">Unassigned</option>
                {staff
                  .filter((s) => s.active)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
              </select>
            </FormField>
          </section>

          <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6">
            <h2 className="font-sans text-[16px] font-semibold text-[#101828] mb-4">
              Activity Timeline
            </h2>
            <ol className="relative border-l border-[#eaecf0] pl-5 space-y-5">
              {app.timeline.map((entry) => (
                <li key={entry.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#cf1c25] ring-4 ring-white"
                  />
                  <p className="font-sans text-[13.5px] font-semibold text-[#101828]">
                    {entry.label}
                  </p>
                  <p className="text-[12.5px] text-[#667085]">{entry.detail}</p>
                  <p className="mt-0.5 text-[11.5px] text-[#98a2b3]">
                    {formatDateTime(entry.at)}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      <ConfirmDialog
        open={archiveOpen}
        title="Archive this application?"
        description="It will be hidden from the active applications list but retained in the archive."
        confirmLabel="Archive"
        onCancel={() => setArchiveOpen(false)}
        onConfirm={handleArchive}
      />
    </div>
  );
};
