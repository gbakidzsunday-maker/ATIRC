import React, { useCallback, useEffect, useState } from 'react';
import { Edit3, Plus, UserX, UserCheck, X } from 'lucide-react';
import { AdminUser, Role } from '../../types';
import { staffService } from '../../services/peopleService';
import { ROLE_LABELS } from '../../lib/permissions';
import { formatDate } from '../../lib/dates';
import { validateEmail, validateRequired } from '../../lib/validation';
import { PageHeader } from '../../components/PageHeader';
import { ColumnDef, DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorState } from '../../components/States';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useToast } from '../../components/Toast';
import {
  adminInputClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSelectClass,
  FormField,
} from '../../components/FormField';

interface StaffPageProps {
  user: AdminUser;
}

export const StaffPage: React.FC<StaffPageProps> = ({ user }) => {
  const { showToast } = useToast();
  const [rows, setRows] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminUser | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('');
  const [role, setRole] = useState<Role>('reviewer');
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [toggleTarget, setToggleTarget] = useState<AdminUser | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await staffService.list());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load staff accounts.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const openInvite = () => {
    setEditing(null);
    setName('');
    setEmail('');
    setTitle('');
    setRole('reviewer');
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (member: AdminUser) => {
    setEditing(member);
    setName(member.name);
    setEmail(member.email);
    setTitle(member.title);
    setRole(member.role);
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err =
      validateRequired(name, 'Name') || (!editing ? validateEmail(email) : null);
    if (err) {
      setFormError(err);
      return;
    }
    if (editing && editing.id === user.id && role !== editing.role) {
      setFormError('You cannot change your own role.');
      return;
    }
    setSaving(true);
    try {
      if (editing) {
        await staffService.update(editing.id, { name: name.trim(), title: title.trim(), role });
        showToast('Staff account updated.');
      } else {
        await staffService.invite({ name, email, title, role });
        showToast(`Invited ${email} as ${ROLE_LABELS[role]}.`);
      }
      setModalOpen(false);
      void load();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not save staff member.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmToggle = async () => {
    if (!toggleTarget) return;
    try {
      const nextActive = !toggleTarget.active;
      await staffService.update(toggleTarget.id, { active: nextActive });
      showToast(
        nextActive
          ? `${toggleTarget.name} reactivated.`
          : `${toggleTarget.name} deactivated.`
      );
      setToggleTarget(null);
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Action failed.', 'error');
    }
  };

  const columns: ColumnDef<AdminUser>[] = [
    {
      key: 'name',
      header: 'Staff Member',
      sortable: true,
      sortValue: (s) => s.name.toLowerCase(),
      render: (s) => (
        <div>
          <p className="font-medium text-[#101828]">
            {s.name}
            {s.id === user.id && (
              <span className="ml-2 text-[11.5px] font-medium text-[#cf1c25]">(You)</span>
            )}
          </p>
          <p className="text-[12.5px] text-[#667085]">{s.email}</p>
        </div>
      ),
    },
    {
      key: 'title',
      header: 'Job Title',
      render: (s) => <span className="text-[13.5px] text-[#344054]">{s.title}</span>,
    },
    {
      key: 'role',
      header: 'Role',
      render: (s) => (
        <span className="rounded-full bg-[#f2f4f7] border border-[#eaecf0] px-2.5 py-0.5 text-[12px] font-medium text-[#344054] whitespace-nowrap">
          {ROLE_LABELS[s.role]}
        </span>
      ),
    },
    {
      key: 'lastActive',
      header: 'Last Active',
      render: (s) => (
        <span className="text-[13px] text-[#667085] whitespace-nowrap">
          {formatDate(s.lastActive)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (s) => <StatusBadge status={s.active ? 'active' : 'inactive'} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (s) => (
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            aria-label={`Edit ${s.name}`}
            onClick={() => openEdit(s)}
            className="rounded-[6px] p-1.5 text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828] cursor-pointer"
          >
            <Edit3 className="h-4 w-4" aria-hidden="true" />
          </button>
          {s.id !== user.id && (
            <button
              type="button"
              aria-label={s.active ? `Deactivate ${s.name}` : `Reactivate ${s.name}`}
              onClick={() => setToggleTarget(s)}
              className={`rounded-[6px] p-1.5 cursor-pointer ${
                s.active
                  ? 'text-[#b42318] hover:bg-[#fef3f2]'
                  : 'text-[#15803d] hover:bg-[#ecfdf3]'
              }`}
            >
              {s.active ? (
                <UserX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <UserCheck className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Staff & Roles"
        description="Invite team members, assign admin roles, and manage access. You cannot demote or deactivate your own account."
        action={
          <button type="button" onClick={openInvite} className={adminPrimaryBtnClass}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Invite staff</span>
          </button>
        }
      />

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        <DataTable rows={rows} columns={columns} loading={loading} />
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#101828]/50 p-4 backdrop-blur-[2px]"
          onClick={() => setModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] rounded-[12px] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#eaecf0] px-6 py-4">
              <h2 className="text-[18px] font-semibold text-[#101828]">
                {editing ? 'Edit Staff Member' : 'Invite Staff Member'}
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setModalOpen(false)}
                className="p-1 text-[#667085] hover:bg-[#f2f4f7] rounded cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {formError && (
                <p
                  role="alert"
                  className="rounded-[8px] border border-[#fecdca] bg-[#fef3f2] px-3.5 py-2.5 text-[13.5px] text-[#b42318]"
                >
                  {formError}
                </p>
              )}
              <FormField label="Full Name" htmlFor="stf-name" required>
                <input
                  id="stf-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={adminInputClass}
                />
              </FormField>
              {!editing && (
                <FormField label="Work Email" htmlFor="stf-email" required>
                  <input
                    id="stf-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@atirc.org.ng"
                    className={adminInputClass}
                  />
                </FormField>
              )}
              <FormField label="Job Title" htmlFor="stf-title">
                <input
                  id="stf-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Programme Reviewer"
                  className={adminInputClass}
                />
              </FormField>
              <FormField
                label="Role"
                htmlFor="stf-role"
                help={
                  editing?.id === user.id
                    ? 'You cannot change your own role.'
                    : 'Controls menu visibility and permitted actions.'
                }
              >
                <select
                  id="stf-role"
                  disabled={editing?.id === user.id}
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className={adminSelectClass}
                >
                  <option value="super_admin">Super Admin</option>
                  <option value="editor">Content Editor</option>
                  <option value="reviewer">Reviewer</option>
                </select>
              </FormField>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className={adminSecondaryBtnClass}
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className={adminPrimaryBtnClass}>
                  {saving ? 'Saving…' : editing ? 'Save changes' : 'Send invite'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(toggleTarget)}
        title={toggleTarget?.active ? 'Deactivate staff account?' : 'Reactivate staff account?'}
        description={
          toggleTarget?.active
            ? `${toggleTarget.name} will no longer be able to sign in to the admin panel.`
            : `${toggleTarget?.name} will regain access using their existing role.`
        }
        confirmLabel={toggleTarget?.active ? 'Deactivate' : 'Reactivate'}
        tone={toggleTarget?.active ? 'danger' : 'primary'}
        onCancel={() => setToggleTarget(null)}
        onConfirm={handleConfirmToggle}
      />
    </div>
  );
};
