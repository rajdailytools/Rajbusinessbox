import React from 'react';
import { Link } from 'react-router-dom';
import { COUNTRIES } from '../data/countries';
import { PUBLISHED_TOOLS, getToolsByCategory } from '../data/tools';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const calculators = getToolsByCategory('calculators');
  const finance = getToolsByCategory('finance');
  const productivity = getToolsByCategory('productivity');

  return (
    <footer className="bg-white dark:bg-[#0D1628] border-t border-[#E2E8F0] dark:border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajBusinessBox Home" className="inline-block">
              <Logo variant="full" />
            </Link>
            <p className="text-sm font-semibold text-[#B4830E] dark:text-[#EAB308]">
              Build Better. Manage Smarter.
            </p>
            <p className="text-sm leading-relaxed text-[#64748B] dark:text-slate-400 max-w-sm">
              A focused international tools-only platform with {PUBLISHED_TOOLS.length} free business calculators,
              financial models, startup planners, and document generators across 10 countries.
            </p>
            <div className="pt-2 text-xs text-[#64748B] dark:text-slate-400 space-y-1">
              <p>
                <span className="font-semibold text-[#14213D] dark:text-slate-200">Founder:</span> Raj Singh Sengar
              </p>
              <p>
                <span className="font-semibold text-[#14213D] dark:text-slate-200">Parent Brand:</span> RajToolBox Network
              </p>
            </div>
          </div>

          {/* Business Calculators */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#14213D] dark:text-white mb-4">Business Calculators</h3>
            <ul className="space-y-2 text-sm">
              {calculators.slice(0, 7).map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.url}
                    className="text-[#64748B] dark:text-slate-400 hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Finance & Productivity */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#14213D] dark:text-white mb-4">Finance &amp; Productivity</h3>
            <ul className="space-y-2 text-sm">
              {finance.slice(0, 4).map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.url}
                    className="text-[#64748B] dark:text-slate-400 hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              {productivity.slice(0, 3).map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={tool.url}
                    className="text-[#64748B] dark:text-slate-400 hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/all-tools"
                  className="font-semibold text-[#1D3557] dark:text-[#EAB308] hover:underline"
                >
                  View all {PUBLISHED_TOOLS.length} tools &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#14213D] dark:text-white mb-4">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/all-tools" className="text-[#64748B] dark:text-slate-400 hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors">
                  All Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#64748B] dark:text-slate-400 hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#64748B] dark:text-slate-400 hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-[#64748B] dark:text-slate-400 hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-[#64748B] dark:text-slate-400 hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-[#64748B] dark:text-slate-400 hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Countries Bar */}
        <div className="mt-10 pt-6 border-t border-[#E2E8F0] dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#64748B] dark:text-slate-400">
            <span className="font-semibold text-[#14213D] dark:text-slate-200">Countries:</span>
            {COUNTRIES.map((country) => (
              <Link
                key={country.code}
                to={country.url}
                className="hover:text-[#1D3557] dark:hover:text-[#EAB308] transition-colors whitespace-nowrap"
              >
                {country.flag} {country.shortName}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-6 border-t border-[#E2E8F0] dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B] dark:text-slate-400">
          <div className="space-y-1">
            <p className="font-medium text-[#14213D] dark:text-slate-200">
              &copy; RajBusinessBox. All Rights Reserved.
            </p>
            <p>Made with ❤️ in India by Raj Singh Sengar.</p>
          </div>
          <div className="sm:text-right space-y-1">
            <p className="font-medium text-[#14213D] dark:text-slate-200">Part of RajToolBox Network.</p>
            <p>rajbusinessbox.online &middot; Tools-Only Platform</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
