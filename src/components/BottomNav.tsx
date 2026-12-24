import React from 'react';
import { NavLink } from 'react-router-dom';
import { Bookmark, BookOpen, Grid2x2, Home, Wrench } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/all-tools', label: 'Tools', icon: Wrench, end: false },
  { to: '/categories', label: 'Categories', icon: Grid2x2, end: false },
  { to: '/guides/', label: 'Guides', icon: BookOpen, end: false },
  { to: '/saved', label: 'Saved', icon: Bookmark, end: false },
];

export const BottomNav: React.FC = () => {
  const { count } = useFavorites();

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 glass-surface border-t border-[#E9D5FF] dark:border-slate-800 shadow-[0_-8px_28px_-12px_rgba(126,34,206,0.25)] px-2 py-2 no-print"
    >
      <div className="max-w-lg mx-auto grid grid-cols-5 gap-1 items-center">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center py-2 px-1 rounded-2xl transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-br from-[#9333EA] to-[#7E22CE] text-white shadow-md shadow-purple-500/30'
                    : 'text-[#172554]/80 dark:text-slate-300 hover:bg-[#F3E8FF]/70 dark:hover:bg-[#161A33]'
                }`
              }
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.to === '/saved' && count > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-0.5 rounded-full bg-[#F97316] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </div>
              <span className="mt-1 text-[10px] font-bold leading-none tracking-tight">
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
