import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const DisclaimerPage: React.FC = () => {
  useSEO({
    title: 'Financial & Business Tools Disclaimer – RajBusinessBox',
    description:
      'Important disclaimer explaining that RajBusinessBox calculators and templates provide informational estimates and do not replace professional accounting, tax, or legal advice.',
    path: '/disclaimer',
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
            Disclaimer
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Important Notice</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white">
          Disclaimer
        </h1>
      </header>

      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-6 text-sm sm:text-base leading-relaxed text-[#68758A] dark:text-slate-300">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">Informational &amp; Estimation Purpose Only</h2>
          <p>
            All business calculators, financial models, payroll estimates, loan EMI schedules, and planning tools on
            RajBusinessBox are provided strictly for general informational and estimation purposes. They are designed to
            support day-to-day business planning, not to substitute for professional advice.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">No Accounting, Tax, or Legal Advice</h2>
          <p>
            Nothing on RajBusinessBox constitutes certified accounting, tax, investment, financial, or legal advice.
            Statutory tax slabs, GST/VAT rules, payroll compliance laws, and loan origination terms vary by country and
            jurisdiction. Always consult a qualified Chartered Accountant (CA), Certified Public Accountant (CPA), tax
            practitioner, or attorney before making legally binding or tax-sensitive business decisions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">Illustrative Examples &amp; Templates</h2>
          <p>
            Any pre-filled numbers, homepage visual metrics, or sample entries displayed across the site are illustrative
            examples only and do not guarantee specific revenue, margin, or financial outcomes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">Trademarks &amp; Barcode Standards</h2>
          <p>
            Business name suggestions generated on RajBusinessBox are not screened against trademark registries or
            domain registrars. Retail barcodes intended for third-party supply chains or major marketplaces may require
            official GS1 membership and allocated prefixes.
          </p>
        </section>
      </div>
    </div>
  );
};
