import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Globe,
  Grid2x2,
  Heart,
  Home,
  Info,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { CATEGORIES_15 } from '../data/categories15';
import { BUSINESS_GUIDES } from '../data/guides';
import { PUBLISHED_TOOLS } from '../data/tools';
import { useFavorites } from '../hooks/useFavorites';
import { Theme } from '../hooks/useTheme';
import { Logo } from './Logo';
import { SearchModal } from './SearchModal';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { count: favoritesCount } = useFavorites();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
      isActive
        ? 'text-[#7E22CE] dark:text-[#C084FC] border-[#9333EA]'
        : 'text-[#172554]/85 dark:text-slate-300 border-transparent hover:text-[#7E22CE] dark:hover:text-white'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-surface border-b border-[#E9D5FF]/80 dark:border-slate-800 shadow-[0_6px_26px_-12px_rgba(126,34,206,0.22)] no-print">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Left: Hamburger Menu Button (all screen sizes for quick drawer access, mirrors reference) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#172554] dark:text-white hover:bg-[#F3E8FF] dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {drawerOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <Link
              to="/"
              aria-label="RajBusinessBox Home"
              className="hidden lg:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9333EA] rounded-lg"
            >
              <Logo variant="full" />
            </Link>
          </div>

          {/* Center: Mobile/Tablet Centered Logo (mirrors reference) + Desktop Quick Links */}
          <div className="flex items-center justify-center flex-1 min-w-0">
            <Link
              to="/"
              aria-label="RajBusinessBox Home"
              className="lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9333EA] rounded-lg"
            >
              <span className="hidden sm:inline-flex">
                <Logo variant="full" />
              </span>
              <span className="inline-flex sm:hidden">
                <Logo variant="compact" />
              </span>
            </Link>

            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/all-tools" className={navLinkClass}>
                Tools
              </NavLink>
              <NavLink to="/categories" className={navLinkClass}>
                Categories
              </NavLink>
              <NavLink to="/guides/" className={navLinkClass}>
                Guides
              </NavLink>
              <NavLink to="/about/" className={navLinkClass}>
                About
              </NavLink>
              <NavLink to="/saved" className={navLinkClass}>
                Saved Tools
              </NavLink>
            </nav>
          </div>

          {/* Right: Search + Heart/Saved + Light/Dark Mode Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search business tools"
              title="Search tools (Ctrl/Cmd + K)"
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-[#172554] dark:text-slate-100 hover:bg-[#F3E8FF] dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/saved"
              aria-label={`Saved tools (${favoritesCount})`}
              title="Saved & Favorite Tools"
              className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-[#172554] dark:text-slate-100 hover:bg-[#FCE7F3] dark:hover:bg-pink-950/50 hover:text-pink-600 transition-colors"
            >
              <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'fill-pink-500 text-pink-500' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#9333EA] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                  {favoritesCount > 9 ? '9+' : favoritesCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#FEF3C7] to-[#FFEDD5] dark:from-[#9333EA]/30 dark:to-[#2563EB]/30 border border-amber-200 dark:border-purple-600/60 text-[#EA580C] dark:text-[#FCD34D] hover:scale-105 transition-transform cursor-pointer"
            >
              {theme === 'dark' ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex no-print" role="dialog" aria-modal="true" aria-label="Site Menu">
          <div
            className="fixed inset-0 bg-[#172554]/30 dark:bg-black/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative w-80 max-w-[85vw] h-full bg-white dark:bg-[#0D0F1E] border-r border-[#E9D5FF] dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
            <div className="h-16 px-4 border-b border-[#E9D5FF]/80 dark:border-slate-800 flex items-center justify-between">
              <Logo variant="compact" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[#172554] dark:text-slate-200 hover:bg-[#F3E8FF] dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Drawer Navigation" className="flex-1 overflow-y-auto p-3 space-y-1">
              {[
                { to: '/', label: 'Home', icon: Home },
                { to: '/all-tools', label: `Tools (${PUBLISHED_TOOLS.length})`, icon: Wrench },
                { to: '/categories', label: `Categories (${CATEGORIES_15.length})`, icon: Grid2x2 },
                { to: '/guides/', label: `Guides (${BUSINESS_GUIDES.length})`, icon: BookOpen },
                { to: '/saved', label: `Saved Tools (${favoritesCount})`, icon: Bookmark },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#172554] dark:text-slate-100 hover:bg-[#F3E8FF] dark:hover:bg-[#161A33] transition-colors"
                  >
                    <Icon className="w-4.5 h-4.5 text-[#9333EA] dark:text-[#C084FC]" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="pt-4 pb-1.5 px-3.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                15 Business Categories
              </div>
              <div className="space-y-0.5">
                {CATEGORIES_15.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/all-tools?category=${cat.slug}`}
                    className="block px-3.5 py-2 rounded-lg text-xs font-medium text-[#172554] dark:text-slate-200 hover:bg-[#F3E8FF]/80 dark:hover:bg-[#161A33] transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              <div className="my-3 border-t border-[#E9D5FF]/70 dark:border-slate-800" />
              <Link
                to="/about/"
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#172554] dark:text-slate-200 hover:bg-[#F3E8FF] dark:hover:bg-[#161A33]"
              >
                <Info className="w-4 h-4 text-[#64748B]" />
                <span>About RajBusinessBox</span>
              </Link>
              <Link
                to="/about-founder/"
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#172554] dark:text-slate-200 hover:bg-[#F3E8FF] dark:hover:bg-[#161A33]"
              >
                <User className="w-4 h-4 text-[#64748B]" />
                <span>About Founder</span>
              </Link>
              <Link
                to="/network"
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#172554] dark:text-slate-200 hover:bg-[#F3E8FF] dark:hover:bg-[#161A33]"
              >
                <Globe className="w-4 h-4 text-[#64748B]" />
                <span>Explore RajToolBox Network</span>
              </Link>
              <Link
                to="/contact/"
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#172554] dark:text-slate-200 hover:bg-[#F3E8FF] dark:hover:bg-[#161A33]"
              >
                <Mail className="w-4 h-4 text-[#64748B]" />
                <span>Contact</span>
              </Link>
            </nav>
          </aside>
        </div>
      )}

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
