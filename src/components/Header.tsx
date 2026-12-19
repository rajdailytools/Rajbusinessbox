import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { CATEGORIES, PUBLISHED_TOOLS } from '../data/tools';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { Theme } from '../hooks/useTheme';
import { Logo } from './Logo';
import { SearchModal } from './SearchModal';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { countryConfig } = useCountryPreference();

  useEffect(() => {
    setMobileOpen(false);
    setCatOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCatOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
      isActive
        ? 'text-[#14213D] dark:text-[#EAB308] border-[#D4A017]'
        : 'text-[#14213D]/80 dark:text-slate-300 border-transparent hover:text-[#1D3557] dark:hover:text-white'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-slate-800 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand Zone */}
          <Link
            to="/"
            aria-label="RajBusinessBox Home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3557] rounded-lg shrink-0"
          >
            <span className="hidden sm:inline-flex">
              <Logo variant="full" />
            </span>
            <span className="inline-flex sm:hidden">
              <Logo variant="compact" />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/all-tools" className={navLinkClass}>
              All Tools
            </NavLink>

            {/* Categories Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setCatOpen((v) => !v)}
                aria-expanded={catOpen}
                className="inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-[#14213D]/80 dark:text-slate-300 hover:text-[#1D3557] dark:hover:text-white transition-colors cursor-pointer"
              >
                Categories
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {catOpen && (
                <div className="absolute left-0 top-full mt-2 w-72 rounded-xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700 shadow-xl p-2 z-50">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/all-tools?category=${cat.id}`}
                      className="block rounded-lg px-3.5 py-2.5 hover:bg-[#F4F7FB] dark:hover:bg-[#0B1220]/70 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#14213D] dark:text-white">
                          {cat.name}
                        </span>
                        <span className="font-numeric text-xs text-[#059669] dark:text-emerald-400">
                          {cat.toolCount} tools
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5 line-clamp-2">
                        {cat.description}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/all-tools?category=calculators"
              className="text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-[#14213D]/80 dark:text-slate-300 hover:text-[#1D3557] dark:hover:text-white transition-colors"
            >
              Business Calculators
            </Link>
            <Link
              to="/all-tools?category=productivity"
              className="text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-[#14213D]/80 dark:text-slate-300 hover:text-[#1D3557] dark:hover:text-white transition-colors"
            >
              Productivity
            </Link>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Compact Desktop Nav (lg to xl) */}
          <nav aria-label="Primary Navigation Compact" className="hidden lg:flex xl:hidden items-center gap-5">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/all-tools" className={navLinkClass}>
              All Tools
            </NavLink>
            <Link
              to="/all-tools?category=calculators"
              className="text-sm font-medium whitespace-nowrap shrink-0 py-1 text-[#14213D]/80 dark:text-slate-300 hover:text-[#1D3557] dark:hover:text-white"
            >
              Calculators
            </Link>
            <Link
              to="/all-tools?category=productivity"
              className="text-sm font-medium whitespace-nowrap shrink-0 py-1 text-[#14213D]/80 dark:text-slate-300 hover:text-[#1D3557] dark:hover:text-white"
            >
              Productivity
            </Link>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Utility Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {countryConfig && (
              <Link
                to={countryConfig.url}
                title={`Active Country: ${countryConfig.name}`}
                className="hidden sm:inline-flex items-center gap-1.5 h-10 px-2.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F4F7FB] dark:bg-[#131E33] text-xs font-semibold text-[#14213D] dark:text-[#EAB308] hover:border-[#D4A017] transition-colors shrink-0"
              >
                <span aria-hidden="true">{countryConfig.flag}</span>
                <span className="font-numeric">{countryConfig.currencyCode}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search business tools"
              className="inline-flex items-center gap-2 h-10 px-3 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F4F7FB] dark:bg-[#131E33] text-sm text-[#64748B] dark:text-slate-300 hover:border-[#D4A017] hover:text-[#14213D] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline text-xs font-medium">Search</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#131E33] text-[#14213D] dark:text-[#EAB308] hover:bg-[#F4F7FB] dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#131E33] text-[#14213D] dark:text-white hover:bg-[#F4F7FB] dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0B1220] px-4 py-4 shadow-lg max-h-[80vh] overflow-y-auto">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              <Link
                to="/"
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#14213D] dark:text-slate-100 hover:bg-[#F4F7FB] dark:hover:bg-[#131E33]"
              >
                Home
              </Link>
              <Link
                to="/all-tools"
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#14213D] dark:text-slate-100 hover:bg-[#F4F7FB] dark:hover:bg-[#131E33]"
              >
                All Tools ({PUBLISHED_TOOLS.length})
              </Link>
              <div className="pt-2 pb-1 px-3 text-xs font-semibold text-[#64748B] dark:text-slate-400">
                Categories
              </div>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/all-tools?category=${cat.id}`}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-[#14213D] dark:text-slate-200 hover:bg-[#F4F7FB] dark:hover:bg-[#131E33] flex items-center justify-between"
                >
                  <span>{cat.name}</span>
                  <span className="font-numeric text-xs text-[#059669] dark:text-emerald-400">
                    {cat.toolCount}
                  </span>
                </Link>
              ))}
              <div className="pt-3 pb-1 px-3 text-xs font-semibold text-[#64748B] dark:text-slate-400">
                Countries ({COUNTRIES.length})
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-2 pb-2">
                {COUNTRIES.map((c) => (
                  <Link
                    key={c.code}
                    to={c.url}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-[#14213D] dark:text-slate-200 bg-[#F4F7FB] dark:bg-[#131E33]"
                  >
                    <span aria-hidden="true">{c.flag}</span>
                    <span className="truncate">{c.shortName}</span>
                  </Link>
                ))}
              </div>
              <div className="my-2 border-t border-[#E2E8F0] dark:border-slate-800" />
              <Link
                to="/about"
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#14213D] dark:text-slate-100 hover:bg-[#F4F7FB] dark:hover:bg-[#131E33]"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#14213D] dark:text-slate-100 hover:bg-[#F4F7FB] dark:hover:bg-[#131E33]"
              >
                Contact
              </Link>
            </nav>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
