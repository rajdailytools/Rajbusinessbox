import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const AboutPage: React.FC = () => {
  useSEO({
    title: 'About RajBusinessBox – Founder & Mission | RajToolBox Network',
    description:
      'Learn about RajBusinessBox, founded by Raj Singh Sengar as part of the RajToolBox Network to deliver clear, accurate online business tools.',
    path: '/about',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#68758A] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" />
          <li aria-current="page" className="font-semibold text-[#172033] dark:text-white">
            About
          </li>
        </ol>
      </nav>

      <header className="mb-10">
        <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">About the Platform</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white">
          Built to Help Everyday Businesses Work Smarter
        </h1>
        <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#68758A] dark:text-slate-300">
          RajBusinessBox (<span className="font-numeric text-sm">rajbusinessbox.online</span>) is a focused online
          workspace offering 18 practical business calculators, financial planning tools, and document utilities.
        </p>
      </header>

      <div className="space-y-8">
        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4">
          <h2 className="text-xl font-bold text-[#172033] dark:text-white">Our Purpose</h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#68758A] dark:text-slate-300">
            Running a small shop, freelance practice, agency, or e-commerce store involves frequent daily numbers:
            checking profit margins before running a sale, estimating monthly loan EMIs, preparing an itemized PDF
            invoice, or tracking monthly expenses. RajBusinessBox brings those core utilities together in one fast,
            distraction-free platform that works directly in your browser without mandatory sign-ups.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#68758A] dark:text-slate-300">
            Every calculator displays clear formulas, supports decimal inputs and multiple global currencies, and keeps
            your operational figures private on your own device.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4">
          <h2 className="text-xl font-bold text-[#172033] dark:text-white">Founder &amp; Parent Network</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700">
              <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Founder</div>
              <div className="mt-1 text-base font-bold text-[#172033] dark:text-white">Raj Singh Sengar</div>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700">
              <div className="text-xs font-semibold text-[#68758A] dark:text-slate-400">Parent Brand</div>
              <div className="mt-1 text-base font-bold text-[#172033] dark:text-white">RajToolBox Network</div>
            </div>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#68758A] dark:text-slate-300">
            RajBusinessBox is created by <strong className="font-semibold text-[#172033] dark:text-white">Raj Singh Sengar</strong>{' '}
            as a dedicated business-focused platform within the{' '}
            <strong className="font-semibold text-[#172033] dark:text-white">RajToolBox Network</strong>, made in India for
            entrepreneurs, professionals, and small businesses around the world.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#172033] dark:text-white">Ready to explore the toolkit?</h2>
            <p className="mt-1 text-sm text-[#68758A] dark:text-slate-300">
              Browse all 18 calculators, finance planners, and productivity tools.
            </p>
          </div>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <span>Browse All Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
};
