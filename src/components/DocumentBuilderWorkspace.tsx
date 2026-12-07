import React, { useMemo, useState } from 'react';
import { Download, Plus, Printer, RotateCcw, Trash2 } from 'lucide-react';
import { CopyResultButton, CurrencySelector } from './CalculatorPrimitives';
import {
  DocumentLineItem,
  downloadBusinessDocumentPdf,
} from '../services/pdfDocumentService';
import { formatCurrency, getCurrencyByCode, roundTo } from '../utils/formatters';

interface DocumentBuilderWorkspaceProps {
  mode: 'INVOICE' | 'QUOTATION';
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function getFutureIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export const DocumentBuilderWorkspace: React.FC<DocumentBuilderWorkspaceProps> = ({ mode }) => {
  const isInvoice = mode === 'INVOICE';

  const defaultItems: DocumentLineItem[] = isInvoice
    ? [
        { id: '1', description: 'Business Strategy & Financial Advisory (10 hrs)', quantity: 10, unitPrice: 150 },
        { id: '2', description: 'Quarterly Analytics Dashboard Setup', quantity: 1, unitPrice: 900 },
      ]
    : [
        { id: '1', description: 'Website Architecture & Design Scope', quantity: 1, unitPrice: 2400 },
        { id: '2', description: 'E-Commerce Checkout & Payment Integration', quantity: 1, unitPrice: 1650 },
        { id: '3', description: 'Performance & SEO Launch Audit', quantity: 1, unitPrice: 800 },
      ];

  const [currency, setCurrency] = useState('USD');
  const [documentNumber, setDocumentNumber] = useState(isInvoice ? 'INV-2026-001' : 'QT-2026-001');
  const [issueDate, setIssueDate] = useState(getTodayIso);
  const [secondaryDate, setSecondaryDate] = useState(() => getFutureIso(isInvoice ? 15 : 14));

  const [businessName, setBusinessName] = useState('Northstar Commercial Solutions');
  const [businessEmail, setBusinessEmail] = useState('billing@example.com');
  const [businessPhone, setBusinessPhone] = useState('+1 (555) 234-8910');
  const [businessAddress, setBusinessAddress] = useState('420 Market Street, Suite 300, Austin, TX');
  const [businessTaxId, setBusinessTaxId] = useState('TAX-94-281044');

  const [clientName, setClientName] = useState('Horizon Retail Group');
  const [clientEmail, setClientEmail] = useState('accounts@horizon-example.com');
  const [clientAddress, setClientAddress] = useState('88 Commerce Plaza, Chicago, IL');

  const [items, setItems] = useState<DocumentLineItem[]>(defaultItems);
  const [discountPercent, setDiscountPercent] = useState('5');
  const [taxLabel, setTaxLabel] = useState('Tax / GST');
  const [taxPercent, setTaxPercent] = useState('10');
  const [notes, setNotes] = useState(
    isInvoice
      ? 'Payment due within 15 days via bank transfer or authorized card payment. Please include the invoice number as payment reference.'
      : 'This quotation is valid for 14 days from the issue date. A 40% mobilization deposit confirms project scheduling.'
  );

  const symbol = getCurrencyByCode(currency).symbol;

  const totals = useMemo(() => {
    const subtotal = roundTo(
      items.reduce((acc, item) => acc + Math.max(0, item.quantity) * Math.max(0, item.unitPrice), 0),
      2
    );
    const discPct = Math.min(100, Math.max(0, Number(discountPercent) || 0));
    const discountAmount = roundTo((subtotal * discPct) / 100, 2);
    const taxable = Math.max(0, subtotal - discountAmount);
    const tPct = Math.min(100, Math.max(0, Number(taxPercent) || 0));
    const taxAmount = roundTo((taxable * tPct) / 100, 2);
    const grandTotal = roundTo(taxable + taxAmount, 2);
    return { subtotal, discPct, discountAmount, tPct, taxAmount, grandTotal };
  }, [items, discountPercent, taxPercent]);

  const updateItem = (id: string, field: keyof Omit<DocumentLineItem, 'id'>, value: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (field === 'description') return { ...item, description: value };
        const parsed = parseFloat(value);
        return { ...item, [field]: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0 };
      })
    );
  };

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: `${Date.now()}`, description: '', quantity: 1, unitPrice: 0 },
    ]);
  };

  const removeItem = (id: string) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  };

  const handleReset = () => {
    setDocumentNumber(isInvoice ? 'INV-2026-001' : 'QT-2026-001');
    setIssueDate(getTodayIso());
    setSecondaryDate(getFutureIso(isInvoice ? 15 : 14));
    setItems(defaultItems);
    setDiscountPercent('5');
    setTaxPercent('10');
  };

  const handleDownloadPdf = () => {
    downloadBusinessDocumentPdf({
      type: mode,
      documentNumber,
      issueDate,
      secondaryDateLabel: isInvoice ? 'Due Date' : 'Valid Until',
      secondaryDate,
      currency,
      businessName,
      businessEmail,
      businessPhone,
      businessAddress,
      businessTaxId,
      clientName,
      clientEmail,
      clientAddress,
      items,
      discountPercent: totals.discPct,
      taxLabel,
      taxPercent: totals.tPct,
      notes,
      subtotal: totals.subtotal,
      discountAmount: totals.discountAmount,
      taxAmount: totals.taxAmount,
      grandTotal: totals.grandTotal,
    });
  };

  const copySummary = `${mode} ${documentNumber}
From: ${businessName}
To: ${clientName}
Date: ${issueDate} | ${isInvoice ? 'Due' : 'Valid Until'}: ${secondaryDate}
Subtotal: ${formatCurrency(totals.subtotal, currency)}
Discount (${totals.discPct}%): -${formatCurrency(totals.discountAmount, currency)}
${taxLabel} (${totals.tPct}%): ${formatCurrency(totals.taxAmount, currency)}
Grand Total: ${formatCurrency(totals.grandTotal, currency)}`;

  const inputClass =
    'w-full h-10 px-3 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]';

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Left Editor Panel */}
      <div className="xl:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-6 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <h2 className="text-base font-bold text-[#172033] dark:text-white">
            {isInvoice ? 'Invoice Details' : 'Quotation Details'}
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#68758A] hover:text-[#172033] dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Template</span>
          </button>
        </div>

        {/* Meta row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <CurrencySelector value={currency} onChange={setCurrency} id={`${mode}-currency`} />
          <div>
            <label htmlFor={`${mode}-num`} className="block text-xs font-semibold text-[#68758A] dark:text-slate-300 mb-1.5">
              {isInvoice ? 'Invoice Number' : 'Quotation Number'}
            </label>
            <input
              id={`${mode}-num`}
              type="text"
              value={documentNumber}
              onChange={(e) => setDocumentNumber(e.target.value)}
              className={`${inputClass} font-numeric`}
            />
          </div>
          <div>
            <label htmlFor={`${mode}-issue`} className="block text-xs font-semibold text-[#68758A] dark:text-slate-300 mb-1.5">
              Issue Date
            </label>
            <input
              id={`${mode}-issue`}
              type="date"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              className={`${inputClass} font-numeric`}
            />
          </div>
          <div>
            <label htmlFor={`${mode}-due`} className="block text-xs font-semibold text-[#68758A] dark:text-slate-300 mb-1.5">
              {isInvoice ? 'Payment Due Date' : 'Quotation Valid Until'}
            </label>
            <input
              id={`${mode}-due`}
              type="date"
              value={secondaryDate}
              onChange={(e) => setSecondaryDate(e.target.value)}
              className={`${inputClass} font-numeric`}
            />
          </div>
        </div>

        {/* Business Info */}
        <div className="space-y-3 pt-2 border-t border-[#E3EAF4] dark:border-slate-700/70">
          <h3 className="text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]">Your Business Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Business / Company Name"
              className={inputClass}
            />
            <input
              type="text"
              value={businessTaxId}
              onChange={(e) => setBusinessTaxId(e.target.value)}
              placeholder="Tax ID / GSTIN (Optional)"
              className={inputClass}
            />
            <input
              type="email"
              value={businessEmail}
              onChange={(e) => setBusinessEmail(e.target.value)}
              placeholder="Business Email"
              className={inputClass}
            />
            <input
              type="text"
              value={businessPhone}
              onChange={(e) => setBusinessPhone(e.target.value)}
              placeholder="Phone Number"
              className={inputClass}
            />
          </div>
          <input
            type="text"
            value={businessAddress}
            onChange={(e) => setBusinessAddress(e.target.value)}
            placeholder="Business Street Address, City, Country"
            className={inputClass}
          />
        </div>

        {/* Client Info */}
        <div className="space-y-3 pt-2 border-t border-[#E3EAF4] dark:border-slate-700/70">
          <h3 className="text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
            {isInvoice ? 'Client / Bill To' : 'Customer / Prepared For'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Client or Company Name"
              className={inputClass}
            />
            <input
              type="email"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              placeholder="Client Email"
              className={inputClass}
            />
          </div>
          <input
            type="text"
            value={clientAddress}
            onChange={(e) => setClientAddress(e.target.value)}
            placeholder="Client Billing Address"
            className={inputClass}
          />
        </div>

        {/* Line Items */}
        <div className="space-y-3 pt-2 border-t border-[#E3EAF4] dark:border-slate-700/70">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]">Products &amp; Services</h3>
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-[#FCD34D] hover:underline cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Line Item</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[#F5F8FF]/70 dark:bg-[#101827]/60 border border-[#E3EAF4] dark:border-slate-700/70"
              >
                <input
                  type="text"
                  aria-label="Item description"
                  value={item.description}
                  onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                  placeholder="Item or service description"
                  className="col-span-12 sm:col-span-6 h-9 px-2.5 rounded-lg bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700 text-xs sm:text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
                />
                <input
                  type="number"
                  min="0"
                  step="any"
                  aria-label="Quantity"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                  placeholder="Qty"
                  className="col-span-4 sm:col-span-2 h-9 px-2 rounded-lg bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700 text-xs sm:text-sm font-numeric text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
                />
                <input
                  type="number"
                  min="0"
                  step="any"
                  aria-label="Unit price"
                  value={item.unitPrice}
                  onChange={(e) => updateItem(item.id, 'unitPrice', e.target.value)}
                  placeholder={symbol}
                  className="col-span-6 sm:col-span-3 h-9 px-2 rounded-lg bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700 text-xs sm:text-sm font-numeric text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
                />
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    disabled={items.length <= 1}
                    aria-label="Remove item"
                    className="p-1.5 rounded-lg text-[#68758A] hover:text-red-600 disabled:opacity-30 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Discount & Tax */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <label htmlFor={`${mode}-disc`} className="block text-xs font-semibold text-[#68758A] dark:text-slate-300 mb-1.5">
              Discount (%)
            </label>
            <input
              id={`${mode}-disc`}
              type="number"
              min="0"
              max="100"
              step="any"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
              className={`${inputClass} font-numeric`}
            />
          </div>
          <div>
            <label htmlFor={`${mode}-taxlabel`} className="block text-xs font-semibold text-[#68758A] dark:text-slate-300 mb-1.5">
              Tax Label
            </label>
            <input
              id={`${mode}-taxlabel`}
              type="text"
              value={taxLabel}
              onChange={(e) => setTaxLabel(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${mode}-taxpct`} className="block text-xs font-semibold text-[#68758A] dark:text-slate-300 mb-1.5">
              Tax Rate (%)
            </label>
            <input
              id={`${mode}-taxpct`}
              type="number"
              min="0"
              max="100"
              step="any"
              value={taxPercent}
              onChange={(e) => setTaxPercent(e.target.value)}
              className={`${inputClass} font-numeric`}
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label htmlFor={`${mode}-notes`} className="block text-xs font-semibold text-[#68758A] dark:text-slate-300 mb-1.5">
            {isInvoice ? 'Payment Terms & Notes' : 'Terms, Scope & Validity Notes'}
          </label>
          <textarea
            id={`${mode}-notes`}
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-3 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
          />
        </div>
      </div>

      {/* Right Live Printable Preview & Export Actions */}
      <div className="xl:col-span-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5 p-4 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 no-print">
          <div className="text-sm font-bold text-[#172033] dark:text-white">
            Live {isInvoice ? 'Invoice' : 'Quotation'} Preview
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CopyResultButton text={copySummary} label="Copy Summary" />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#E3EAF4] dark:border-slate-700 bg-white dark:bg-[#101827] text-xs font-semibold text-[#172033] dark:text-slate-200 hover:border-[#1D4ED8] cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Printable Document Sheet */}
        <div className="print-only-area rounded-2xl bg-white text-[#172033] border border-[#E3EAF4] shadow-sm overflow-hidden">
          <div className="h-2 w-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#F59E0B]" />
          <div className="p-6 sm:p-8 space-y-6">
            {/* Top row */}
            <div className="flex flex-col sm:flex-row justify-between gap-4 pb-6 border-b border-[#E3EAF4]">
              <div>
                <div className="text-lg font-extrabold text-[#172033]">
                  {businessName || 'Your Business Name'}
                </div>
                {businessAddress && <p className="text-xs text-[#68758A] mt-1">{businessAddress}</p>}
                <p className="text-xs text-[#68758A] mt-0.5">
                  {[businessEmail, businessPhone].filter(Boolean).join(' · ')}
                </p>
                {businessTaxId && (
                  <p className="text-xs font-numeric text-[#68758A] mt-0.5">Tax ID: {businessTaxId}</p>
                )}
              </div>

              <div className="sm:text-right">
                <div className="text-2xl font-extrabold tracking-tight text-[#1D4ED8]">{mode}</div>
                <div className="mt-2 space-y-0.5 text-xs font-numeric text-[#172033]">
                  <div>
                    <span className="text-[#68758A] font-sans">Number: </span>
                    {documentNumber || '—'}
                  </div>
                  <div>
                    <span className="text-[#68758A] font-sans">Issue Date: </span>
                    {issueDate || '—'}
                  </div>
                  <div>
                    <span className="text-[#68758A] font-sans">
                      {isInvoice ? 'Due Date: ' : 'Valid Until: '}
                    </span>
                    {secondaryDate || '—'}
                  </div>
                </div>
              </div>
            </div>

            {/* Client */}
            <div>
              <div className="text-[11px] font-bold tracking-wide text-[#68758A]">
                {isInvoice ? 'BILL TO' : 'PREPARED FOR'}
              </div>
              <div className="mt-1 text-sm font-bold text-[#172033]">{clientName || 'Client Name'}</div>
              {clientAddress && <p className="text-xs text-[#68758A] mt-0.5">{clientAddress}</p>}
              {clientEmail && <p className="text-xs text-[#68758A] mt-0.5">{clientEmail}</p>}
            </div>

            {/* Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F5F8FF] text-xs font-bold text-[#172033]">
                    <th className="py-2.5 px-3 rounded-l-lg">Description</th>
                    <th className="py-2.5 px-3 text-right">Qty</th>
                    <th className="py-2.5 px-3 text-right">Rate</th>
                    <th className="py-2.5 px-3 text-right rounded-r-lg">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3EAF4] text-xs sm:text-sm">
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 px-3 text-[#172033]">{item.description || 'Untitled item'}</td>
                      <td className="py-3 px-3 text-right font-numeric text-[#68758A]">{item.quantity}</td>
                      <td className="py-3 px-3 text-right font-numeric text-[#68758A]">
                        {formatCurrency(item.unitPrice, currency)}
                      </td>
                      <td className="py-3 px-3 text-right font-numeric font-semibold text-[#172033]">
                        {formatCurrency(item.quantity * item.unitPrice, currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end">
              <div className="w-full sm:w-64 space-y-2 text-sm">
                <div className="flex justify-between text-[#68758A]">
                  <span>Subtotal</span>
                  <span className="font-numeric text-[#172033]">{formatCurrency(totals.subtotal, currency)}</span>
                </div>
                {totals.discPct > 0 && (
                  <div className="flex justify-between text-[#68758A]">
                    <span>Discount ({totals.discPct}%)</span>
                    <span className="font-numeric text-emerald-700">
                      -{formatCurrency(totals.discountAmount, currency)}
                    </span>
                  </div>
                )}
                {totals.tPct > 0 && (
                  <div className="flex justify-between text-[#68758A]">
                    <span>
                      {taxLabel || 'Tax'} ({totals.tPct}%)
                    </span>
                    <span className="font-numeric text-[#172033]">{formatCurrency(totals.taxAmount, currency)}</span>
                  </div>
                )}
                <div className="pt-2.5 border-t border-[#E3EAF4] flex justify-between items-baseline">
                  <span className="font-bold text-[#172033]">Grand Total</span>
                  <span className="font-numeric text-lg font-extrabold text-[#1D4ED8]">
                    {formatCurrency(totals.grandTotal, currency)}
                  </span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {notes.trim() && (
              <div className="pt-4 border-t border-[#E3EAF4]">
                <div className="text-xs font-bold text-[#172033]">
                  {isInvoice ? 'Payment Notes & Terms' : 'Terms & Validity'}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#68758A] whitespace-pre-line">{notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
