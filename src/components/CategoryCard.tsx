import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Landmark, Briefcase } from 'lucide-react';
import { CategoryMeta, ToolCategoryId } from '../data/tools';

interface CategoryCardProps {
  category: CategoryMeta;
}

const CATEGORY_ICON: Record<ToolCategoryId, React.ReactNode> = {
  calculators: <Calculator className="w-5 h-5" aria-hidden="true" />,
  finance: <Landmark className="w-5 h-5" aria-hidden="true" />,
  productivity: <Briefcase className="w-5 h-5" aria-hidden="true" />,
};

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/all-tools?category=${category.id}`}
      className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131E33] border border-[#E2E8F0] dark:border-slate-700/80 hover:border-[#D4A017] dark:hover:border-[#D4A017] hover:shadow-md transition-all duration-150"
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="w-11 h-11 rounded-xl bg-[#14213D] dark:bg-[#D4A017] text-white dark:text-[#0B1220] flex items-center justify-center shrink-0">
            {CATEGORY_ICON[category.id]}
          </div>
          <span className="font-numeric text-xs font-semibold text-[#059669] dark:text-emerald-400">
            {category.toolCount} tools
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#14213D] dark:text-white group-hover:text-[#1D3557] dark:group-hover:text-[#EAB308] transition-colors">
          {category.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
          {category.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-slate-700/60 flex items-center gap-1.5 text-sm font-semibold text-[#1D3557] dark:text-[#EAB308]">
        <span>Explore {category.shortLabel}</span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-150" />
      </div>
    </Link>
  );
};
