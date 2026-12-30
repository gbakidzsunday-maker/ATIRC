import React, { useEffect, useRef, useState } from 'react';
import { Bell, ChevronDown, Menu, Search, User, X } from 'lucide-react';
import { AtircLogo } from './AtircLogo';
import { Button } from './Button';
import { NAV_ITEMS, PathwayId } from '../data/content';
import { AuthenticatedUser } from './AuthModal';
import { AppNotification } from '../data/resources';

interface NavigationProps {
  activePage?:
    | 'home'
    | 'about'
    | 'learning'
    | 'incubation'
    | 'research'
    | 'consultancy'
    | 'resources'
    | 'track-application'
    | 'careers'
    | 'gallery'
    | 'news'
    | 'contact';
  currentUser?: AuthenticatedUser | null;
  notifications?: AppNotification[];
  onMarkNotificationsRead?: () => void;
  onOpenProfile?: () => void;
  onLogout?: () => void;
  onSelectPathway: (id: PathwayId) => void;
  onNavigate: (href: string) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

const EmptyNotificationsIcon: React.FC = () => (
  <svg
    viewBox="0 0 120 110"
    className="w-[96px] h-[88px] mx-auto text-[#98a2b3]"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M33 27L22 30C15 32 11 39 13 46L26 91C28 98 35 102 42 100L72 91"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <rect
      x="38"
      y="10"
      width="56"
      height="74"
      rx="16"
      transform="rotate(9 38 10)"
      fill="#ffffff"
      stroke="currentColor"
      strokeWidth="2.2"
    />
    <line
      x1="54"
      y1="38"
      x2="74"
      y2="41"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <line
      x1="51"
      y1="52"
      x2="63"
      y2="54"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const Navigation: React.FC<NavigationProps> = ({
  activePage = 'home',
  currentUser = null,
  notifications = [],
  onMarkNotificationsRead,
  onOpenProfile,
  onLogout,
  onSelectPathway,
  onNavigate,
  onOpenAuth,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(target)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setSearchOpen(false);
        setNotificationsOpen(false);
        setProfileOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const mapNavHref = (label: string, fallback: string) => {
    if (label === 'About') return '#about';
    if (label === 'Resources') return '#resources';
    if (label === 'Careers') return '#careers';
    if (label === 'Gallery') return '#gallery';
    if (label === 'News & Events') return '#news';
    if (label === 'Contact') return '#contact';
    return fallback;
  };

  const isNavItemActive = (label: string) =>
    (label === 'About' && activePage === 'about') ||
    (label === 'What We Do' &&
      (activePage === 'learning' ||
        activePage === 'incubation' ||
        activePage === 'research' ||
        activePage === 'consultancy')) ||
    (label === 'Resources' && activePage === 'resources') ||
    (label === 'Careers' && activePage === 'careers') ||
    (label === 'Gallery' && activePage === 'gallery') ||
    (label === 'News & Events' && activePage === 'news') ||
    (label === 'Contact' && activePage === 'contact');

  const handleLinkClick = (href: string) => {
    setDropdownOpen(false);
    setNotificationsOpen(false);
    setProfileOpen(false);
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    if (q.includes('resource') || q.includes('paper') || q.includes('report')) {
      onNavigate('#resources');
    } else if (q.includes('learn')) {
      onSelectPathway('learning');
    } else if (q.includes('incub')) {
      onSelectPathway('incubation');
    } else if (q.includes('research')) {
      onSelectPathway('research');
    } else if (q.includes('consult')) {
      onSelectPathway('consulting');
    } else if (q.includes('faq') || q.includes('question')) {
      onNavigate('#faq');
    } else if (q.includes('gallery') || q.includes('photo') || q.includes('video')) {
      onNavigate('#gallery');
    } else if (q.includes('career') || q.includes('job')) {
      onNavigate('#careers');
    } else if (q.includes('contact') || q.includes('support')) {
      onNavigate('#contact');
    } else if (q.includes('news') || q.includes('event') || q.includes('update')) {
      onNavigate('#news');
    } else if (q.includes('testim')) {
      onNavigate('#testimonials');
    } else {
      onNavigate('#what-we-do');
    }
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 lg:px-12 pt-2 sm:pt-[15px] pointer-events-none">
      <div
        className={`relative pointer-events-auto mx-auto max-w-[1344px] h-[60px] sm:h-[73px] rounded-[12px] border px-3 sm:px-6 lg:px-[40px] flex items-center justify-between gap-2 sm:gap-4 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-200 ${
          isScrolled
            ? 'bg-white/82 border-white/75 backdrop-blur-xl shadow-[0_8px_28px_rgba(19,3,4,0.08)]'
            : 'bg-white/65 border-white/65 backdrop-blur-lg shadow-[0_4px_20px_rgba(19,3,4,0.05)]'
        }`}
      >
        <div className="flex items-center gap-4 xl:gap-6 min-w-0">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="shrink-0 flex items-center"
          >
            <AtircLogo variant="dark" className="w-[116px] sm:w-[136px] h-[34px] sm:h-[37px]" />
          </a>

          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setDropdownOpen((v) => !v)}
                    className={`inline-flex items-center gap-1 px-[10px] py-[8px] font-sans font-medium text-[14px] leading-[20px] tracking-[-0.3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-[6px] ${
                      isNavItemActive(item.label)
                        ? 'bg-atirc-red-100 text-deep-red'
                        : 'text-nav-link hover:text-deep-red'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-[20px] h-[20px] transition-transform duration-150 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute left-0 top-full pt-3 z-50">
                      <div
                        role="menu"
                        className="w-[236px] rounded-[10px] bg-white border border-border-nav shadow-[0_14px_38px_rgba(19,3,4,0.12)] overflow-hidden divide-y divide-[#eceef0]"
                      >
                        {item.dropdownItems?.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              const id = sub.href.replace('#pathway-', '') as PathwayId;
                              setDropdownOpen(false);
                              onSelectPathway(id);
                            }}
                            className="w-full text-left px-5 py-4 font-sans font-medium text-[15.5px] leading-[22px] text-nav-link hover:bg-atirc-red-100 hover:text-deep-red transition-colors cursor-pointer"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(mapNavHref(item.label, item.href));
                  }}
                  className={`px-[10px] py-[8px] font-sans font-medium text-[14px] leading-[20px] tracking-[-0.3px] transition-colors whitespace-nowrap shrink-0 rounded-[6px] ${
                    isNavItemActive(item.label)
                      ? 'bg-atirc-red-100 text-deep-red'
                      : 'text-nav-link hover:text-deep-red'
                  }`}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
          {/* Search Popover */}
          <div ref={searchRef} className="sm:relative flex items-center">
            <button
              type="button"
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen((v) => !v);
                setNotificationsOpen(false);
                setProfileOpen(false);
              }}
              className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] text-nav-link hover:bg-white/70 hover:text-deep-red transition-colors cursor-pointer"
            >
              <Search className="w-[21px] h-[21px] sm:w-[22px] sm:h-[22px]" strokeWidth={1.75} aria-hidden="true" />
            </button>

            {searchOpen && (
              <form
                onSubmit={handleSearchSubmit}
                className="absolute left-3 right-3 sm:left-auto sm:right-0 top-[calc(100%+10px)] sm:top-[calc(100%+18px)] sm:w-[440px] md:w-[500px] bg-white rounded-[10px] border border-[#d0d5dd] shadow-[0_14px_38px_rgba(16,24,40,0.14)] px-4 sm:px-5 h-[54px] flex items-center gap-3 z-50"
              >
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for anything....."
                  aria-label="Search for anything"
                  className="flex-1 min-w-0 bg-transparent font-sans text-[15px] text-[#101828] placeholder:text-[#667085] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-[#101828] hover:text-[#cf1c25] transition-colors cursor-pointer shrink-0"
                >
                  <Search className="w-[20px] h-[20px]" strokeWidth={1.9} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          <span className="hidden sm:block w-px h-6 bg-[#d0d5dd] shrink-0" aria-hidden="true" />

          {currentUser ? (
            <>
              {/* Notifications Bell + Popover */}
              <div ref={notificationsRef} className="sm:relative flex items-center">
                <button
                  type="button"
                  aria-label="Notifications"
                  aria-expanded={notificationsOpen}
                  onClick={() => {
                    setNotificationsOpen((v) => !v);
                    setSearchOpen(false);
                    setProfileOpen(false);
                  }}
                  className="relative inline-flex items-center justify-center w-[40px] h-[40px] sm:w-[42px] sm:h-[42px] rounded-[8px] bg-[#f2f4f7]/85 hover:bg-[#e4e7ec] text-[#101828] transition-colors cursor-pointer"
                >
                  <Bell className="w-[20px] h-[20px]" strokeWidth={1.75} aria-hidden="true" />
                  {unreadCount > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#cf1c25] ring-2 ring-[#f2f4f7]"
                    />
                  )}
                </button>

                {notificationsOpen && (
                  <div
                    role="dialog"
                    aria-label="Notifications"
                    className="absolute left-3 right-3 sm:left-auto sm:right-0 top-[calc(100%+10px)] sm:top-[calc(100%+18px)] sm:w-[440px] md:w-[468px] rounded-[12px] bg-white border border-[#eaecf0] shadow-[0_18px_48px_rgba(16,24,40,0.16)] p-5 sm:p-6 z-50"
                  >
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <h3 className="font-sans font-semibold text-[18px] sm:text-[20px] text-[#101828]">
                        Notifications
                      </h3>
                      {notifications.length > 0 && (
                        <button
                          type="button"
                          onClick={() => onMarkNotificationsRead?.()}
                          className="font-sans text-[13.5px] font-medium text-[#801719] hover:text-[#cf1c25] underline underline-offset-4 transition-colors cursor-pointer"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>

                    {notifications.length > 0 ? (
                      <div className="flex flex-col gap-3 max-h-[340px] overflow-y-auto pr-0.5">
                        {notifications.map((notif) => (
                          <div
                            key={notif.id}
                            className="rounded-[10px] border border-[#e4e7ec] bg-white p-3.5 flex items-center gap-3.5 hover:border-[#d0d5dd] transition-colors"
                          >
                            <div
                              aria-hidden="true"
                              className="w-[46px] h-[46px] rounded-[8px] bg-[#d9d9d9] shrink-0"
                            />
                            <p className="flex-1 min-w-0 font-sans text-[13.5px] sm:text-[14px] leading-[19px] text-[#344054]">
                              {notif.prefix}
                              <strong className="font-semibold text-[#101828]">
                                {notif.highlight}
                              </strong>
                              {notif.suffix}
                            </p>
                            <span className="font-sans text-[12px] text-[#667085] whitespace-nowrap shrink-0 self-center">
                              {notif.timeAgo}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-10 sm:py-12 text-center">
                        <EmptyNotificationsIcon />
                        <p className="mt-4 font-sans font-semibold text-[17px] text-[#101828]">
                          No notifications available
                        </p>
                        <p className="mt-1.5 font-sans text-[14px] text-[#667085]">
                          You&apos;re all caught up!
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Avatar + Profile Dropdown */}
              <div ref={profileRef} className="hidden sm:flex relative items-center">
                <button
                  type="button"
                  aria-label="Open account menu"
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  onClick={() => {
                    setProfileOpen((v) => !v);
                    setSearchOpen(false);
                    setNotificationsOpen(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-full p-0.5 pr-1.5 hover:bg-white/70 transition-colors cursor-pointer"
                >
                  <span className="relative w-[38px] h-[38px] shrink-0 block">
                    {currentUser.avatar ? (
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.name}
                        className="w-full h-full rounded-full object-cover object-top"
                      />
                    ) : (
                      <span className="w-full h-full rounded-full bg-[#f31f27] flex items-center justify-center text-white">
                        <User className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 w-[10px] h-[10px] rounded-full bg-[#12b76a] ring-2 ring-white"
                    />
                  </span>
                  <ChevronDown
                    className={`w-[18px] h-[18px] text-[#344054] transition-transform duration-150 ${
                      profileOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </button>

                {profileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-[calc(100%+18px)] w-[252px] rounded-[12px] bg-white border border-[#eaecf0] shadow-[0_16px_42px_rgba(16,24,40,0.16)] overflow-hidden divide-y divide-[#f2f4f7] z-50"
                  >
                    <div className="px-4 py-3.5 flex items-center gap-3">
                      <div className="relative w-[40px] h-[40px] shrink-0">
                        {currentUser.avatar ? (
                          <img
                            src={currentUser.avatar}
                            alt={currentUser.name}
                            className="w-full h-full rounded-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full rounded-full bg-[#f31f27] flex items-center justify-center text-white">
                            <User className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
                          </div>
                        )}
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 right-0 w-[10px] h-[10px] rounded-full bg-[#12b76a] ring-2 ring-white"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-sans font-semibold text-[14px] leading-[20px] text-[#101828] truncate">
                          {currentUser.name}
                        </p>
                        <p className="font-sans text-[13px] leading-[18px] text-[#667085] truncate">
                          {currentUser.email}
                        </p>
                      </div>
                    </div>

                    <div className="divide-y divide-[#f2f4f7]">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleLinkClick('#track-application')}
                        className="w-full text-left px-4 py-3 font-sans text-[14px] font-medium text-[#344054] hover:bg-[#f9fafb] hover:text-[#101828] transition-colors cursor-pointer"
                      >
                        Track Application
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setProfileOpen(false);
                          onOpenProfile?.();
                        }}
                        className="w-full text-left px-4 py-3 font-sans text-[14px] font-medium text-[#344054] hover:bg-[#f9fafb] hover:text-[#101828] transition-colors cursor-pointer"
                      >
                        View profile
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleLinkClick('#change-password')}
                        className="w-full text-left px-4 py-3 font-sans text-[14px] font-medium text-[#344054] hover:bg-[#f9fafb] hover:text-[#101828] transition-colors cursor-pointer"
                      >
                        Change Password
                      </button>
                      <a
                        role="menuitem"
                        href="https://whatsapp.com"
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setProfileOpen(false)}
                        className="block w-full text-left px-4 py-3 font-sans text-[14px] font-medium text-[#344054] hover:bg-[#f9fafb] hover:text-[#101828] transition-colors"
                      >
                        Go to Whatsapp Channel
                      </a>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleLinkClick('#contact')}
                        className="w-full text-left px-4 py-3 font-sans text-[14px] font-medium text-[#344054] hover:bg-[#f9fafb] hover:text-[#101828] transition-colors cursor-pointer"
                      >
                        Support
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setProfileOpen(false);
                          onLogout?.();
                        }}
                        className="w-full text-left px-4 py-3 font-sans text-[14px] font-medium text-[#344054] hover:bg-[#fff5f5] hover:text-[#cf1c25] transition-colors cursor-pointer"
                      >
                        Log out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="hidden sm:inline-flex items-center px-2 py-2 font-noto-sans font-medium text-[14px] leading-[20px] text-nav-login hover:text-deep-red transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Login
              </button>

              <Button
                variant="flat"
                size="default"
                onClick={() => onOpenAuth('signup')}
                className="hidden sm:inline-flex w-auto px-5 lg:w-[164px] lg:px-[16px] py-[12px] text-[15px] lg:text-[16px] font-bold rounded-[8px]"
              >
                Get Started
              </Button>
            </>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-[8px] text-nav-link hover:bg-white/60 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="pointer-events-auto xl:hidden mx-auto max-w-[1344px] mt-2 max-h-[calc(100dvh-88px)] overflow-y-auto rounded-[12px] bg-white border border-border-nav shadow-[0_16px_40px_rgba(0,0,0,0.12)] p-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(mapNavHref(item.label, item.href));
                  }}
                  className={`block px-3 py-2.5 rounded-[8px] font-sans font-medium text-[15px] transition-colors ${
                    isNavItemActive(item.label)
                      ? 'bg-atirc-red-100 text-deep-red'
                      : 'text-nav-link hover:bg-atirc-red-100 hover:text-deep-red'
                  }`}
                >
                  {item.label}
                </a>
                {item.dropdownItems && (
                  <div className="pl-4 flex flex-col gap-0.5 mb-1">
                    {item.dropdownItems.map((sub) => (
                      <button
                        key={sub.label}
                        type="button"
                        onClick={() => {
                          const id = sub.href.replace('#pathway-', '') as PathwayId;
                          setMobileMenuOpen(false);
                          onSelectPathway(id);
                        }}
                        className="text-left px-3 py-2 rounded-[6px] font-sans text-[14px] text-muted-text hover:text-deep-red hover:bg-page cursor-pointer"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {currentUser ? (
            <div className="mt-4 pt-4 border-t border-border-nav flex flex-col gap-3">
              <div className="flex items-center gap-3 px-2">
                <div className="relative w-10 h-10 shrink-0">
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-full h-full rounded-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-[#f31f27] flex items-center justify-center text-white">
                      <User className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
                    </div>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#12b76a] ring-2 ring-white"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-sans font-semibold text-[14px] text-[#101828] truncate">
                    {currentUser.name}
                  </p>
                  <p className="font-sans text-[12.5px] text-[#667085] truncate">
                    {currentUser.email}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={() => handleLinkClick('#track-application')}
                  className="px-3 py-2.5 rounded-[8px] border border-[#d0d5dd] font-sans text-[13.5px] font-medium text-[#344054] hover:bg-[#f9fafb] cursor-pointer"
                >
                  Track Application
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('#change-password')}
                  className="px-3 py-2.5 rounded-[8px] border border-[#d0d5dd] font-sans text-[13.5px] font-medium text-[#344054] hover:bg-[#f9fafb] cursor-pointer"
                >
                  Change Password
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenProfile?.();
                  }}
                  className="px-3 py-2.5 rounded-[8px] border border-[#d0d5dd] font-sans text-[13.5px] font-medium text-[#344054] cursor-pointer"
                >
                  View profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout?.();
                  }}
                  className="px-3 py-2.5 rounded-[8px] bg-[#fee9ea] font-sans text-[14px] font-semibold text-[#cf1c25] cursor-pointer"
                >
                  Log out
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4 pt-4 border-t border-border-nav flex flex-col min-[360px]:flex-row sm:hidden items-stretch min-[360px]:items-center gap-2.5 min-[360px]:gap-3">
              <Button
                variant="secondary"
                className="flex-1 px-4 py-3 text-[15px]"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('login');
                }}
              >
                Login
              </Button>
              <Button
                variant="flat"
                className="flex-1 px-4 py-3 text-[15px]"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('signup');
                }}
              >
                Get Started
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
