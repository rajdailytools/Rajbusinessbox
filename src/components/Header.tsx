import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { CATEGORIES } from '../data/tools';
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
        ? 'text-[#1D4ED8] dark:text-[#60A5FA] border-[#1D4ED8] dark:border-[#FCD34D]'
        : 'text-[#172033]/80 dark:text-slate-300 border-transparent hover:text-[#1D4ED8] dark:hover:text-white'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#101827]/95 backdrop-blur-md border-b border-[#E3EAF4] dark:border-slate-800 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand Zone */}
          <Link
            to="/"
            aria-label="RajBusinessBox Home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-lg shrink-0"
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
                className="inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-[#172033]/80 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-white transition-colors"
              >
                Categories
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {catOpen && (
                <div className="absolute left-0 top-full mt-2 w-72 rounded-xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700 shadow-xl p-2 z-50">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/all-tools?category=${cat.id}`}
                      className="block rounded-lg px-3.5 py-2.5 hover:bg-[#F5F8FF] dark:hover:bg-[#101827]/70 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#172033] dark:text-white">
                          {cat.name}
                        </span>
                        <span className="font-numeric text-xs text-[#68758A] dark:text-slate-400">
                          {cat.toolCount} tools
                        </span>
                      </div>
                      <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5 line-clamp-2">
                        {cat.description}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/all-tools?category=calculators"
              className="text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-[#172033]/80 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-white transition-colors"
            >
              Business Calculators
            </Link>
            <Link
              to="/all-tools?category=productivity"
              className="text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-[#172033]/80 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-white transition-colors"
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
              className="text-sm font-medium whitespace-nowrap shrink-0 py-1 text-[#172033]/80 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-white"
            >
              Calculators
            </Link>
            <Link
              to="/all-tools?category=productivity"
              className="text-sm font-medium whitespace-nowrap shrink-0 py-1 text-[#172033]/80 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-white"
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

          {/* Utility Actions: Search + Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search business tools"
              className="inline-flex items-center gap-2 h-10 px-3 rounded-lg border border-[#E3EAF4] dark:border-slate-700 bg-[#F5F8FF] dark:bg-[#1B2940] text-sm text-[#68758A] dark:text-slate-300 hover:border-[#1D4ED8]/50 hover:text-[#172033] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline text-xs font-medium">Search</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E3EAF4] dark:border-slate-700 bg-white dark:bg-[#1B2940] text-[#172033] dark:text-[#FCD34D] hover:bg-[#F5F8FF] dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E3EAF4] dark:border-slate-700 bg-white dark:bg-[#1B2940] text-[#172033] dark:text-white hover:bg-[#F5F8FF] dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E3EAF4] dark:border-slate-800 bg-white dark:bg-[#101827] px-4 py-4 shadow-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              <Link
                to="/"
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#172033] dark:text-slate-100 hover:bg-[#F5F8FF] dark:hover:bg-[#1B2940]"
              >
                Home
              </Link>
              <Link
                to="/all-tools"
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#172033] dark:text-slate-100 hover:bg-[#F5F8FF] dark:hover:bg-[#1B2940]"
              >
                All Tools (18)
              </Link>
              <div className="pt-2 pb-1 px-3 text-xs font-semibold text-[#68758A] dark:text-slate-400">
                Categories
              </div>
              <Link
                to="/all-tools?category=calculators"
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#172033] dark:text-slate-200 hover:bg-[#F5F8FF] dark:hover:bg-[#1B2940]"
              >
                Business Calculators
              </Link>
              <Link
                to="/all-tools?category=finance"
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#172033] dark:text-slate-200 hover:bg-[#F5F8FF] dark:hover:bg-[#1B2940]"
              >
                Business Finance Tools
              </Link>
              <Link
                to="/all-tools?category=productivity"
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#172033] dark:text-slate-200 hover:bg-[#F5F8FF] dark:hover:bg-[#1B2940]"
              >
                Business Productivity Tools
              </Link>
              <div className="my-2 border-t border-[#E3EAF4] dark:border-slate-800" />
              <Link
                to="/about"
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#172033] dark:text-slate-100 hover:bg-[#F5F8FF] dark:hover:bg-[#1B2940]"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#172033] dark:text-slate-100 hover:bg-[#F5F8FF] dark:hover:bg-[#1B2940]"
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
