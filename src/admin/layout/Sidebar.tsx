import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Activity,
  Bell,
  BookOpen,
  Briefcase,
  FileText,
  FolderOpen,
  Home,
  Image,
  Inbox,
  LayoutDashboard,
  Mail,
  Newspaper,
  Scale,
  Settings,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { AtircLogo } from '../../components/AtircLogo';
import { AdminAction, can, ROLE_LABELS } from '../lib/permissions';
import { AdminUser } from '../types';

interface NavEntry {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  permission: AdminAction;
  end?: boolean;
}

interface NavGroup {
  title: string;
  items: NavEntry[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', to: '/', icon: LayoutDashboard, permission: 'dashboard:view', end: true },
    ],
  },
  {
    title: 'Applications',
    items: [
      { label: 'Inbox', to: '/applications', icon: Inbox, permission: 'applications:view' },
    ],
  },
  {
    title: 'Programmes',
    items: [
      { label: 'Opportunities', to: '/opportunities', icon: Briefcase, permission: 'opportunities:view' },
      { label: 'Courses & Enrolments', to: '/courses', icon: BookOpen, permission: 'courses:view' },
    ],
  },
  {
    title: 'Content',
    items: [
      { label: 'News & Events', to: '/content/news', icon: Newspaper, permission: 'content:manage' },
      { label: 'Gallery', to: '/content/gallery', icon: Image, permission: 'content:manage' },
      { label: 'Resources', to: '/content/resources', icon: FolderOpen, permission: 'content:manage' },
    ],
  },
  {
    title: 'Website',
    items: [
      { label: 'About Page', to: '/site/about', icon: FileText, permission: 'about:manage' },
      { label: 'Legal Pages', to: '/site/legal', icon: Scale, permission: 'legal:view' },
      { label: 'Home & Contact', to: '/site/home', icon: Home, permission: 'site:home' },
    ],
  },
  {
    title: 'Communication',
    items: [
      { label: 'Messages', to: '/messages', icon: Mail, permission: 'messages:manage' },
      { label: 'Subscribers', to: '/subscribers', icon: UserCheck, permission: 'subscribers:manage' },
      { label: 'Notifications', to: '/notifications', icon: Bell, permission: 'notifications:send' },
    ],
  },
  {
    title: 'People',
    items: [
      { label: 'Users', to: '/users', icon: Users, permission: 'users:manage' },
      { label: 'Staff', to: '/staff', icon: ShieldCheck, permission: 'staff:manage' },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Settings', to: '/settings', icon: Settings, permission: 'settings:view' },
      { label: 'Activity Log', to: '/activity', icon: Activity, permission: 'activity:view' },
    ],
  },
];

interface SidebarProps {
  user: AdminUser;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ user, mobileOpen, onCloseMobile }) => {
  const visibleGroups = NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => can(user.role, item.permission)),
  })).filter((group) => group.items.length > 0);

  const navContent = (
    <div className="flex h-full flex-col bg-white border-r border-[#eaecf0]">
      <div className="flex h-[72px] shrink-0 items-center justify-between px-5 border-b border-[#eaecf0]">
        <div className="flex items-center gap-2 min-w-0">
          <AtircLogo variant="dark" className="h-[30px]" />
          <span className="rounded bg-[#f9fafb] border border-[#eaecf0] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#667085]">
            Admin
          </span>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden rounded-[6px] p-1.5 text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {visibleGroups.map((group) => (
          <div key={group.title}>
            <p className="px-3 mb-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-[#98a2b3]">
              {group.title}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={onCloseMobile}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 rounded-[8px] px-3 py-2 font-sans text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#801719] ${
                          isActive
                            ? 'bg-[#fee9ea] text-[#cf1c25]'
                            : 'text-[#344054] hover:bg-[#f9fafb] hover:text-[#101828]'
                        }`
                      }
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-[#eaecf0] p-4">
        <div className="rounded-[8px] bg-[#f9fafb] border border-[#eaecf0] px-3 py-2.5">
          <p className="truncate font-sans text-[13px] font-semibold text-[#101828]">
            {user.name}
          </p>
          <p className="mt-0.5 font-sans text-[12px] text-[#667085]">
            {ROLE_LABELS[user.role]}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Fixed 260px desktop sidebar */}
      <aside className="hidden lg:block lg:w-[260px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {navContent}
      </aside>

      {/* Mobile / tablet drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#101828]/45 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[260px] max-w-[85vw] h-full shadow-xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
