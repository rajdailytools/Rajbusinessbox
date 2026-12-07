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
      className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 hover:border-[#1D4ED8]/60 dark:hover:border-[#60A5FA]/60 hover:shadow-md transition-all duration-150"
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="w-11 h-11 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
            {CATEGORY_ICON[category.id]}
          </div>
          <span className="font-numeric text-xs font-semibold text-[#68758A] dark:text-slate-300">
            {category.toolCount} tools
          </span>
        </div>
        <h3 className="text-lg font-bold text-[#172033] dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
          {category.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#68758A] dark:text-slate-300">
          {category.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E3EAF4] dark:border-slate-700/60 flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">
        <span>Explore {category.shortLabel}</span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-150" />
      </div>
    </Link>
  );
};
