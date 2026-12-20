import React, { useMemo, useState } from 'react';
import { Printer, Save, RotateCcw } from 'lucide-react';
import {
  CopyResultButton,
  CurrencySelector,
  DownloadResultButton,
  NumberField,
} from '../components/CalculatorPrimitives';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { formatCurrency, parseNumericInput } from '../utils/formatters';

const DRAFT_KEY = 'rajbusinessbox_business_plan_draft_v1';

interface PlanDraft {
  businessName: string;
  tagline: string;
  businessModel: string;
  targetMarket: string;
  problemStatement: string;
  solutionSummary: string;
  revenueModel: string;
  marketingStrategy: string;
  competitiveEdge: string;
  milestones90Day: string;
  fundingTarget: string;
  year1RevenueGoal: string;
}

const DEFAULT_DRAFT: PlanDraft = {
  businessName: '',
  tagline: '',
  businessModel: 'Service Business',
  targetMarket: '',
  problemStatement: '',
  solutionSummary: '',
  revenueModel: '',
  marketingStrategy: '',
  competitiveEdge: '',
  milestones90Day: '',
  fundingTarget: '25000',
  year1RevenueGoal: '120000',
};

export const BusinessPlanBuilder: React.FC = () => {
  const { preferredCurrency } = useCountryPreference();
  const [currency, setCurrency] = useState(preferredCurrency || 'USD');
  const [savedNotice, setSavedNotice] = useState(false);

  const [draft, setDraft] = useState<PlanDraft>(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) return { ...DEFAULT_DRAFT, ...JSON.parse(raw) };
    } catch {
      // ignore storage restrictions
    }
    return DEFAULT_DRAFT;
  });

  const update = (field: keyof PlanDraft, value: string) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    setDraft(DEFAULT_DRAFT);
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
  };

  const fundingVal = parseNumericInput(draft.fundingTarget);
  const revenueVal = parseNumericInput(draft.year1RevenueGoal);

  const completedSections = useMemo(() => {
    const keys: (keyof PlanDraft)[] = [
      'businessName',
      'targetMarket',
      'problemStatement',
      'solutionSummary',
      'revenueModel',
      'marketingStrategy',
      'milestones90Day',
    ];
    return keys.filter((k) => draft[k].trim().length > 0).length;
  }, [draft]);

  const plainTextPlan = useMemo(() => {
    const title = draft.businessName.trim() || 'Untitled Business Plan';
    const lines = [
      `BUSINESS PLAN: ${title.toUpperCase()}`,
      draft.tagline.trim() ? `Tagline: ${draft.tagline.trim()}` : '',
      `Business Model: ${draft.businessModel}`,
      '------------------------------------------------------------',
      `1. PROBLEM STATEMENT\n${draft.problemStatement.trim() || '[Not entered yet]'}`,
      `2. SOLUTION & OFFERING\n${draft.solutionSummary.trim() || '[Not entered yet]'}`,
      `3. TARGET MARKET & CUSTOMERS\n${draft.targetMarket.trim() || '[Not entered yet]'}`,
      `4. REVENUE & PRICING MODEL\n${draft.revenueModel.trim() || '[Not entered yet]'}`,
      `5. MARKETING & ACQUISITION STRATEGY\n${draft.marketingStrategy.trim() || '[Not entered yet]'}`,
      `6. COMPETITIVE ADVANTAGE\n${draft.competitiveEdge.trim() || '[Not entered yet]'}`,
      `7. FINANCIAL TARGETS (USER-ENTERED ESTIMATES)`,
      `   Startup Funding Target: ${Number.isFinite(fundingVal) ? formatCurrency(fundingVal, currency) : '—'}`,
      `   Year 1 Revenue Goal:    ${Number.isFinite(revenueVal) ? formatCurrency(revenueVal, currency) : '—'}`,
      `8. 90-DAY EXECUTION MILESTONES\n${draft.milestones90Day.trim() || '[Not entered yet]'}`,
      '------------------------------------------------------------',
      'Prepared locally with RajBusinessBox Business Plan Builder (https://rajbusinessbox.online)',
    ];
    return lines.filter(Boolean).join('\n\n');
  }, [draft, currency, fundingVal, revenueVal]);

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] dark:bg-[#0B0E1D] border border-[#E9D5FF] dark:border-slate-700 text-sm text-[#172554] dark:text-white placeholder:text-[#64748B]/70 focus:outline-none focus:border-[#9333EA] focus:ring-2 focus:ring-[#9333EA]/15 transition-colors';

  const labelClass = 'block text-xs font-semibold text-[#172554] dark:text-slate-200 mb-1.5';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Form Inputs */}
      <div className="lg:col-span-6 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-5 no-print">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E9D5FF]/70 dark:border-slate-700">
          <div>
            <h2 className="text-base font-bold text-[#172554] dark:text-white">Plan Inputs</h2>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              {completedSections} of 7 core sections filled &middot; Stored only on your device
            </p>
          </div>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#9333EA] hover:bg-[#7E22CE] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{savedNotice ? 'Saved!' : 'Save Draft'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="bp-name" className={labelClass}>Business Name</label>
            <input
              id="bp-name"
              type="text"
              value={draft.businessName}
              onChange={(e) => update('businessName', e.target.value)}
              placeholder="e.g. BrightLeaf Studio"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="bp-model" className={labelClass}>Business Model</label>
            <select
              id="bp-model"
              value={draft.businessModel}
              onChange={(e) => update('businessModel', e.target.value)}
              className={inputClass}
            >
              <option>Service Business</option>
              <option>E-commerce Store</option>
              <option>SaaS / Digital Product</option>
              <option>Retail Shop</option>
              <option>Agency / Consultancy</option>
              <option>Freelance Practice</option>
              <option>B2B Wholesale / Manufacturing</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="bp-tagline" className={labelClass}>One-Line Value Proposition / Tagline</label>
          <input
            id="bp-tagline"
            type="text"
            value={draft.tagline}
            onChange={(e) => update('tagline', e.target.value)}
            placeholder="e.g. Eco-friendly packaging solutions for independent cafés"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1">
            <CurrencySelector value={currency} onChange={setCurrency} id="bp-currency" />
          </div>
          <NumberField
            id="bp-funding"
            label="Funding Target"
            value={draft.fundingTarget}
            onChange={(v) => update('fundingTarget', v)}
            placeholder="25000"
          />
          <NumberField
            id="bp-rev"
            label="Year 1 Revenue Goal"
            value={draft.year1RevenueGoal}
            onChange={(v) => update('year1RevenueGoal', v)}
            placeholder="120000"
          />
        </div>

        <div>
          <label htmlFor="bp-problem" className={labelClass}>Problem Statement</label>
          <textarea
            id="bp-problem"
            rows={2}
            value={draft.problemStatement}
            onChange={(e) => update('problemStatement', e.target.value)}
            placeholder="What clear problem or gap do your target customers face?"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="bp-solution" className={labelClass}>Solution &amp; Core Offering</label>
          <textarea
            id="bp-solution"
            rows={2}
            value={draft.solutionSummary}
            onChange={(e) => update('solutionSummary', e.target.value)}
            placeholder="Describe the products or services you deliver."
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="bp-market" className={labelClass}>Target Market &amp; Ideal Customers</label>
          <textarea
            id="bp-market"
            rows={2}
            value={draft.targetMarket}
            onChange={(e) => update('targetMarket', e.target.value)}
            placeholder="Who buys from you, where are they located, and what drives demand?"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="bp-revenue" className={labelClass}>Revenue &amp; Pricing Model</label>
          <textarea
            id="bp-revenue"
            rows={2}
            value={draft.revenueModel}
            onChange={(e) => update('revenueModel', e.target.value)}
            placeholder="How do you charge (subscriptions, retail unit price, retainers, project quotes)?"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="bp-marketing" className={labelClass}>Marketing &amp; Sales Strategy</label>
          <textarea
            id="bp-marketing"
            rows={2}
            value={draft.marketingStrategy}
            onChange={(e) => update('marketingStrategy', e.target.value)}
            placeholder="Which acquisition channels (SEO, referrals, paid search, local retail, partnerships)?"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="bp-edge" className={labelClass}>Competitive Advantage</label>
          <textarea
            id="bp-edge"
            rows={2}
            value={draft.competitiveEdge}
            onChange={(e) => update('competitiveEdge', e.target.value)}
            placeholder="Why will customers choose you over alternatives?"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="bp-milestones" className={labelClass}>90-Day Launch Milestones</label>
          <textarea
            id="bp-milestones"
            rows={3}
            value={draft.milestones90Day}
            onChange={(e) => update('milestones90Day', e.target.value)}
            placeholder="Month 1: Validate offer & launch MVP&#10;Month 2: Acquire first 15 paying clients&#10;Month 3: Streamline fulfillment & track unit margins"
            className={inputClass}
          />
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[#E9D5FF] dark:border-slate-700 text-xs font-semibold text-[#172554] dark:text-slate-200 hover:bg-[#F3E8FF] dark:hover:bg-slate-800 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Clear Plan Draft</span>
        </button>
      </div>

      {/* Right Live Document Preview */}
      <div className="lg:col-span-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 no-print">
          <h2 className="text-base font-bold text-[#172554] dark:text-white">Live Executive Plan Preview</h2>
          <div className="flex flex-wrap items-center gap-2">
            <CopyResultButton text={plainTextPlan} label="Copy Plan" />
            <DownloadResultButton
              filename={`${(draft.businessName || 'business-plan').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`}
              content={plainTextPlan}
              label="Download TXT"
            />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#172554] dark:bg-[#9333EA] text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        <article className="print-only-area p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700/80 shadow-sm space-y-6">
          <header className="pb-4 border-b-2 border-[#9333EA]/30">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#9333EA] dark:text-purple-300">
              One-Page Business Plan &middot; {draft.businessModel}
            </p>
            <h3 className="mt-1 text-2xl font-extrabold text-[#172554] dark:text-white">
              {draft.businessName.trim() || 'Your Business Name'}
            </h3>
            {draft.tagline.trim() && (
              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">{draft.tagline.trim()}</p>
            )}
          </header>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-[#F3E8FF]/60 dark:bg-[#0B0E1D] border border-[#E9D5FF] dark:border-slate-700">
              <div className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                Funding Target (Estimate)
              </div>
              <div className="mt-1 font-numeric text-lg font-bold text-[#172554] dark:text-white">
                {Number.isFinite(fundingVal) ? formatCurrency(fundingVal, currency) : '—'}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#E0F2FE]/60 dark:bg-[#0B0E1D] border border-sky-200/80 dark:border-slate-700">
              <div className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                Year 1 Revenue Goal
              </div>
              <div className="mt-1 font-numeric text-lg font-bold text-[#2563EB] dark:text-sky-400">
                {Number.isFinite(revenueVal) ? formatCurrency(revenueVal, currency) : '—'}
              </div>
            </div>
          </div>

          {[
            ['Problem Statement', draft.problemStatement],
            ['Solution & Offering', draft.solutionSummary],
            ['Target Market', draft.targetMarket],
            ['Revenue & Pricing Model', draft.revenueModel],
            ['Marketing & Sales Strategy', draft.marketingStrategy],
            ['Competitive Advantage', draft.competitiveEdge],
            ['90-Day Execution Milestones', draft.milestones90Day],
          ].map(([heading, content]) => (
            <section key={heading} className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7E22CE] dark:text-purple-300">
                {heading}
              </h4>
              <p className="text-sm leading-relaxed text-[#172554] dark:text-slate-200 whitespace-pre-line">
                {content.trim() || 'Fill out this section on the left to populate your executive summary.'}
              </p>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
};
