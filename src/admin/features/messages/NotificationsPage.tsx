import React, { useCallback, useEffect, useState } from 'react';
import { Bell, Send } from 'lucide-react';
import { BroadcastNotification, PlatformUser } from '../../types';
import { notificationsService } from '../../services/commsService';
import { usersService } from '../../services/peopleService';
import { formatDateTime } from '../../lib/dates';
import { validateRequired } from '../../lib/validation';
import { PageHeader } from '../../components/PageHeader';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { ErrorState, SkeletonRows } from '../../components/States';
import { useToast } from '../../components/Toast';
import {
  adminInputClass,
  adminPrimaryBtnClass,
  adminSelectClass,
  adminTextareaClass,
  FormField,
} from '../../components/FormField';

export const NotificationsPage: React.FC = () => {
  const { showToast } = useToast();
  const [history, setHistory] = useState<BroadcastNotification[]>([]);
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [link, setLink] = useState('');
  const [audience, setAudience] = useState<'all' | 'single'>('all');
  const [targetUserId, setTargetUserId] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [sending, setSending] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [hist, usr] = await Promise.all([
        notificationsService.list(),
        usersService.list(),
      ]);
      setHistory(hist);
      setUsers(usr.filter((u) => u.status === 'active'));
      if (usr[0]) setTargetUserId(usr[0].id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load notifications.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleOpenConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateRequired(title, 'Title') || validateRequired(message, 'Message');
    if (err) {
      setFormError(err);
      return;
    }
    if (audience === 'single' && !targetUserId) {
      setFormError('Select a recipient user.');
      return;
    }
    setFormError(null);
    setConfirmOpen(true);
  };

  const handleSend = async () => {
    setSending(true);
    const targetUser = users.find((u) => u.id === targetUserId);
    try {
      await notificationsService.send({
        title: title.trim(),
        message: message.trim(),
        link: link.trim() || undefined,
        audience,
        targetUserId: audience === 'single' ? targetUserId : undefined,
        targetUserName: audience === 'single' ? targetUser?.name : undefined,
      });
      showToast('Notification sent.');
      setTitle('');
      setMessage('');
      setLink('');
      setConfirmOpen(false);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not send notification.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Send announcements to all active user accounts or a single applicant/learner."
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <form
          onSubmit={handleOpenConfirm}
          className="xl:col-span-2 rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-4"
        >
          <h2 className="font-sans text-[16px] font-semibold text-[#101828]">
            Compose Notification
          </h2>

          {formError && (
            <p
              role="alert"
              className="rounded-[8px] border border-[#fecdca] bg-[#fef3f2] px-3.5 py-2.5 text-[13.5px] text-[#b42318]"
            >
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Audience" htmlFor="ntf-aud">
              <select
                id="ntf-aud"
                value={audience}
                onChange={(e) => setAudience(e.target.value as 'all' | 'single')}
                className={adminSelectClass}
              >
                <option value="all">All active users ({users.length})</option>
                <option value="single">Single user</option>
              </select>
            </FormField>

            {audience === 'single' && (
              <FormField label="Recipient" htmlFor="ntf-user">
                <select
                  id="ntf-user"
                  value={targetUserId}
                  onChange={(e) => setTargetUserId(e.target.value)}
                  className={adminSelectClass}
                >
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.email})
                    </option>
                  ))}
                </select>
              </FormField>
            )}
          </div>

          <FormField label="Title" htmlFor="ntf-title" required>
            <input
              id="ntf-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Incubation Cohort Interviews Scheduled"
              className={adminInputClass}
            />
          </FormField>

          <FormField label="Message" htmlFor="ntf-msg" required>
            <textarea
              id="ntf-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write the message users will see in their account notifications…"
              className={adminTextareaClass}
            />
          </FormField>

          <FormField label="Optional Link" htmlFor="ntf-link" help="Relative path or https:// URL">
            <input
              id="ntf-link"
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="e.g. /learning"
              className={adminInputClass}
            />
          </FormField>

          {/* Live preview */}
          <div className="rounded-[10px] border border-[#eaecf0] bg-[#f9fafb] p-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#667085] mb-2">
              Preview
            </p>
            <div className="flex items-start gap-3 rounded-[8px] border border-[#eaecf0] bg-white p-3.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#fee9ea] text-[#cf1c25] shrink-0">
                <Bell className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-sans text-[13.5px] font-semibold text-[#101828]">
                  {title || 'Notification title'}
                </p>
                <p className="mt-0.5 text-[13px] text-[#667085]">
                  {message || 'Your message preview will appear here.'}
                </p>
                {link && (
                  <span className="mt-1 inline-block text-[12px] font-medium text-[#cf1c25]">
                    {link}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button type="submit" className={adminPrimaryBtnClass}>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send notification</span>
            </button>
          </div>
        </form>

        <section className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden">
          <div className="border-b border-[#eaecf0] bg-[#f9fafb] px-5 py-3.5">
            <h2 className="font-sans text-[15px] font-semibold text-[#101828]">Sent History</h2>
          </div>
          {error ? (
            <div className="p-4">
              <ErrorState message={error} onRetry={load} />
            </div>
          ) : loading ? (
            <div className="p-4">
              <SkeletonRows rows={3} />
            </div>
          ) : history.length === 0 ? (
            <p className="p-5 text-[13.5px] text-[#667085]">No notifications sent yet.</p>
          ) : (
            <ul className="divide-y divide-[#eaecf0] max-h-[520px] overflow-y-auto">
              {history.map((item) => (
                <li key={item.id} className="p-4 space-y-1">
                  <p className="font-sans text-[13.5px] font-semibold text-[#101828]">
                    {item.title}
                  </p>
                  <p className="text-[13px] text-[#667085]">{item.message}</p>
                  <p className="text-[11.5px] text-[#98a2b3] pt-1">
                    {item.audience === 'all'
                      ? 'All users'
                      : `To ${item.targetUserName ?? 'Single user'}`}{' '}
                    · {item.sentBy} · {formatDateTime(item.sentAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Send this notification?"
        description={
          audience === 'all'
            ? `This will broadcast to all ${users.length} active user accounts.`
            : `This will notify ${users.find((u) => u.id === targetUserId)?.name ?? 'the selected user'}.`
        }
        confirmLabel="Send now"
        tone="primary"
        loading={sending}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleSend}
      />
    </div>
  );
};
