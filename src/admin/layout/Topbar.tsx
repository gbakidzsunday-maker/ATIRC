import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, LogOut, Menu, Search, Settings, User } from 'lucide-react';
import { AdminUser } from '../types';
import { can, ROLE_LABELS } from '../lib/permissions';

interface TopbarProps {
  user: AdminUser;
  onOpenMenu: () => void;
  onLogout: () => void;
}

const getPageTitle = (pathname: string): string => {
  if (pathname === '/' || pathname === '') return 'Dashboard';
  if (pathname.startsWith('/applications/new')) return 'Add Application';
  if (pathname.startsWith('/applications/')) return 'Application Detail';
  if (pathname.startsWith('/applications')) return 'Applications Inbox';
  if (pathname.startsWith('/opportunities')) return 'Opportunities';
  if (pathname.startsWith('/courses')) return 'Courses & Enrolments';
  if (pathname.startsWith('/content/news')) return 'News & Events';
  if (pathname.startsWith('/content/gallery')) return 'Gallery';
  if (pathname.startsWith('/content/resources')) return 'Resources';
  if (pathname.startsWith('/site/about')) return 'About Page';
  if (pathname.startsWith('/site/legal')) return 'Legal Pages';
  if (pathname.startsWith('/site/home')) return 'Home & Contact';
  if (pathname.startsWith('/messages')) return 'Messages';
  if (pathname.startsWith('/subscribers')) return 'Subscribers';
  if (pathname.startsWith('/notifications')) return 'Notifications';
  if (pathname.startsWith('/users')) return 'Users';
  if (pathname.startsWith('/staff')) return 'Staff';
  if (pathname.startsWith('/settings')) return 'Settings';
  if (pathname.startsWith('/activity')) return 'Activity Log';
  return 'ATIRC Admin';
};

export const Topbar: React.FC<TopbarProps> = ({ user, onOpenMenu, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    if (!q) return;
    if (can(user.role, 'applications:view')) {
      navigate(`/applications?q=${encodeURIComponent(q)}`);
    } else if (can(user.role, 'opportunities:view')) {
      navigate(`/opportunities?q=${encodeURIComponent(q)}`);
    }
    setSearch('');
  };

  return (
    <header className="sticky top-0 z-30 flex h-[72px] w-full items-center justify-between gap-3 border-b border-[#eaecf0] bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#eaecf0] text-[#344054] hover:bg-[#f9fafb] cursor-pointer shrink-0"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="truncate font-sans text-[16px] sm:text-[18px] font-semibold text-[#101828]">
          {getPageTitle(location.pathname)}
        </p>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <form onSubmit={handleGlobalSearch} className="hidden md:block relative w-[240px] xl:w-[290px]">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Quick search…"
            aria-label="Quick search admin"
            className="h-[40px] w-full rounded-[8px] border border-[#d0d5dd] bg-[#f9fafb] pl-9 pr-3 font-sans text-[13.5px] text-[#101828] placeholder:text-[#98a2b3] focus:bg-white focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea]"
          />
        </form>

        {can(user.role, 'notifications:send') && (
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => navigate('/notifications')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#eaecf0] bg-white text-[#344054] hover:bg-[#f9fafb] cursor-pointer"
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
          </button>
        )}

        <div ref={menuRef} className="relative">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-[8px] border border-[#eaecf0] bg-white py-1.5 pl-1.5 pr-2.5 hover:bg-[#f9fafb] cursor-pointer"
          >
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-7 w-7 rounded-full object-cover object-top shrink-0"
              />
            ) : (
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#fee9ea] text-[#cf1c25] shrink-0">
                <User className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
            <span className="hidden sm:block max-w-[120px] truncate font-sans text-[13.5px] font-medium text-[#101828]">
              {user.name}
            </span>
            <ChevronDown className="h-4 w-4 text-[#667085]" aria-hidden="true" />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-[calc(100%+8px)] w-[220px] rounded-[10px] border border-[#eaecf0] bg-white py-1 shadow-[0_12px_28px_rgba(16,24,40,0.12)] z-50"
            >
              <div className="px-3.5 py-2.5 border-b border-[#eaecf0]">
                <p className="truncate font-sans text-[13.5px] font-semibold text-[#101828]">
                  {user.name}
                </p>
                <p className="truncate font-sans text-[12px] text-[#667085]">
                  {ROLE_LABELS[user.role]}
                </p>
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/settings');
                }}
                className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left font-sans text-[13.5px] text-[#344054] hover:bg-[#f9fafb] cursor-pointer"
              >
                <Settings className="h-4 w-4" aria-hidden="true" />
                <span>Settings</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout();
                }}
                className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left font-sans text-[13.5px] text-[#b42318] hover:bg-[#fef3f2] cursor-pointer"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
