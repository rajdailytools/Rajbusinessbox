import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Mail } from 'lucide-react';
import { RAJTOOLBOX_NETWORK_SITES, RAJTOOLBOX_PARENT_URL } from '../data/networkSites';
import { PUBLISHED_TOOLS } from '../data/tools';
import { Logo } from './Logo';

const CONTACT_EMAIL = 'rajdailytools@gmail.com';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white/95 dark:bg-[#0D0F1E] border-t border-[#E9D5FF] dark:border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajBusinessBox Home" className="inline-block">
              <Logo variant="full" />
            </Link>
            <p className="text-sm font-bold text-[#9333EA] dark:text-[#C084FC]">
              Build Better. Manage Smarter.
            </p>
            <p className="text-sm leading-relaxed text-[#64748B] dark:text-slate-400 max-w-sm">
              Part of the RajToolBox Network, offering {PUBLISHED_TOOLS.length} free browser-based business tools,
              calculators, document generators, and original educational business guides.
            </p>
            <div className="pt-1 text-xs text-[#64748B] dark:text-slate-400 space-y-1.5">
              <p>
                <span className="font-semibold text-[#172554] dark:text-slate-200">Founder:</span>{' '}
                <Link to="/about-founder/" className="hover:text-[#7E22CE] dark:hover:text-[#C084FC] hover:underline">
                  Raj Singh Sengar
                </Link>
              </p>
              <p>
                <span className="font-semibold text-[#172554] dark:text-slate-200">Parent Network:</span>{' '}
                <a
                  href={RAJTOOLBOX_PARENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#7E22CE] dark:text-[#C084FC] hover:underline"
                >
                  <span>www.rajtoolbox.com</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#172554] dark:text-white mb-4">Platform</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/all-tools" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                  Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/guides/" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                  Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Founder & Our Network */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-sm font-extrabold text-[#172554] dark:text-white mb-3">Founder</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/about/" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/about-founder/" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                    About Founder
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-[#172554] dark:text-white mb-3">Our Network</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={RAJTOOLBOX_PARENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors"
                  >
                    <span>RajToolBox Network</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <Link to="/network" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                    Explore All Websites ({RAJTOOLBOX_NETWORK_SITES.length})
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#172554] dark:text-white mb-4">Contact</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/contact/" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 text-[#7E22CE] dark:text-[#C084FC] hover:underline break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#172554] dark:text-white mb-4">Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/privacy-policy" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-[#64748B] dark:text-slate-400 hover:text-[#7E22CE] dark:hover:text-[#C084FC] transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-[#E9D5FF]/70 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B] dark:text-slate-400">
          <p className="font-semibold text-[#172554] dark:text-slate-200">
            &copy; 2026 RajBusinessBox. Part of RajToolBox Network. All Rights Reserved.
          </p>
          <p className="sm:text-right">
            Parent Network:{' '}
            <a
              href={RAJTOOLBOX_PARENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#7E22CE] dark:text-[#C084FC] hover:underline"
            >
              https://www.rajtoolbox.com/
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
