import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { AtircLogo } from './AtircLogo';
import { Button } from './Button';
import { NAV_ITEMS, PathwayId } from '../data/content';

interface NavigationProps {
  activePage?: 'home' | 'about' | 'careers' | 'gallery' | 'news' | 'contact';
  onSelectPathway: (id: PathwayId) => void;
  onNavigate: (href: string) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activePage = 'home',
  onSelectPathway,
  onNavigate,
  onOpenAuth,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setSearchOpen(false);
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

  const handleLinkClick = (href: string) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    if (q.includes('learn')) onSelectPathway('learning');
    else if (q.includes('incub')) onSelectPathway('incubation');
    else if (q.includes('research')) onSelectPathway('research');
    else if (q.includes('consult')) onSelectPathway('consulting');
    else if (q.includes('faq') || q.includes('question')) onNavigate('#faq');
    else if (q.includes('news') || q.includes('update')) onNavigate('#latest-updates');
    else if (q.includes('testim')) onNavigate('#testimonials');
    else onNavigate('#what-we-do');
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 lg:px-12 pt-2 sm:pt-[15px] pointer-events-none">
      <div
        className={`relative pointer-events-auto mx-auto max-w-[1344px] h-[60px] sm:h-[73px] rounded-[12px] border px-3 sm:px-6 lg:px-[40px] flex items-center justify-between gap-2 sm:gap-4 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-200 ${
          isScrolled
            ? 'bg-white/72 border-white/70 backdrop-blur-xl shadow-[0_8px_28px_rgba(19,3,4,0.08)]'
            : 'bg-white/55 border-white/60 backdrop-blur-lg shadow-[0_4px_20px_rgba(19,3,4,0.05)]'
        }`}
      >
        <div className="flex items-center gap-4 xl:gap-6 min-w-0">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#home');
            }}
            className="shrink-0 flex items-center"
          >
            <AtircLogo variant="dark" className="w-[116px] sm:w-[136px] h-[34px] sm:h-[37px]" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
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
                    className="inline-flex items-center gap-1 px-[10px] py-[8px] font-sans font-medium text-[14px] leading-[20px] tracking-[-0.3px] text-nav-link hover:text-deep-red transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-[6px]"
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
                    handleLinkClick(
                      item.label === 'About'
                        ? '#about'
                        : item.label === 'Careers'
                          ? '#careers'
                          : item.label === 'Gallery'
                            ? '#gallery'
                            : item.label === 'News & Events'
                              ? '#news'
                              : item.label === 'Contact'
                                ? '#contact'
                                : item.href
                    );
                  }}
                  className={`px-[10px] py-[8px] font-sans font-medium text-[14px] leading-[20px] tracking-[-0.3px] transition-colors whitespace-nowrap shrink-0 rounded-[6px] ${
                    (item.label === 'About' && activePage === 'about') ||
                    (item.label === 'Careers' && activePage === 'careers') ||
                    (item.label === 'Gallery' && activePage === 'gallery') ||
                    (item.label === 'News & Events' && activePage === 'news') ||
                    (item.label === 'Contact' && activePage === 'contact')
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

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div ref={searchRef} className="sm:relative flex items-center">
            <button
              type="button"
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((v) => !v)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] text-nav-link hover:bg-white/60 hover:text-deep-red transition-colors cursor-pointer"
            >
              <Search className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]" strokeWidth={1.75} aria-hidden="true" />
            </button>

            {searchOpen && (
              <form
                onSubmit={handleSearchSubmit}
                className="absolute left-0 right-0 sm:left-auto sm:right-0 top-[calc(100%+8px)] sm:top-[calc(100%+12px)] sm:w-[280px] bg-white rounded-[10px] border border-border-subtle shadow-[0_12px_32px_rgba(0,0,0,0.12)] p-2 flex items-center gap-2 z-50"
              >
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ATIRC..."
                  aria-label="Search ATIRC"
                  className="flex-1 min-w-0 px-3 py-2 text-[14px] font-sans text-charcoal bg-transparent border border-border-faq rounded-[6px]"
                />
                <Button type="submit" variant="flat" size="compact">
                  Go
                </Button>
              </form>
            )}
          </div>

          <span
            className="hidden sm:block w-px h-6 bg-border-subtle shrink-0"
            aria-hidden="true"
          />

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
                    handleLinkClick(
                      item.label === 'About'
                        ? '#about'
                        : item.label === 'Careers'
                          ? '#careers'
                          : item.label === 'Gallery'
                            ? '#gallery'
                            : item.label === 'News & Events'
                              ? '#news'
                              : item.label === 'Contact'
                                ? '#contact'
                                : item.href
                    );
                  }}
                  className={`block px-3 py-2.5 rounded-[8px] font-sans font-medium text-[15px] transition-colors ${
                    (item.label === 'About' && activePage === 'about') ||
                    (item.label === 'Careers' && activePage === 'careers') ||
                    (item.label === 'Gallery' && activePage === 'gallery') ||
                    (item.label === 'News & Events' && activePage === 'news') ||
                    (item.label === 'Contact' && activePage === 'contact')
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
        </div>
      )}
    </header>
  );
};
