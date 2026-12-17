import { ReactNode, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, Moon, Search, ShieldAlert, Sun, X } from 'lucide-react';
import { ALL_PAGES, DEPARTMENTS } from '../data/navigation';
import { DepartmentId } from '../types/forensics';
import { SearchModal } from './SearchModal';

interface LayoutProps {
  children: ReactNode;
}

const TOP_NAV_LINKS: { label: string; to: string; dept: DepartmentId }[] = [
  { label: 'Overview', to: '/', dept: 'hub' },
  { label: 'Biology', to: '/biology/evidence-collection', dept: 'biology' },
  { label: 'Chemistry', to: '/chemistry/trace-toxicology', dept: 'chemistry' },
  { label: 'Cyber', to: '/cyber/acquisition-hashing', dept: 'cyber' },
  { label: 'Organization', to: '/organization/about', dept: 'organization' },
];

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('mastermind_theme_pref');
    if (saved) return saved === 'dark';
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('mastermind_theme_pref', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('mastermind_theme_pref', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const currentPage =
    ALL_PAGES.find((p) => p.path === location.pathname) || ALL_PAGES[0];
  const currentDept = DEPARTMENTS[currentPage.department];
  const siblingPages = ALL_PAGES.filter((p) => p.department === currentPage.department);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-[#07090E] dark:text-slate-100">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#07090E]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            MASTERMIND
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {TOP_NAV_LINKS.map((item) => {
              const active = currentPage.department === item.dept;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    active
                      ? 'border-blue-600 text-slate-900 dark:border-blue-400 dark:text-white'
                      : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA on desktop + mobile drawer toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/organization/contact"
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-slate-900 dark:bg-slate-100 px-4 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              Case Intake
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 p-2 text-slate-700 dark:text-slate-300"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] px-4 py-4 max-h-[80vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="flex flex-1 items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs text-slate-600 dark:text-slate-300"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search pages &amp; methods</span>
              </button>
              <button
                type="button"
                onClick={() => setIsDark((d) => !d)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-medium"
              >
                {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>

            {(['hub', 'biology', 'chemistry', 'cyber', 'organization'] as DepartmentId[]).map(
              (deptId) => {
                const deptMeta = DEPARTMENTS[deptId];
                const pages = ALL_PAGES.filter((p) => p.department === deptId);
                return (
                  <div key={deptId} className="space-y-1.5">
                    <p className={`text-xs font-semibold ${deptMeta.accentText}`}>
                      {deptMeta.label}
                    </p>
                    <div className="grid grid-cols-1 gap-1">
                      {pages.map((p) => (
                        <Link
                          key={p.path}
                          to={p.path}
                          className={`rounded-md px-2.5 py-2 text-sm ${
                            location.pathname === p.path
                              ? 'bg-slate-100 dark:bg-slate-800 font-medium text-slate-900 dark:text-white'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {p.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
            )}
          </div>
        )}
      </header>

      {/* Workspace Breadcrumb, Sub-Navigation, Quick Search & Theme Switch */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-slate-900 dark:hover:text-white">
              MASTERMIND
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              to={currentDept.defaultPath}
              className={`font-medium ${currentDept.accentText}`}
            >
              {currentDept.label}
            </Link>
            {currentPage.path !== '/' && (
              <>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-slate-900 dark:text-slate-200 font-medium">
                  {currentPage.shortTitle}
                </span>
              </>
            )}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 transition-colors whitespace-nowrap"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Quick Search</span>
              <span className="font-mono text-[11px] text-slate-400">Ctrl+K</span>
            </button>
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label="Toggle color theme"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 transition-colors whitespace-nowrap"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
          </div>
        </div>

        {/* Department Route Sub-Nav */}
        <nav
          aria-label="Department sub-navigation"
          className="mx-auto max-w-7xl px-4 sm:px-6 pb-2.5 flex items-center gap-2 overflow-x-auto"
        >
          {siblingPages.map((page) => {
            const active = location.pathname === page.path;
            return (
              <Link
                key={page.path}
                to={page.path}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {page.shortTitle}
              </Link>
            );
          })}
          {currentPage.department === 'hub' && (
            <>
              <Link
                to="/biology/evidence-collection"
                className="rounded-md px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 whitespace-nowrap shrink-0"
              >
                Biological Forensics (4)
              </Link>
              <Link
                to="/chemistry/trace-toxicology"
                className="rounded-md px-3 py-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 whitespace-nowrap shrink-0"
              >
                Chemical Forensics (4)
              </Link>
              <Link
                to="/cyber/acquisition-hashing"
                className="rounded-md px-3 py-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-950/40 whitespace-nowrap shrink-0"
              >
                Cyber Forensics (4)
              </Link>
              <Link
                to="/organization/about"
                className="rounded-md px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Organization (3)
              </Link>
            </>
          )}
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10">
          {children}

          {/* Ethics & Educational Guardrail Notice */}
          <aside className="mt-12 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-4 sm:p-5 no-print">
            <div className="flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400 mt-0.5" />
              <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-slate-200">
                  Educational &amp; Authorized Forensic Demonstration Notice:
                </span>{' '}
                All case studies, STR loci, chemical spectra, email headers, and digital triage logs on MASTERMIND are simulated datasets created strictly for analytical education, scientific literacy, and authorized laboratory workflow demonstration. No content provides actionable instructions for real-world harm, unauthorized intrusion, or hazardous synthesis.
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Complete 17-Page Site Directory Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                MASTERMIND
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Digital Biological, Chemical &amp; Cyber Forensics Platform.
                17 dedicated modules modeled on ISO/IEC 17025 and ISO/IEC 27037 principles.
              </p>
            </div>

            {(['hub', 'biology', 'chemistry', 'cyber', 'organization'] as DepartmentId[]).map(
              (deptId) => {
                if (deptId === 'hub') {
                  return null;
                }
                const meta = DEPARTMENTS[deptId];
                const pages = ALL_PAGES.filter((p) => p.department === deptId);
                return (
                  <div key={deptId}>
                    <p className={`text-xs font-semibold ${meta.accentText}`}>{meta.label}</p>
                    <ul className="mt-2.5 space-y-1.5">
                      {pages.map((p) => (
                        <li key={p.path}>
                          <Link
                            to={p.path}
                            className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                          >
                            {p.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/" className="hover:text-slate-900 dark:hover:text-white">
                Investigation Hub
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/departments" className="hover:text-slate-900 dark:hover:text-white">
                Unified Case Simulation
              </Link>
              <span aria-hidden="true">·</span>
              <span>Simulated / Educational Environment</span>
            </div>
            <p>MASTERMIND Forensic Sciences</p>
          </div>
        </div>
      </footer>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
