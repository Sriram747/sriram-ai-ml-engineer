import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Cpu } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';

const SECTION_IDS = ['hero', ...NAV_ITEMS.map((item) => item.id)];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeId, scrollProgress } = useActiveSection(SECTION_IDS);
  const location = useLocation();
  const isHome =
    location.pathname === '/' ||
    location.pathname === '/sriram-ai-ml-engineer';

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="lab-glass relative mx-auto max-w-6xl overflow-hidden rounded-2xl shadow-lg shadow-black/40"
      >
        <div
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 transition-[width] duration-150"
          style={{ width: `${isHome ? scrollProgress : 100}%` }}
          aria-hidden="true"
        />

        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white hover:text-cyan-300"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>Sriram S</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeId === item.id;
              return (
                <li key={item.id}>
                  {isHome ? (
                    <a
                      href={item.href}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-cyan-500/15 text-cyan-300'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={`/${item.href}`}
                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
            <li>
              <Link
                to="/research/financial-stress-intelligence"
                className={`ml-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  location.pathname.startsWith('/research')
                    ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-700/80 text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200'
                }`}
              >
                Research
              </Link>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-700/70 p-2 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-800/80 px-4 py-3 md:hidden">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = isHome && activeId === item.id;
                return (
                  <li key={item.id}>
                    {isHome ? (
                      <a
                        href={item.href}
                        onClick={handleNavClick}
                        className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                          isActive
                            ? 'bg-cyan-500/15 text-cyan-300'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        to={`/${item.href}`}
                        onClick={handleNavClick}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
              <li>
                <Link
                  to="/research/financial-stress-intelligence"
                  onClick={handleNavClick}
                  className="mt-1 block rounded-lg border border-slate-700/80 px-3 py-2 text-sm font-medium text-cyan-300 hover:bg-cyan-500/10"
                >
                  Research Page
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
