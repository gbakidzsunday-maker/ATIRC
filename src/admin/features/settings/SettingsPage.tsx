import React, { useCallback, useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { AdminSettings, AdminUser } from '../../types';
import { settingsService } from '../../services/systemService';
import { can, ROLE_LABELS } from '../../lib/permissions';
import { PageHeader } from '../../components/PageHeader';
import { ErrorState, SkeletonRows } from '../../components/States';
import { useToast } from '../../components/Toast';
import {
  adminInputClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  FormField,
} from '../../components/FormField';

interface SettingsPageProps {
  user: AdminUser;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ user }) => {
  const { showToast } = useToast();
  const canEditOrg = can(user.role, 'settings:org');

  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [pwdError, setPwdError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setSettings(await settingsService.get());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load settings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSaveOrg = async () => {
    if (!settings) return;
    setSaving(true);
    try {
      setSettings(await settingsService.save(settings));
      showToast('Settings saved.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Save failed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPwd.length < 4 || newPwd.length < 8) {
      setPwdError('New password must be at least 8 characters.');
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdError('Passwords do not match.');
      return;
    }
    setPwdError(null);
    setCurrentPwd('');
    setNewPwd('');
    setConfirmPwd('');
    showToast('Password updated (prototype simulation).');
  };

  if (loading) return <SkeletonRows rows={5} />;
  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!settings) return null;

  return (
    <div className="space-y-6 max-w-[820px]">
      <PageHeader
        title="Settings"
        description="Manage your staff profile, password, organisation details, and prototype error simulation."
      />

      {/* Own profile */}
      <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-4">
        <h2 className="font-sans text-[16px] font-semibold text-[#101828]">Your Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
          <div>
            <p className="text-[12.5px] font-medium text-[#667085]">Full Name</p>
            <p className="mt-0.5 font-medium text-[#101828]">{user.name}</p>
          </div>
          <div>
            <p className="text-[12.5px] font-medium text-[#667085]">Email</p>
            <p className="mt-0.5 font-medium text-[#101828]">{user.email}</p>
          </div>
          <div>
            <p className="text-[12.5px] font-medium text-[#667085]">Title</p>
            <p className="mt-0.5 font-medium text-[#101828]">{user.title}</p>
          </div>
          <div>
            <p className="text-[12.5px] font-medium text-[#667085]">Role</p>
            <p className="mt-0.5 font-medium text-[#101828]">{ROLE_LABELS[user.role]}</p>
          </div>
        </div>
      </section>

      {/* Password change */}
      <form
        onSubmit={handlePasswordChange}
        className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-4"
      >
        <h2 className="font-sans text-[16px] font-semibold text-[#101828]">Change Password</h2>
        {pwdError && (
          <p
            role="alert"
            className="rounded-[8px] border border-[#fecdca] bg-[#fef3f2] px-3.5 py-2.5 text-[13.5px] text-[#b42318]"
          >
            {pwdError}
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FormField label="Current password" htmlFor="pwd-cur">
            <input
              id="pwd-cur"
              type="password"
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
              className={adminInputClass}
            />
          </FormField>
          <FormField label="New password" htmlFor="pwd-new">
            <input
              id="pwd-new"
              type="password"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              className={adminInputClass}
            />
          </FormField>
          <FormField label="Confirm password" htmlFor="pwd-conf">
            <input
              id="pwd-conf"
              type="password"
              value={confirmPwd}
              onChange={(e) => setConfirmPwd(e.target.value)}
              className={adminInputClass}
            />
          </FormField>
        </div>
        <div className="flex justify-end">
          <button type="submit" className={adminSecondaryBtnClass}>
            Update password
          </button>
        </div>
      </form>

      {/* Organisation details */}
      <section className="rounded-[12px] border border-[#eaecf0] bg-white p-6 space-y-4">
        <h2 className="font-sans text-[16px] font-semibold text-[#101828]">
          Organisation Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Organisation Name" htmlFor="org-name">
            <input
              id="org-name"
              disabled={!canEditOrg}
              type="text"
              value={settings.organisationName}
              onChange={(e) => setSettings({ ...settings, organisationName: e.target.value })}
              className={adminInputClass}
            />
          </FormField>
          <FormField label="Support Email" htmlFor="org-email">
            <input
              id="org-email"
              disabled={!canEditOrg}
              type="email"
              value={settings.supportEmail}
              onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
              className={adminInputClass}
            />
          </FormField>
          <FormField label="Website URL" htmlFor="org-url">
            <input
              id="org-url"
              disabled={!canEditOrg}
              type="url"
              value={settings.websiteUrl}
              onChange={(e) => setSettings({ ...settings, websiteUrl: e.target.value })}
              className={adminInputClass}
            />
          </FormField>
          <FormField label="Timezone" htmlFor="org-tz">
            <input
              id="org-tz"
              disabled={!canEditOrg}
              type="text"
              value={settings.timezone}
              onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
              className={adminInputClass}
            />
          </FormField>
        </div>
        <FormField label="Headquarters Address" htmlFor="org-addr">
          <input
            id="org-addr"
            disabled={!canEditOrg}
            type="text"
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            className={adminInputClass}
          />
        </FormField>

        <div className="space-y-2.5 pt-2 border-t border-[#eaecf0]">
          <label className="flex items-center gap-2.5 text-[14px] text-[#344054] cursor-pointer">
            <input
              type="checkbox"
              disabled={!canEditOrg}
              checked={settings.notifyNewApplications}
              onChange={(e) =>
                setSettings({ ...settings, notifyNewApplications: e.target.checked })
              }
              className="h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
            />
            <span>Email alerts for new applications</span>
          </label>
          <label className="flex items-center gap-2.5 text-[14px] text-[#344054] cursor-pointer">
            <input
              type="checkbox"
              disabled={!canEditOrg}
              checked={settings.notifyNewMessages}
              onChange={(e) =>
                setSettings({ ...settings, notifyNewMessages: e.target.checked })
              }
              className="h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
            />
            <span>Email alerts for incoming contact messages</span>
          </label>
        </div>

        <div className="rounded-[8px] border border-[#fed7aa] bg-[#fff7ed] p-4">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.simulateErrors}
              onChange={(e) =>
                setSettings({ ...settings, simulateErrors: e.target.checked })
              }
              className="mt-1 h-4 w-4 rounded border-[#d0d5dd] accent-[#cf1c25]"
            />
            <div>
              <p className="font-sans text-[14px] font-semibold text-[#9a3412]">
                Simulate API errors (prototype testing)
              </p>
              <p className="text-[12.5px] text-[#c2410c]">
                When enabled, list and update calls fail so you can verify error banners and retry
                buttons across the admin panel.
              </p>
            </div>
          </label>
        </div>

        <div className="flex justify-end pt-2">
          <button type="button" disabled={saving} onClick={handleSaveOrg} className={adminPrimaryBtnClass}>
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{saving ? 'Saving…' : 'Save settings'}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
