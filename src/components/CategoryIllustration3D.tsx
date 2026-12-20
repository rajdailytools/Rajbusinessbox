import React from 'react';
import { Category15Slug } from '../data/categories15';

interface CategoryIllustrationProps {
  slug: Category15Slug;
  alt: string;
  className?: string;
}

// 3 generated high-resolution 3D category images (from single parallel batch)
const IMAGE_MAP: Partial<Record<Category15Slug, string>> = {
  'startup-business-planning': '/src/assets/images/cat_startup_rocket_3d_1797757488995.jpg',
  'business-finance-accounting': '/src/assets/images/cat_finance_calculator_3d_1797757488378.jpg',
  'pricing-profit-revenue': '/src/assets/images/cat_profit_coins_3d_1797757488506.jpg',
};

/**
 * Renders a completely unique 3D-style visual for every one of the 15 categories:
 * - Categories 1–3 use dedicated generated 3D artwork.
 * - Categories 4–15 use 12 distinct multi-layered glossy 3D-style SVG illustrations
 *   with gradients, rim lighting, and soft drop shadows (zero repeated visuals).
 */
export const CategoryIllustration3D: React.FC<CategoryIllustrationProps> = ({
  slug,
  alt,
  className = 'w-full h-full object-cover',
}) => {
  const imgSrc = IMAGE_MAP[slug];
  if (imgSrc) {
    return (
      <img
        src={imgSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={className}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={alt}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id={`sh-${slug}`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#172554" floodOpacity="0.18" />
        </filter>
        <linearGradient id="g-teal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5EEAD4" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
        <linearGradient id="g-pink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
        <linearGradient id="g-indigo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="g-orange" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id="g-emerald" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="g-violet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#7E22CE" />
        </linearGradient>
        <linearGradient id="g-cyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="g-slate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="g-rose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="100%" stopColor="#BE123C" />
        </linearGradient>
        <linearGradient id="g-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id="g-lime" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#BEF264" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
      </defs>

      {/* 4. Sales & CRM — Glossy 3D Handshake & Deal Badge */}
      {slug === 'sales-crm-tools' && (
        <g>
          <rect width="120" height="120" fill="#E6FFFA" />
          <circle cx="60" cy="60" r="46" fill="#CCFBF1" opacity="0.9" />
          <g filter={`url(#sh-${slug})`}>
            {/* Rising deal card */}
            <rect x="26" y="24" width="68" height="44" rx="11" fill="url(#g-paper)" />
            <rect x="36" y="48" width="9" height="12" rx="3" fill="#5EEAD4" />
            <rect x="49" y="41" width="9" height="19" rx="3" fill="#2DD4BF" />
            <rect x="62" y="34" width="9" height="26" rx="3" fill="#0D9488" />
            <rect x="75" y="29" width="9" height="31" rx="3" fill="url(#g-gold)" />
            {/* Glossy 3DHandshake cuffs & arms */}
            <rect x="18" y="64" width="22" height="24" rx="6" transform="rotate(-18 18 64)" fill="#1E40AF" />
            <rect x="80" y="57" width="22" height="24" rx="6" transform="rotate(18 80 57)" fill="url(#g-teal)" />
            <ellipse cx="53" cy="75" rx="17" ry="12" transform="rotate(-14 53 75)" fill="#FDBA74" />
            <ellipse cx="67" cy="76" rx="17" ry="12" transform="rotate(14 67 76)" fill="#FED7AA" />
            <path d="M46 77 Q60 88 74 77" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <circle cx="88" cy="30" r="10" fill="url(#g-gold)" />
            <path d="M84 30l3 3 5-6" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        </g>
      )}

      {/* 5. Marketing & Growth — Glossy 3D Megaphone */}
      {slug === 'marketing-business-growth' && (
        <g>
          <rect width="120" height="120" fill="#FDF2F8" />
          <circle cx="60" cy="60" r="46" fill="#FCE7F3" />
          <g filter={`url(#sh-${slug})`} transform="rotate(-12 60 60)">
            {/* Handle */}
            <rect x="42" y="64" width="12" height="28" rx="5" transform="rotate(14 42 64)" fill="#7E22CE" />
            {/* Cone body */}
            <path d="M28 50 L82 28 L82 82 L28 62 Z" rx="6" fill="url(#g-paper)" />
            <path d="M52 40 L82 28 L82 82 L52 70 Z" fill="url(#g-pink)" />
            {/* Front rim */}
            <ellipse cx="83" cy="55" rx="8" ry="27" fill="#BE123C" />
            <ellipse cx="81" cy="55" rx="5" ry="22" fill="#FDA4AF" />
            {/* Back cap */}
            <ellipse cx="28" cy="56" rx="6" ry="9" fill="#9333EA" />
            {/* Sound waves */}
            <path d="M97 41 Q105 55 97 69" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M104 33 Q115 55 104 77" stroke="#EC4899" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            {/* Specular highlight */}
            <path d="M35 50 L74 35" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
          </g>
        </g>
      )}

      {/* 6. E-commerce & Online Business — Glossy 3D Shopping Bag & Store Awning */}
      {slug === 'ecommerce-online-business' && (
        <g>
          <rect width="120" height="120" fill="#EEF2FF" />
          <circle cx="60" cy="60" r="46" fill="#E0E7FF" />
          <g filter={`url(#sh-${slug})`}>
            {/* Bag handles */}
            <path d="M44 43 C44 22, 76 22, 76 43" stroke="url(#g-gold)" strokeWidth="6" strokeLinecap="round" fill="none" />
            {/* Main bag */}
            <rect x="28" y="40" width="64" height="58" rx="14" fill="url(#g-indigo)" />
            <rect x="36" y="45" width="48" height="8" rx="4" fill="#FFFFFF" opacity="0.25" />
            {/* Floating price tag */}
            <rect x="58" y="54" width="38" height="28" rx="8" transform="rotate(8 77 68)" fill="url(#g-paper)" />
            <circle cx="68" cy="63" r="3.5" fill="#4F46E5" />
            <rect x="75" y="61" width="14" height="4" rx="2" fill="#EC4899" />
            <rect x="69" y="70" width="20" height="4" rx="2" fill="#94A3B8" />
            {/* Mini basket icon mark */}
            <circle cx="44" cy="70" r="10" fill="#FFFFFF" opacity="0.2" />
            <path d="M39 70h10M44 65v10" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* 7. Inventory & Stock Management — Stacked 3D Shipping Boxes */}
      {slug === 'inventory-stock-management' && (
        <g>
          <rect width="120" height="120" fill="#FFF7ED" />
          <circle cx="60" cy="60" r="46" fill="#FFEDD5" />
          <g filter={`url(#sh-${slug})`}>
            {/* Back top cube */}
            <polygon points="60,18 88,33 60,48 32,33" fill="#FDE68A" />
            <polygon points="32,33 60,48 60,74 32,59" fill="url(#g-orange)" />
            <polygon points="88,33 60,48 60,74 88,59" fill="#C2410C" />
            {/* Tape strip */}
            <polygon points="55,21 65,26 49,38 40,33" fill="#FFFFFF" opacity="0.55" />
            {/* Front lower left box */}
            <polygon points="38,56 58,66 38,76 18,66" fill="#BAE6FD" />
            <polygon points="18,66 38,76 38,98 18,88" fill="#0284C7" />
            <polygon points="58,66 38,76 38,98 58,88" fill="#0369A1" />
            {/* Front lower right box */}
            <polygon points="82,56 102,66 82,76 62,66" fill="#D8B4FE" />
            <polygon points="62,66 82,76 82,98 62,88" fill="#9333EA" />
            <polygon points="102,66 82,76 82,98 102,88" fill="#6B21A8" />
            {/* Barcode tag accent */}
            <rect x="69" y="79" width="2" height="10" fill="#FFFFFF" opacity="0.85" />
            <rect x="73" y="79" width="1.5" height="10" fill="#FFFFFF" opacity="0.85" />
            <rect x="76.5" y="79" width="2.5" height="10" fill="#FFFFFF" opacity="0.85" />
          </g>
        </g>
      )}

      {/* 8. Project & Task Management — 3D Kanban Board */}
      {slug === 'project-task-management' && (
        <g>
          <rect width="120" height="120" fill="#F0FDF4" />
          <circle cx="60" cy="60" r="46" fill="#DCFCE7" />
          <g filter={`url(#sh-${slug})`}>
            <rect x="20" y="25" width="80" height="72" rx="14" fill="url(#g-paper)" />
            {/* Header bar */}
            <rect x="20" y="25" width="80" height="18" rx="14" fill="url(#g-emerald)" />
            <rect x="20" y="34" width="80" height="9" fill="url(#g-emerald)" />
            <circle cx="33" cy="34" r="3" fill="#FFFFFF" opacity="0.9" />
            <circle cx="43" cy="34" r="3" fill="#FEF08A" />
            <circle cx="53" cy="34" r="3" fill="#FFFFFF" opacity="0.5" />
            {/* Three task rows with glossy check squares */}
            <rect x="30" y="51" width="12" height="12" rx="3.5" fill="url(#g-emerald)" />
            <path d="M33 57l2.5 2.5 4-4.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="48" y="54" width="42" height="6" rx="3" fill="#94A3B8" opacity="0.6" />

            <rect x="30" y="68" width="12" height="12" rx="3.5" fill="url(#g-cyan)" />
            <path d="M33 74l2.5 2.5 4-4.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="48" y="71" width="34" height="6" rx="3" fill="#94A3B8" opacity="0.5" />

            <rect x="30" y="84" width="60" height="5" rx="2.5" fill="#E2E8F0" />
            <rect x="30" y="84" width="40" height="5" rx="2.5" fill="url(#g-gold)" />
          </g>
        </g>
      )}

      {/* 9. Business Operations & Workflow — Interlocking 3D Gears */}
      {slug === 'business-operations-workflow' && (
        <g>
          <rect width="120" height="120" fill="#F5F3FF" />
          <circle cx="60" cy="60" r="46" fill="#EDE9FE" />
          <g filter={`url(#sh-${slug})`}>
            {/* Big purple gear */}
            <g transform="translate(49, 54)">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <rect
                  key={angle}
                  x="-7"
                  y="-30"
                  width="14"
                  height="14"
                  rx="4"
                  fill="#7E22CE"
                  transform={`rotate(${angle})`}
                />
              ))}
              <circle r="22" fill="url(#g-violet)" />
              <circle r="9" fill="#FFFFFF" />
              <circle r="5" fill="#EDE9FE" />
            </g>
            {/* Smaller gold gear */}
            <g transform="translate(82, 76)">
              {[0, 60, 120, 180, 240, 300].map((angle) => (
                <rect
                  key={angle}
                  x="-5"
                  y="-20"
                  width="10"
                  height="10"
                  rx="3"
                  fill="#D97706"
                  transform={`rotate(${angle})`}
                />
              ))}
              <circle r="14" fill="url(#g-gold)" />
              <circle r="5.5" fill="#FFFFFF" />
            </g>
          </g>
        </g>
      )}

      {/* 10. Team & Productivity — Glossy 3D Team Trio */}
      {slug === 'team-productivity' && (
        <g>
          <rect width="120" height="120" fill="#ECFEFF" />
          <circle cx="60" cy="60" r="46" fill="#CFFAFE" />
          <g filter={`url(#sh-${slug})`}>
            {/* Left person */}
            <circle cx="35" cy="48" r="10" fill="#38BDF8" />
            <path d="M18 82 C18 66, 52 66, 52 82 Z" fill="url(#g-cyan)" />
            {/* Right person */}
            <circle cx="85" cy="48" r="10" fill="#F472B6" />
            <path d="M68 82 C68 66, 102 66, 102 82 Z" fill="url(#g-pink)" />
            {/* Center leader */}
            <circle cx="60" cy="39" r="14" fill="url(#g-gold)" />
            <path d="M36 90 C36 66, 84 66, 84 90 Z" fill="url(#g-violet)" />
            {/* Sparkle badge */}
            <circle cx="60" cy="77" r="7" fill="#FFFFFF" opacity="0.9" />
            <path d="M60 73l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#EAB308" />
          </g>
        </g>
      )}

      {/* 11. Business Analytics & Reporting — Glossy 3D Pie & Trend Bars */}
      {slug === 'business-analytics-reporting' && (
        <g>
          <rect width="120" height="120" fill="#FDF4FF" />
          <circle cx="60" cy="60" r="46" fill="#FAE8FF" />
          <g filter={`url(#sh-${slug})`}>
            {/* 3D Pie Chart */}
            <circle cx="48" cy="64" r="28" fill="#9333EA" />
            <path d="M48 64 L48 36 A28 28 0 0 1 76 64 Z" fill="url(#g-gold)" />
            <path d="M48 64 L76 64 A28 28 0 0 1 58 90 Z" fill="url(#g-cyan)" />
            <circle cx="48" cy="64" r="11" fill="#FFFFFF" />
            {/* Detached glossy slice card */}
            <rect x="66" y="24" width="34" height="30" rx="8" fill="url(#g-paper)" />
            <rect x="73" y="42" width="5" height="7" rx="1.5" fill="#C084FC" />
            <rect x="81" y="36" width="5" height="13" rx="1.5" fill="#EC4899" />
            <rect x="89" y="30" width="5" height="19" rx="1.5" fill="#2563EB" />
          </g>
        </g>
      )}

      {/* 12. Customer Service & Support — Glossy 3D Headset & Chat Bubble */}
      {slug === 'customer-service-support' && (
        <g>
          <rect width="120" height="120" fill="#FFF1F2" />
          <circle cx="60" cy="60" r="46" fill="#FFE4E6" />
          <g filter={`url(#sh-${slug})`}>
            {/* Headband */}
            <path d="M30 62 C30 28, 90 28, 90 62" stroke="#1E3A8A" strokeWidth="8" strokeLinecap="round" fill="none" />
            {/* Ear cups */}
            <rect x="20" y="54" width="16" height="28" rx="8" fill="url(#g-rose)" />
            <rect x="84" y="54" width="16" height="28" rx="8" fill="url(#g-rose)" />
            {/* Mic boom */}
            <path d="M90 78 Q82 92 62 90" stroke="#1E3A8A" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <circle cx="59" cy="90" r="5" fill="url(#g-gold)" />
            {/* Heart chat bubble inside */}
            <rect x="43" y="48" width="34" height="25" rx="10" fill="url(#g-paper)" />
            <polygon points="55,73 61,80 65,73" fill="#E2E8F0" />
            <path d="M60 66 C56 63, 52 59.5, 52 56.5 C52 54, 54 52.5, 56 52.5 C57.8 52.5, 59.2 53.5, 60 55 C60.8 53.5, 62.2 52.5, 64 52.5 C66 52.5, 68 54, 68 56.5 C68 59.5, 64 63, 60 66 Z" fill="#F43F5E" />
          </g>
        </g>
      )}

      {/* 13. Legal & Compliance Planning — Glossy 3D Shield & Check */}
      {slug === 'legal-compliance-planning' && (
        <g>
          <rect width="120" height="120" fill="#F1F5F9" />
          <circle cx="60" cy="60" r="46" fill="#E2E8F0" />
          <g filter={`url(#sh-${slug})`}>
            {/* Shield */}
            <path
              d="M60 18 L92 31 V58 C92 79, 76 94, 60 102 C44 94, 28 79, 28 58 V31 Z"
              fill="url(#g-slate)"
            />
            <path
              d="M60 26 L84 36 V57 C84 73, 72 85, 60 92 C48 85, 36 73, 36 57 V36 Z"
              fill="#FFFFFF"
              opacity="0.16"
            />
            {/* Gold seal checkmark */}
            <circle cx="60" cy="59" r="18" fill="url(#g-gold)" />
            <path d="M51 59l6 6 12-13" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        </g>
      )}

      {/* 14. Business Documents & Generators — Glossy 3D PDF Document & Pencil */}
      {slug === 'business-documents-generators' && (
        <g>
          <rect width="120" height="120" fill="#EFF6FF" />
          <circle cx="60" cy="60" r="46" fill="#DBEAFE" />
          <g filter={`url(#sh-${slug})`}>
            {/* Back tilted page */}
            <rect x="28" y="24" width="54" height="68" rx="10" transform="rotate(-6 55 58)" fill="#93C5FD" />
            {/* Front glossy document */}
            <rect x="33" y="22" width="56" height="72" rx="10" fill="url(#g-paper)" />
            <rect x="42" y="34" width="28" height="7" rx="3.5" fill="url(#g-slate)" />
            <rect x="42" y="48" width="38" height="5" rx="2.5" fill="#CBD5E1" />
            <rect x="42" y="59" width="34" height="5" rx="2.5" fill="#CBD5E1" />
            <rect x="42" y="70" width="22" height="5" rx="2.5" fill="#CBD5E1" />
            {/* 3D Pencil */}
            <g transform="translate(80, 62) rotate(36)">
              <rect x="-7" y="-22" width="14" height="36" rx="3" fill="url(#g-gold)" />
              <rect x="-7" y="-26" width="14" height="8" rx="3" fill="#F43F5E" />
              <polygon points="-7,14 7,14 0,27" fill="#FED7AA" />
              <polygon points="-3,21 3,21 0,27" fill="#172554" />
            </g>
          </g>
        </g>
      )}

      {/* 15. Freelancer & Small Business — Glossy 3D Laptop & Coffee Cup */}
      {slug === 'freelancer-small-business-tools' && (
        <g>
          <rect width="120" height="120" fill="#F7FEE7" />
          <circle cx="60" cy="60" r="46" fill="#ECFCCB" />
          <g filter={`url(#sh-${slug})`}>
            {/* Laptop screen */}
            <rect x="24" y="32" width="66" height="44" rx="8" fill="#1E293B" />
            <rect x="29" y="37" width="56" height="34" rx="4" fill="url(#g-lime)" />
            {/* Code/chart bars on screen */}
            <rect x="35" y="44" width="24" height="4.5" rx="2" fill="#FFFFFF" opacity="0.9" />
            <rect x="35" y="53" width="18" height="4" rx="2" fill="#FFFFFF" opacity="0.7" />
            <rect x="62" y="49" width="16" height="16" rx="4" fill="#FFFFFF" opacity="0.9" />
            <path d="M66 57l3 3 5-6" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Laptop base */}
            <path d="M16 76 H98 L92 85 H22 Z" fill="#94A3B8" />
            {/* Coffee cup */}
            <rect x="82" y="64" width="22" height="24" rx="6" fill="url(#g-gold)" />
            <path d="M104 70 C111 70, 111 81, 104 81" stroke="#D97706" strokeWidth="4" fill="none" />
            <path d="M88 58 Q90 52 88 47" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M96 58 Q98 52 96 47" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </g>
        </g>
      )}
    </svg>
  );
};
