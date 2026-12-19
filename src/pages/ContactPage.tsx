import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Copy, Info, RotateCcw } from 'lucide-react';
import { ValidationBanner } from '../components/CalculatorPrimitives';
import { useSEO } from '../hooks/useSEO';
import { copyToClipboard } from '../utils/formatters';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tool Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [validatedDraft, setValidatedDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useSEO({
    title: 'Contact RajBusinessBox – Feedback & Inquiries',
    description:
      'Get in touch with RajBusinessBox (RajToolBox Network) for tool suggestions, bug reports, or general platform inquiries.',
    path: '/contact',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please enter a message with at least 10 characters.');
      return;
    }

    setError(null);
    const draft = `To: RajBusinessBox (rajbusinessbox.online)
From: ${trimmedName} <${trimmedEmail}>
Topic: ${topic}

${trimmedMessage}`;
    setValidatedDraft(draft);
  };

  const handleCopyDraft = async () => {
    if (!validatedDraft) return;
    const ok = await copyToClipboard(validatedDraft);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Tool Feedback');
    setMessage('');
    setError(null);
    setValidatedDraft(null);
  };

  const inputClass =
    'w-full h-11 px-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20';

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
            Contact
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D]">Get in Touch</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white">
          Contact RajBusinessBox
        </h1>
        <p className="mt-2.5 text-base text-[#68758A] dark:text-slate-300 max-w-2xl">
          Have a suggestion for improving one of our business tools, or spotted a formula edge case? Use the validated form below to prepare your inquiry.
        </p>
      </header>

      {/* Honest Demo Mode Notice */}
      <div className="mb-6 p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
        <Info className="w-4.5 h-4.5 shrink-0 mt-0.5 text-[#F59E0B]" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold">Client-Side Demo Form:</strong> This static web application does not
          currently connect to an email delivery backend. Submitting the form validates your fields locally and
          prepares a copyable message draft—no message is transmitted over a server.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4"
        >
          <h2 className="text-base font-bold text-[#172033] dark:text-white">Prepare Inquiry (Demo Mode)</h2>

          <div>
            <label htmlFor="c-name" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Your Name
            </label>
            <input
              id="c-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="c-email" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Email Address
            </label>
            <input
              id="c-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="c-topic" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Subject / Category
            </label>
            <select
              id="c-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className={inputClass}
            >
              <option value="Tool Feedback">Tool Feedback</option>
              <option value="Report a Formula or Bug">Report a Formula or Bug</option>
              <option value="Business Partnership">Business Partnership</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="c-msg" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Message
            </label>
            <textarea
              id="c-msg"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your feedback, question, or details..."
              className="w-full p-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
            />
          </div>

          <ValidationBanner message={error} />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="h-11 px-6 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Validate &amp; Prepare Draft
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 h-11 px-4 rounded-xl border border-[#E3EAF4] dark:border-slate-700 text-sm font-semibold text-[#172033] dark:text-slate-200 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>

          {validatedDraft && (
            <div className="mt-4 p-4 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1D4ED8] dark:text-[#FCD34D]">
                  Form Validated (Demo Only — Not Sent)
                </span>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700 text-xs font-semibold text-[#172033] dark:text-white cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied Draft' : 'Copy Draft'}</span>
                </button>
              </div>
              <pre className="text-xs font-numeric text-[#172033] dark:text-slate-300 whitespace-pre-wrap break-words">
                {validatedDraft}
              </pre>
            </div>
          )}
        </form>

        <aside className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-5">
          <h2 className="text-base font-bold text-[#172033] dark:text-white">Platform Information</h2>
          <div className="space-y-3 text-sm text-[#68758A] dark:text-slate-300">
            <div>
              <div className="text-xs font-semibold text-[#172033] dark:text-slate-200">Website</div>
              <div className="font-numeric mt-0.5">https://rajbusinessbox.online</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#172033] dark:text-slate-200">Founder</div>
              <div className="mt-0.5">Raj Singh Sengar</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#172033] dark:text-slate-200">Parent Brand</div>
              <div className="mt-0.5">RajToolBox Network</div>
            </div>
          </div>
          <div className="pt-4 border-t border-[#E3EAF4] dark:border-slate-700 text-xs text-[#68758A] dark:text-slate-400 leading-relaxed">
            For production email submission, connect this contact form to a verified form endpoint or transactional mail API.
          </div>
        </aside>
      </div>
    </div>
  );
};
