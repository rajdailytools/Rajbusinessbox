import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  Info,
  Mail,
  RotateCcw,
  Send,
} from 'lucide-react';
import { ValidationBanner } from '../components/CalculatorPrimitives';
import { RAJTOOLBOX_PARENT_URL } from '../data/networkSites';
import { SITE_DOMAIN, useSEO } from '../hooks/useSEO';
import { copyToClipboard } from '../utils/formatters';

const CONTACT_EMAIL = 'rajdailytools@gmail.com';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState<{ text: string; mailtoHref: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact RajBusinessBox',
        url: `${SITE_DOMAIN}/contact/`,
        description:
          'Contact RajBusinessBox and Founder Raj Singh Sengar via rajdailytools@gmail.com for feedback, suggestions, or inquiries.',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_DOMAIN}/contact/` },
        ],
      },
    ],
    []
  );

  useSEO({
    title: 'Contact RajBusinessBox – Feedback & Inquiries | RajToolBox Network',
    description:
      'Get in touch with RajBusinessBox and Founder Raj Singh Sengar at rajdailytools@gmail.com for tool feedback, suggestions, or platform inquiries.',
    path: '/contact/',
    structuredData,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedSubject.length < 3) {
      setError('Please enter a subject (at least 3 characters).');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please enter a message with at least 10 characters.');
      return;
    }

    setError(null);

    const bodyText = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `[RajBusinessBox] ${trimmedSubject}`
    )}&body=${encodeURIComponent(bodyText)}`;

    const text = `To: ${CONTACT_EMAIL}\nFrom: ${trimmedName} <${trimmedEmail}>\nSubject: ${trimmedSubject}\n\n${trimmedMessage}`;
    setDraft({ text, mailtoHref });
  };

  const handleCopyDraft = async () => {
    if (!draft) return;
    const ok = await copyToClipboard(draft.text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setError(null);
    setDraft(null);
  };

  const inputClass =
    'w-full h-11 px-3.5 rounded-xl bg-[#FAF8FF] dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-sm text-[#172554] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#9333EA] focus:ring-2 focus:ring-[#9333EA]/20';

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#7E22CE] dark:hover:text-[#C084FC]">
              Home
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <li aria-current="page" className="font-semibold text-[#172554] dark:text-white">
            Contact
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#9333EA] dark:text-[#C084FC]">
          Get in Touch
        </p>
        <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-white">
          Contact RajBusinessBox
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#475569] dark:text-slate-300 max-w-2xl">
          Have feedback on a business calculator, a guide correction, or a platform inquiry? Reach Founder Raj Singh
          Sengar directly via{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-bold text-[#7E22CE] dark:text-[#C084FC] hover:underline"
          >
            {CONTACT_EMAIL}
          </a>{' '}
          or prepare your email below.
        </p>
      </header>

      {/* Honest Delivery Notice — never fakes server transmission */}
      <div className="mb-6 p-4 rounded-2xl bg-amber-50/85 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
        <Info className="w-4.5 h-4.5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-bold">Direct Email Sending:</strong> This static website does not currently run a
          server-side email relay. Submitting the form validates your fields and generates a pre-filled{' '}
          <span className="font-semibold">Open in Email App</span> link (plus a copyable draft) addressed to{' '}
          <span className="font-numeric font-semibold">{CONTACT_EMAIL}</span>—no message is marked &ldquo;sent&rdquo;
          automatically.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 p-6 sm:p-7 rounded-3xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-4"
        >
          <h2 className="text-lg font-extrabold text-[#172554] dark:text-white">Prepare Your Message</h2>

          <div>
            <label htmlFor="c-name" className="block text-xs font-bold text-[#172554] dark:text-slate-200 mb-1.5">
              Full Name
            </label>
            <input
              id="c-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              autoComplete="name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="c-email" className="block text-xs font-bold text-[#172554] dark:text-slate-200 mb-1.5">
              Email Address
            </label>
            <input
              id="c-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="c-subject" className="block text-xs font-bold text-[#172554] dark:text-slate-200 mb-1.5">
              Subject
            </label>
            <input
              id="c-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Tool feedback, formula question, or general inquiry"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="c-msg" className="block text-xs font-bold text-[#172554] dark:text-slate-200 mb-1.5">
              Message
            </label>
            <textarea
              id="c-msg"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question, suggestion, or feedback..."
              className="w-full p-3.5 rounded-xl bg-[#FAF8FF] dark:bg-[#0D0F1E] border border-[#E9D5FF] dark:border-slate-700 text-sm text-[#172554] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#9333EA] focus:ring-2 focus:ring-[#9333EA]/20"
            />
          </div>

          <ValidationBanner message={error} />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-gradient-to-r from-[#9333EA] to-[#7E22CE] hover:opacity-95 text-white text-sm font-bold shadow-md shadow-purple-500/25 transition-opacity cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Submit &amp; Prepare Email</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full border border-[#E9D5FF] dark:border-slate-700 text-sm font-semibold text-[#172554] dark:text-slate-200 hover:bg-[#FAF8FF] dark:hover:bg-[#0D0F1E] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          {draft && (
            <div
              role="status"
              aria-live="polite"
              className="mt-4 p-4 sm:p-5 rounded-2xl bg-[#FAF8FF] dark:bg-[#0D0F1E] border border-[#9333EA]/40 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#7E22CE] dark:text-[#C084FC]">
                  Draft Validated — Not Yet Sent
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={draft.mailtoHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white text-xs font-bold shadow-xs"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700 text-xs font-semibold text-[#172554] dark:text-white cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Draft'}</span>
                  </button>
                </div>
              </div>
              <pre className="text-xs font-numeric text-[#172554] dark:text-slate-300 whitespace-pre-wrap break-words leading-relaxed">
                {draft.text}
              </pre>
            </div>
          )}
        </form>

        <aside className="lg:col-span-5 p-6 sm:p-7 rounded-3xl bg-white/95 dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5">
          <h2 className="text-lg font-extrabold text-[#172554] dark:text-white">Contact Information</h2>

          <div className="space-y-4 text-sm text-[#475569] dark:text-slate-300">
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-[#64748B] dark:text-slate-400">
                Founder
              </div>
              <div className="mt-1 font-bold text-[#172554] dark:text-white">
                <Link to="/about-founder/" className="hover:text-[#7E22CE] dark:hover:text-[#C084FC] hover:underline">
                  Raj Singh Sengar
                </Link>
              </div>
              <div className="text-xs text-[#64748B] dark:text-slate-400">B.Sc. Physics &middot; Founder of RajToolBox Network</div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-[#64748B] dark:text-slate-400">
                Email Address
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-1 inline-flex items-center gap-2 font-bold text-[#7E22CE] dark:text-[#C084FC] hover:underline break-all"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-[#64748B] dark:text-slate-400">
                Website
              </div>
              <div className="mt-1 font-numeric text-xs sm:text-sm text-[#172554] dark:text-white">
                https://www.rajbusinessbox.online/
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-[#64748B] dark:text-slate-400">
                Parent Network
              </div>
              <a
                href={RAJTOOLBOX_PARENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#7E22CE] dark:text-[#C084FC] hover:underline"
              >
                <span>RajToolBox Network (rajtoolbox.com)</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F3E8FF] dark:border-slate-800 text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
            For direct communication, click the email link above to open your default email client addressed to{' '}
            <span className="font-numeric font-semibold text-[#172554] dark:text-slate-200">{CONTACT_EMAIL}</span>.
          </div>
        </aside>
      </div>
    </div>
  );
};
