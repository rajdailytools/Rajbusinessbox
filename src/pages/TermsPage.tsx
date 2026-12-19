import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const TermsPage: React.FC = () => {
  useSEO({
    title: 'Terms and Conditions – RajBusinessBox',
    description:
      'Terms and Conditions governing the use of online calculators, document generators, and utilities provided by RajBusinessBox.',
    path: '/terms-and-conditions',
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
            Terms and Conditions
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Platform Agreement</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-xs font-numeric text-[#68758A] dark:text-slate-400">
          RajBusinessBox &middot; Part of RajToolBox Network &middot; Founder: Raj Singh Sengar
        </p>
      </header>

      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-6 text-sm sm:text-base leading-relaxed text-[#68758A] dark:text-slate-300">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using RajBusinessBox (<span className="font-numeric text-xs">https://rajbusinessbox.online</span>),
            you agree to these Terms and Conditions. If you do not agree with any part of these terms, please discontinue
            using the website.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">2. Permitted Use of Tools</h2>
          <p>
            You may use all free business calculators, financial planners, invoice and quotation generators, barcode and
            QR code makers, and expense tracking utilities for personal, educational, and commercial business workflows.
            Automated scraping, abusive traffic, or attempting to disrupt platform availability is prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">3. Accuracy &amp; User Responsibility</h2>
          <p>
            While RajBusinessBox strives to implement standard financial formulas accurately, you remain solely
            responsible for verifying all inputs, tax regulations, invoice compliance requirements, trademark availability
            for business names, and GS1 barcode registration requirements before commercial use.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">4. No Warranties &amp; Limitation of Liability</h2>
          <p>
            All tools are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of
            any kind. RajBusinessBox, RajToolBox Network, and founder Raj Singh Sengar shall not be liable for financial
            losses, tax penalties, or business decisions made in reliance on calculator estimates or generated templates.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">5. Intellectual Property</h2>
          <p>
            The RajBusinessBox brand identity, original logo artwork, site copy, and layout design belong to
            RajBusinessBox (RajToolBox Network). Documents, spreadsheets, barcodes, and QR codes you generate using your
            own business inputs belong to you.
          </p>
        </section>
      </div>
    </div>
  );
};
