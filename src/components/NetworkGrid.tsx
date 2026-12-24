import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Baby,
  Briefcase,
  Building2,
  CloudSun,
  Code2,
  Cpu,
  Dumbbell,
  ExternalLink,
  FileText,
  Gauge,
  GraduationCap,
  Home,
  Languages,
  Music,
  PawPrint,
  Plane,
  PlaySquare,
  Printer,
  Share2,
  Shirt,
  Sigma,
  Sprout,
  Sun,
  TrendingUp,
  Truck,
  Users,
  Video,
} from 'lucide-react';
import {
  NetworkIconName,
  RAJTOOLBOX_NETWORK_SITES,
  RAJTOOLBOX_PARENT_URL,
} from '../data/networkSites';

const ICON_MAP: Record<NetworkIconName, React.FC<{ className?: string }>> = {
  Code2,
  FileText,
  Users,
  GraduationCap,
  Briefcase,
  Building2,
  Dumbbell,
  Gauge,
  Truck,
  Share2,
  Video,
  Music,
  PlaySquare,
  Sun,
  Plane,
  CloudSun,
  Sprout,
  TrendingUp,
  Cpu,
  Shirt,
  Home,
  PawPrint,
  Printer,
  Languages,
  Sigma,
  Baby,
};

interface NetworkGridProps {
  showHeading?: boolean;
  showViewAllLink?: boolean;
  compact?: boolean;
}

export const NetworkGrid: React.FC<NetworkGridProps> = ({
  showHeading = true,
  showViewAllLink = false,
  compact = false,
}) => {
  return (
    <section id="network" aria-labelledby={showHeading ? 'network-heading' : undefined} className="pt-1">
      {showHeading && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="w-2 h-6 rounded-full bg-gradient-to-b from-[#9333EA] to-[#2563EB] shrink-0"
              />
              <h2
                id="network-heading"
                className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#172554] dark:text-white"
              >
                Explore the RajToolBox Network
              </h2>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#64748B] dark:text-slate-300">
              All {RAJTOOLBOX_NETWORK_SITES.length} specialized tool platforms created under{' '}
              <a
                href={RAJTOOLBOX_PARENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7E22CE] dark:text-[#C084FC] hover:underline"
              >
                RajToolBox Network
              </a>
              .
            </p>
          </div>
          {showViewAllLink && (
            <Link
              to="/network"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#EA580C] dark:text-[#FCD34D] hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>Explore All 26</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${
          compact ? 'gap-2.5 sm:gap-3' : 'gap-3.5 sm:gap-4'
        }`}
      >
        {RAJTOOLBOX_NETWORK_SITES.map((site) => {
          const Icon = ICON_MAP[site.icon];
          const baseClasses = `group relative flex flex-col justify-between ${
            compact ? 'p-3.5' : 'p-4'
          } rounded-2xl bg-white/95 dark:bg-[#161A33] border transition-all duration-200 ${
            site.isCurrent
              ? 'border-[#9333EA] ring-1 ring-[#9333EA]/20 shadow-[0_8px_24px_-14px_rgba(147,51,234,0.35)]'
              : 'border-[#E9D5FF] dark:border-slate-700/80 shadow-[0_6px_20px_-14px_rgba(126,34,206,0.16)]'
          }`;

          const cardInner = (
            <>
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${site.accentBg} ${site.accentText} flex items-center justify-center shrink-0 border border-white/80 dark:border-slate-700/50 shadow-xs ${
                    site.url ? 'group-hover:scale-105 transition-transform' : ''
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`text-sm font-extrabold text-[#172554] dark:text-white truncate ${
                        site.url ? 'group-hover:text-[#7E22CE] dark:group-hover:text-[#C084FC] transition-colors' : ''
                      }`}
                    >
                      {site.name}
                    </h3>
                    {site.url && (
                      <ExternalLink
                        className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#9333EA] dark:group-hover:text-[#C084FC] shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="text-[11px] font-semibold text-[#7E22CE] dark:text-[#C084FC] mt-0.5">
                    {site.isCurrent ? 'Current Platform' : site.category}
                  </p>
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[#64748B] dark:text-slate-300 line-clamp-2">
                {site.description}
              </p>

              <div className="mt-2.5 pt-2 border-t border-[#F3E8FF] dark:border-slate-800/80 flex items-center justify-between gap-2 text-[11px]">
                {site.url ? (
                  <span className="font-numeric text-[#64748B] dark:text-slate-400 truncate">
                    {site.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                  </span>
                ) : (
                  <span className="text-[#94A3B8] dark:text-slate-500 italic">
                    Verified URL pending
                  </span>
                )}
              </div>
            </>
          );

          if (!site.url) {
            return (
              <div
                key={site.id}
                className={`${baseClasses} opacity-90`}
                aria-label={`${site.name} — ${site.description} (Verified URL pending)`}
              >
                {cardInner}
              </div>
            );
          }

          if (site.isCurrent) {
            return (
              <Link
                key={site.id}
                to="/"
                className={`${baseClasses} hover:-translate-y-0.5 hover:border-[#7E22CE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9333EA]`}
              >
                {cardInner}
              </Link>
            );
          }

          return (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${baseClasses} hover:-translate-y-0.5 hover:border-[#9333EA] hover:shadow-[0_14px_28px_-14px_rgba(147,51,234,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9333EA]`}
            >
              {cardInner}
            </a>
          );
        })}
      </div>
    </section>
  );
};
