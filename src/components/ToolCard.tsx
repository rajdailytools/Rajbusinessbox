import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ToolDefinition } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolDefinition;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <Link
      to={tool.url}
      className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 hover:border-[#1D4ED8]/60 dark:hover:border-[#60A5FA]/60 hover:shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-[#1D4ED8] dark:text-[#60A5FA] group-hover:bg-[#1D4ED8] group-hover:text-white group-hover:border-[#1D4ED8] transition-colors duration-150 shrink-0">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-[#68758A] dark:text-slate-400">
            {tool.categoryLabel}
          </span>
        </div>

        <h3 className="text-base font-bold text-[#172033] dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
          {tool.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#E3EAF4]/80 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">
        <span>Open Tool</span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-150" />
      </div>
    </Link>
  );
};
