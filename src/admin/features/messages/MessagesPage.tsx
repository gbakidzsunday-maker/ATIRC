import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Archive, Mail, MailOpen, Reply } from 'lucide-react';
import { ContactMessage, MessageState } from '../../types';
import { messagesService } from '../../services/commsService';
import { formatDateTime } from '../../lib/dates';
import { PageHeader } from '../../components/PageHeader';
import { FilterBar } from '../../components/FilterBar';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState, ErrorState, SkeletonRows } from '../../components/States';
import { useToast } from '../../components/Toast';
import { adminPrimaryBtnClass, adminSecondaryBtnClass } from '../../components/FormField';

export const MessagesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const stateFilter = (searchParams.get('state') ?? 'all') as MessageState | 'all';
  const [search, setSearch] = useState('');
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await messagesService.list({ search, state: stateFilter });
      setMessages(list);
      setSelected((prev) => list.find((m) => m.id === prev?.id) ?? list[0] ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load messages.');
    } finally {
      setLoading(false);
    }
  }, [search, stateFilter]);

  useEffect(() => {
    void load();
  }, [load]);

  const setState = async (msg: ContactMessage, state: MessageState) => {
    try {
      const updated = await messagesService.updateState(msg.id, state);
      setMessages((prev) =>
        stateFilter !== 'all' && stateFilter !== state
          ? prev.filter((m) => m.id !== msg.id)
          : prev.map((m) => (m.id === msg.id ? updated : m))
      );
      setSelected(updated);
      showToast(`Message marked as ${state}.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not update message.', 'error');
    }
  };

  return (
    <div>
      <PageHeader
        title="Messages"
        description="Read, triage, and reply to inquiries sent from the ATIRC Contact page."
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by sender or subject…"
        filters={[
          {
            key: 'state',
            label: 'Filter by state',
            value: stateFilter,
            options: [
              { label: 'All messages', value: 'all' },
              { label: 'Unread', value: 'unread' },
              { label: 'Read', value: 'read' },
              { label: 'Archived', value: 'archived' },
            ],
            onChange: (v) => {
              const next = new URLSearchParams(searchParams);
              if (v === 'all') next.delete('state');
              else next.set('state', v);
              setSearchParams(next, { replace: true });
            },
          },
        ]}
        onClear={() => {
          setSearch('');
          setSearchParams({}, { replace: true });
        }}
      />

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : loading ? (
        <SkeletonRows rows={5} />
      ) : messages.length === 0 ? (
        <EmptyState
          title="No messages found"
          description="Your inbox is clear for the selected filter."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <ul className="lg:col-span-2 rounded-[12px] border border-[#eaecf0] bg-white divide-y divide-[#eaecf0] max-h-[600px] overflow-y-auto">
            {messages.map((msg) => {
              const active = selected?.id === msg.id;
              return (
                <li key={msg.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(msg)}
                    className={`w-full text-left p-4 cursor-pointer transition-colors ${
                      active ? 'bg-[#fee9ea]/60' : 'hover:bg-[#f9fafb]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`truncate font-sans text-[14px] ${
                          msg.state === 'unread' ? 'font-bold text-[#101828]' : 'font-medium text-[#344054]'
                        }`}
                      >
                        {msg.senderName}
                      </span>
                      <StatusBadge status={msg.state} />
                    </div>
                    <p className="mt-1 truncate text-[13.5px] font-medium text-[#101828]">
                      {msg.subject}
                    </p>
                    <p className="mt-0.5 truncate text-[12.5px] text-[#667085]">{msg.body}</p>
                    <p className="mt-1.5 text-[11.5px] text-[#98a2b3]">
                      {formatDateTime(msg.receivedAt)}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-3 rounded-[12px] border border-[#eaecf0] bg-white p-6">
            {selected ? (
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#eaecf0] pb-4">
                  <div>
                    <h2 className="font-sans text-[18px] font-semibold text-[#101828]">
                      {selected.subject}
                    </h2>
                    <p className="mt-1 text-[13.5px] text-[#344054]">
                      From <strong>{selected.senderName}</strong> ({selected.senderEmail})
                      {selected.senderPhone ? ` · ${selected.senderPhone}` : ''}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#667085]">
                      {formatDateTime(selected.receivedAt)}
                    </p>
                  </div>
                  <StatusBadge status={selected.state} />
                </div>

                <p className="font-sans text-[14.5px] leading-[23px] text-[#344054] whitespace-pre-line">
                  {selected.body}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#eaecf0]">
                  <a
                    href={`mailto:${encodeURIComponent(selected.senderEmail)}?subject=${encodeURIComponent(
                      `Re: ${selected.subject}`
                    )}`}
                    className={adminPrimaryBtnClass}
                  >
                    <Reply className="h-4 w-4" aria-hidden="true" />
                    <span>Reply by email</span>
                  </a>
                  {selected.state === 'unread' ? (
                    <button
                      type="button"
                      onClick={() => setState(selected, 'read')}
                      className={adminSecondaryBtnClass}
                    >
                      <MailOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Mark read</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setState(selected, 'unread')}
                      className={adminSecondaryBtnClass}
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Mark unread</span>
                    </button>
                  )}
                  {selected.state !== 'archived' && (
                    <button
                      type="button"
                      onClick={() => setState(selected, 'archived')}
                      className={adminSecondaryBtnClass}
                    >
                      <Archive className="h-4 w-4 text-[#b42318]" aria-hidden="true" />
                      <span>Archive</span>
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};
