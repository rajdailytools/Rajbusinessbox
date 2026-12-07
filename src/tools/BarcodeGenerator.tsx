import React, { useEffect, useRef, useState } from 'react';
import JsBarcode from 'jsbarcode';
import { Download, RotateCcw } from 'lucide-react';
import { CopyResultButton, ValidationBanner } from '../components/CalculatorPrimitives';
import { downloadTextFile } from '../utils/formatters';

type BarcodeFormat = 'CODE128' | 'EAN13' | 'UPC' | 'CODE39' | 'ITF14';

const FORMAT_HINTS: Record<BarcodeFormat, { sample: string; note: string }> = {
  CODE128: {
    sample: 'RBB-SKU-202601',
    note: 'Supports letters, numbers, and standard ASCII symbols. Ideal for inventory and shipping SKUs.',
  },
  EAN13: {
    sample: '8901234567892',
    note: 'Requires 12 or 13 digits (check digit is validated or calculated automatically for 12 digits).',
  },
  UPC: {
    sample: '012345678905',
    note: 'Standard North American retail UPC-A requiring 11 or 12 digits.',
  },
  CODE39: {
    sample: 'INV-4829A',
    note: 'Supports uppercase letters A–Z, digits 0–9, and - . $ / + % space.',
  },
  ITF14: {
    sample: '10012345678902',
    note: 'Carton and logistics barcode requiring 13 or 14 digits.',
  },
};

export const BarcodeGenerator: React.FC = () => {
  const [format, setFormat] = useState<BarcodeFormat>('CODE128');
  const [value, setValue] = useState('RBB-SKU-202601');
  const [barWidth, setBarWidth] = useState(2);
  const [barHeight, setBarHeight] = useState(90);
  const [displayValue, setDisplayValue] = useState(true);
  const [lineColor, setLineColor] = useState('#172033');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [error, setError] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    const trimmed = value.trim();
    if (!trimmed) {
      setError('Enter a barcode value to render.');
      return;
    }
    try {
      JsBarcode(svgRef.current, trimmed, {
        format,
        width: barWidth,
        height: barHeight,
        displayValue,
        lineColor,
        background: bgColor,
        margin: 14,
        font: 'JetBrains Mono, monospace',
        fontSize: 14,
      });
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? `Invalid value for ${format}: ${err.message}. Example: ${FORMAT_HINTS[format].sample}`
          : `Invalid value for ${format}. Example: ${FORMAT_HINTS[format].sample}`
      );
    }
  }, [format, value, barWidth, barHeight, displayValue, lineColor, bgColor]);

  const handleFormatChange = (nextFormat: BarcodeFormat) => {
    setFormat(nextFormat);
    setValue(FORMAT_HINTS[nextFormat].sample);
  };

  const handleReset = () => {
    setFormat('CODE128');
    setValue('RBB-SKU-202601');
    setBarWidth(2);
    setBarHeight(90);
    setDisplayValue(true);
    setLineColor('#172033');
    setBgColor('#FFFFFF');
    setError(null);
  };

  const handleDownloadSvg = () => {
    if (!svgRef.current || error) return;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgRef.current);
    const safeName = value.trim().replace(/[^a-zA-Z0-9_-]/g, '_') || 'barcode';
    downloadTextFile(`barcode-${format.toLowerCase()}-${safeName}.svg`, svgString, 'image/svg+xml;charset=utf-8');
  };

  const handleDownloadPng = () => {
    if (!svgRef.current || error) return;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgRef.current);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = 2;
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(scale, scale);
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, img.width, img.height);
        ctx.drawImage(img, 0, 0);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        const safeName = value.trim().replace(/[^a-zA-Z0-9_-]/g, '_') || 'barcode';
        link.href = pngUrl;
        link.download = `barcode-${format.toLowerCase()}-${safeName}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#172033] dark:text-white">Barcode Settings</h2>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#68758A] hover:text-[#172033] dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <div>
          <label htmlFor="bc-format" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
            Barcode Symbology
          </label>
          <select
            id="bc-format"
            value={format}
            onChange={(e) => handleFormatChange(e.target.value as BarcodeFormat)}
            className="w-full h-11 px-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm font-medium text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
          >
            <option value="CODE128">CODE128 (General Inventory &amp; SKUs)</option>
            <option value="EAN13">EAN-13 (International Retail)</option>
            <option value="UPC">UPC-A (US / Canada Retail)</option>
            <option value="CODE39">CODE39 (Alphanumeric Logistics)</option>
            <option value="ITF14">ITF-14 (Shipping Cartons)</option>
          </select>
          <p className="mt-1.5 text-xs text-[#68758A] dark:text-slate-400">{FORMAT_HINTS[format].note}</p>
        </div>

        <div>
          <label htmlFor="bc-value" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
            Barcode Value / SKU
          </label>
          <input
            id="bc-value"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={FORMAT_HINTS[format].sample}
            className="w-full h-11 px-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm font-numeric text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="bc-width" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Bar Width ({barWidth}px)
            </label>
            <input
              id="bc-width"
              type="range"
              min="1"
              max="4"
              step="0.5"
              value={barWidth}
              onChange={(e) => setBarWidth(parseFloat(e.target.value))}
              className="w-full accent-[#1D4ED8]"
            />
          </div>
          <div>
            <label htmlFor="bc-height" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Bar Height ({barHeight}px)
            </label>
            <input
              id="bc-height"
              type="range"
              min="40"
              max="150"
              step="5"
              value={barHeight}
              onChange={(e) => setBarHeight(parseInt(e.target.value, 10))}
              className="w-full accent-[#1D4ED8]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="bc-linecolor" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Bar Color
            </label>
            <div className="flex items-center gap-2">
              <input
                id="bc-linecolor"
                type="color"
                value={lineColor}
                onChange={(e) => setLineColor(e.target.value)}
                className="w-10 h-10 rounded-lg border border-[#E3EAF4] dark:border-slate-700 cursor-pointer bg-transparent"
              />
              <span className="font-numeric text-xs text-[#68758A] dark:text-slate-300">{lineColor}</span>
            </div>
          </div>
          <div>
            <label htmlFor="bc-bgcolor" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Background
            </label>
            <div className="flex items-center gap-2">
              <input
                id="bc-bgcolor"
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-10 h-10 rounded-lg border border-[#E3EAF4] dark:border-slate-700 cursor-pointer bg-transparent"
              />
              <span className="font-numeric text-xs text-[#68758A] dark:text-slate-300">{bgColor}</span>
            </div>
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-[#172033] dark:text-slate-200 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={displayValue}
            onChange={(e) => setDisplayValue(e.target.checked)}
            className="w-4 h-4 rounded accent-[#1D4ED8]"
          />
          <span>Show human-readable text beneath bars</span>
        </label>

        <ValidationBanner message={error} />
      </div>

      {/* Preview & Download */}
      <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Scannable Barcode Preview</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              Format: {format} &middot; Print-ready vector &amp; high-DPI PNG
            </p>
          </div>
          <CopyResultButton text={value.trim()} label="Copy Value" />
        </div>

        <div className="min-h-[210px] flex items-center justify-center p-6 rounded-2xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80 overflow-x-auto">
          <svg
            ref={svgRef}
            className={`max-w-full h-auto rounded-lg shadow-xs ${error ? 'hidden' : 'block'}`}
            aria-label={`Generated ${format} barcode for ${value}`}
          />
          {error && (
            <p className="text-sm text-center text-red-600 dark:text-red-400 max-w-md">{error}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={Boolean(error)}
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] disabled:opacity-40 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG</span>
          </button>
          <button
            type="button"
            disabled={Boolean(error)}
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-[#E3EAF4] dark:border-slate-700 bg-white dark:bg-[#101827] disabled:opacity-40 text-sm font-semibold text-[#172033] dark:text-white hover:border-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Download Vector SVG</span>
          </button>
        </div>
      </div>
    </div>
  );
};
