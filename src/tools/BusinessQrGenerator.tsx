import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Download, RotateCcw } from 'lucide-react';
import { CopyResultButton, ValidationBanner } from '../components/CalculatorPrimitives';
import { downloadTextFile } from '../utils/formatters';

type QrMode = 'url' | 'vcard' | 'email' | 'phone' | 'wifi' | 'text';
type EccLevel = 'L' | 'M' | 'Q' | 'H';

export const BusinessQrGenerator: React.FC = () => {
  const [mode, setMode] = useState<QrMode>('url');

  // Mode-specific fields
  const [urlVal, setUrlVal] = useState('https://rajbusinessbox.online');
  const [vName, setVName] = useState('Raj Singh Sengar');
  const [vOrg, setVOrg] = useState('RajBusinessBox');
  const [vPhone, setVPhone] = useState('+91 98765 43210');
  const [vEmail, setVEmail] = useState('contact@rajbusinessbox.online');
  const [vSite, setVSite] = useState('https://rajbusinessbox.online');

  const [emailTo, setEmailTo] = useState('sales@example.com');
  const [emailSubject, setEmailSubject] = useState('Business Inquiry');
  const [phoneVal, setPhoneVal] = useState('+1 555 234 5678');
  const [wifiSsid, setWifiSsid] = useState('OfficeGuestWiFi');
  const [wifiPass, setWifiPass] = useState('Welcome2026');
  const [wifiEnc, setWifiEnc] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [plainText, setPlainText] = useState('Thank you for doing business with us!');

  // Visual options
  const [size, setSize] = useState(280);
  const [ecc, setEcc] = useState<EccLevel>('M');
  const [fgColor, setFgColor] = useState('#172033');
  const [bgColor, setBgColor] = useState('#FFFFFF');

  const [pngDataUrl, setPngDataUrl] = useState<string>('');
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const payload = useMemo(() => {
    switch (mode) {
      case 'url':
        return urlVal.trim();
      case 'vcard':
        return [
          'BEGIN:VCARD',
          'VERSION:3.0',
          `FN:${vName.trim()}`,
          vOrg.trim() ? `ORG:${vOrg.trim()}` : '',
          vPhone.trim() ? `TEL:${vPhone.trim()}` : '',
          vEmail.trim() ? `EMAIL:${vEmail.trim()}` : '',
          vSite.trim() ? `URL:${vSite.trim()}` : '',
          'END:VCARD',
        ]
          .filter(Boolean)
          .join('\n');
      case 'email':
        return emailTo.trim()
          ? `mailto:${emailTo.trim()}${emailSubject.trim() ? `?subject=${encodeURIComponent(emailSubject.trim())}` : ''}`
          : '';
      case 'phone':
        return phoneVal.trim() ? `tel:${phoneVal.trim().replace(/\s+/g, '')}` : '';
      case 'wifi':
        return wifiSsid.trim()
          ? `WIFI:T:${wifiEnc};S:${wifiSsid.trim()};P:${wifiEnc === 'nopass' ? '' : wifiPass};;`
          : '';
      case 'text':
        return plainText.trim();
    }
  }, [mode, urlVal, vName, vOrg, vPhone, vEmail, vSite, emailTo, emailSubject, phoneVal, wifiSsid, wifiPass, wifiEnc, plainText]);

  useEffect(() => {
    let cancelled = false;
    if (!payload) {
      setError('Enter content above to generate a scannable QR code.');
      setPngDataUrl('');
      setSvgMarkup('');
      return;
    }

    const opts = {
      width: size,
      margin: 2,
      errorCorrectionLevel: ecc,
      color: { dark: fgColor, light: bgColor },
    };

    Promise.all([QRCode.toDataURL(payload, opts), QRCode.toString(payload, { ...opts, type: 'svg' })])
      .then(([dataUrl, svg]) => {
        if (!cancelled) {
          setPngDataUrl(dataUrl);
          setSvgMarkup(svg);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Unable to encode this input into a QR code. Try shortening the text.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [payload, size, ecc, fgColor, bgColor]);

  const handleReset = () => {
    setMode('url');
    setUrlVal('https://rajbusinessbox.online');
    setSize(280);
    setEcc('M');
    setFgColor('#172033');
    setBgColor('#FFFFFF');
  };

  const handleDownloadPng = () => {
    if (!pngDataUrl) return;
    const link = document.createElement('a');
    link.href = pngDataUrl;
    link.download = `rajbusinessbox-qr-${mode}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadSvg = () => {
    if (!svgMarkup) return;
    downloadTextFile(`rajbusinessbox-qr-${mode}.svg`, svgMarkup, 'image/svg+xml;charset=utf-8');
  };

  const inputClass =
    'w-full h-11 px-3.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]';

  const modeTabs: { id: QrMode; label: string }[] = [
    { id: 'url', label: 'Website URL' },
    { id: 'vcard', label: 'vCard Contact' },
    { id: 'wifi', label: 'Office Wi-Fi' },
    { id: 'email', label: 'Email' },
    { id: 'phone', label: 'Phone' },
    { id: 'text', label: 'Text' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#172033] dark:text-white">QR Content &amp; Style</h2>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#68758A] hover:text-[#172033] dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Mode Selector */}
        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700">
          {modeTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mode === tab.id
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[#68758A] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Fields */}
        {mode === 'url' && (
          <div>
            <label htmlFor="qr-url" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Website or Landing Page URL
            </label>
            <input
              id="qr-url"
              type="url"
              value={urlVal}
              onChange={(e) => setUrlVal(e.target.value)}
              placeholder="https://yourbusiness.com"
              className={inputClass}
            />
          </div>
        )}

        {mode === 'vcard' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Full Name</label>
              <input type="text" value={vName} onChange={(e) => setVName(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Company</label>
              <input type="text" value={vOrg} onChange={(e) => setVOrg(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Phone</label>
              <input type="text" value={vPhone} onChange={(e) => setVPhone(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Email</label>
              <input type="email" value={vEmail} onChange={(e) => setVEmail(e.target.value)} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Website</label>
              <input type="url" value={vSite} onChange={(e) => setVSite(e.target.value)} className={inputClass} />
            </div>
          </div>
        )}

        {mode === 'wifi' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Network Name (SSID)</label>
              <input type="text" value={wifiSsid} onChange={(e) => setWifiSsid(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Security</label>
              <select
                value={wifiEnc}
                onChange={(e) => setWifiEnc(e.target.value as 'WPA' | 'WEP' | 'nopass')}
                className={inputClass}
              >
                <option value="WPA">WPA / WPA2 / WPA3</option>
                <option value="WEP">WEP</option>
                <option value="nopass">Open (No Password)</option>
              </select>
            </div>
            {wifiEnc !== 'nopass' && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Wi-Fi Password</label>
                <input type="text" value={wifiPass} onChange={(e) => setWifiPass(e.target.value)} className={inputClass} />
              </div>
            )}
          </div>
        )}

        {mode === 'email' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Recipient Email</label>
              <input type="email" value={emailTo} onChange={(e) => setEmailTo(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Default Subject</label>
              <input type="text" value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} className={inputClass} />
            </div>
          </div>
        )}

        {mode === 'phone' && (
          <div>
            <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Business Phone Number</label>
            <input type="tel" value={phoneVal} onChange={(e) => setPhoneVal(e.target.value)} className={inputClass} />
          </div>
        )}

        {mode === 'text' && (
          <div>
            <label className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Custom Text or Instructions</label>
            <textarea
              rows={3}
              value={plainText}
              onChange={(e) => setPlainText(e.target.value)}
              className="w-full p-3 rounded-xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
        )}

        {/* Style controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <label htmlFor="qr-ecc" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Error Correction
            </label>
            <select
              id="qr-ecc"
              value={ecc}
              onChange={(e) => setEcc(e.target.value as EccLevel)}
              className={inputClass}
            >
              <option value="L">L — Low (7% recovery)</option>
              <option value="M">M — Medium (15% recovery)</option>
              <option value="Q">Q — Quartile (25% recovery)</option>
              <option value="H">H — High (30% recovery)</option>
            </select>
          </div>
          <div>
            <label htmlFor="qr-size" className="block text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Export Size ({size} × {size}px)
            </label>
            <input
              id="qr-size"
              type="range"
              min="180"
              max="600"
              step="20"
              value={size}
              onChange={(e) => setSize(parseInt(e.target.value, 10))}
              className="w-full mt-3 accent-[#1D4ED8]"
            />
          </div>
          <div className="flex items-center gap-3">
            <input
              type="color"
              aria-label="QR Foreground Color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="w-10 h-10 rounded-lg border border-[#E3EAF4] dark:border-slate-700 cursor-pointer"
            />
            <div>
              <div className="text-xs font-semibold text-[#172033] dark:text-slate-200">Foreground</div>
              <div className="font-numeric text-xs text-[#68758A] dark:text-slate-400">{fgColor}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="color"
              aria-label="QR Background Color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="w-10 h-10 rounded-lg border border-[#E3EAF4] dark:border-slate-700 cursor-pointer"
            />
            <div>
              <div className="text-xs font-semibold text-[#172033] dark:text-slate-200">Background</div>
              <div className="font-numeric text-xs text-[#68758A] dark:text-slate-400">{bgColor}</div>
            </div>
          </div>
        </div>

        <ValidationBanner message={error} />
      </div>

      {/* Right Preview */}
      <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1B2940] border border-[#E3EAF4] dark:border-slate-700/80 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3EAF4] dark:border-slate-700/70">
          <div>
            <h2 className="text-base font-bold text-[#172033] dark:text-white">Static Business QR Code</h2>
            <p className="text-xs text-[#68758A] dark:text-slate-400 mt-0.5">
              Never expires &middot; Generated locally in browser
            </p>
          </div>
          {payload && <CopyResultButton text={payload} label="Copy Payload" />}
        </div>

        <div className="min-h-[290px] flex items-center justify-center p-6 rounded-2xl bg-[#F5F8FF] dark:bg-[#101827] border border-[#E3EAF4] dark:border-slate-700/80">
          {pngDataUrl && !error ? (
            <img
              src={pngDataUrl}
              alt={`Generated ${mode} business QR code`}
              className="w-60 h-60 sm:w-64 sm:h-64 rounded-xl shadow-sm border border-[#E3EAF4] object-contain bg-white"
            />
          ) : (
            <p className="text-sm text-[#68758A] dark:text-slate-400 text-center max-w-xs">
              {error || 'Generating QR code...'}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!pngDataUrl || Boolean(error)}
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] disabled:opacity-40 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG</span>
          </button>
          <button
            type="button"
            disabled={!svgMarkup || Boolean(error)}
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-[#E3EAF4] dark:border-slate-700 bg-white dark:bg-[#101827] disabled:opacity-40 text-sm font-semibold text-[#172033] dark:text-white hover:border-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Download SVG</span>
          </button>
        </div>
      </div>
    </div>
  );
};
