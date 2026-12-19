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
      className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 hover:border-[#D4A017]/80 dark:hover:border-[#D4A017]/80 hover:shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3557]"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-slate-700 text-[#14213D] dark:text-[#EAB308] group-hover:bg-[#14213D] dark:group-hover:bg-[#D4A017] group-hover:text-white dark:group-hover:text-[#0B1220] group-hover:border-[#14213D] transition-colors duration-150 shrink-0">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </div>
          <div className="text-right">
            <span className="block text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
              {tool.detailedCategory}
            </span>
            <span className="block text-[10px] font-medium text-[#059669] dark:text-emerald-400 mt-0.5">
              {tool.toolType}{tool.isNew ? ' · New' : ''}
            </span>
          </div>
        </div>

        <h3 className="text-base font-bold text-[#14213D] dark:text-white group-hover:text-[#1D3557] dark:group-hover:text-[#EAB308] transition-colors">
          {tool.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#E2E8F0]/80 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-[#1D3557] dark:text-[#EAB308]">
        <span>Open Tool</span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-150" />
      </div>
    </Link>
  );
};
