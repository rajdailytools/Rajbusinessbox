import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const PrivacyPolicyPage: React.FC = () => {
  useSEO({
    title: 'Privacy Policy – RajBusinessBox',
    description:
      'Honest overview of how RajBusinessBox handles browser-side calculations, local storage, cookies, and third-party font or hosting services.',
    path: '/privacy-policy',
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
            Privacy Policy
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Legal &amp; Data Practices</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs font-numeric text-[#68758A] dark:text-slate-400">
          Effective Date: December 2026 &middot; RajBusinessBox (rajbusinessbox.online)
        </p>
      </header>

      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-6 text-sm sm:text-base leading-relaxed text-[#68758A] dark:text-slate-300">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">1. Client-Side Processing</h2>
          <p>
            RajBusinessBox processes all business calculations, budget models, PDF invoice and quotation generation,
            barcode rendering, and QR code creation directly within your web browser. Financial figures, client details,
            and line items entered into our tools are not transmitted to or stored on a RajBusinessBox backend database.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">2. Local Storage Usage</h2>
          <p>
            We use standard browser <span className="font-numeric text-xs">localStorage</span> strictly for functional
            convenience on your own device:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-[#172033] dark:text-white">Theme Preference:</strong> Remembers your selected Light
              or Dark display mode (<span className="font-numeric text-xs">rajbusinessbox_theme</span>).
            </li>
            <li>
              <strong className="text-[#172033] dark:text-white">Business Expense Tracker:</strong> Saves your logged
              expense entries locally (<span className="font-numeric text-xs">rajbusinessbox_expenses_v1</span>) so your
              ledger stays available across refreshes. You may clear or export this data at any time.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">3. Cookies &amp; Analytics</h2>
          <p>
            RajBusinessBox does not set proprietary advertising tracking cookies inside the application. If the platform
            is deployed behind standard web hosting or analytics providers (such as Vercel Analytics or Google Analytics),
            those services may collect anonymized technical metrics such as page views, browser type, and aggregate
            traffic counts subject to their respective privacy policies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">4. Third-Party Services</h2>
          <p>
            Typography stylesheets (<span className="font-semibold text-[#172033] dark:text-white">Plus Jakarta Sans</span>{' '}
            and <span className="font-semibold text-[#172033] dark:text-white">JetBrains Mono</span>) are loaded from
            Google Fonts. Standard server access logs may also be maintained by the hosting infrastructure provider for
            security and reliability.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#172033] dark:text-white">5. Contact Form &amp; Email Notice</h2>
          <p>
            The Contact page validates your message locally in the browser and prepares a pre-filled email draft
            addressed to <span className="font-semibold text-[#172033] dark:text-white">rajdailytools@gmail.com</span>{' '}
            that you can open in your own email application or copy manually. This website does not transmit form
            entries through a backend server.
          </p>
        </section>
      </div>
    </div>
  );
};
