import React from 'react';

export const WikipediaGlobeIcon: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="wikiGlobeGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="55%" stopColor="#e2e5ea" />
        <stop offset="100%" stopColor="#aeb4bc" />
      </radialGradient>
    </defs>
    <circle cx="32" cy="32" r="27" fill="url(#wikiGlobeGrad)" stroke="#8b9198" strokeWidth="1.2" />
    {/* Puzzle piece lines */}
    <path
      d="M12 22c8 3 16 4 20 4s12-1 20-4M10 34c9 3 17 4 22 4s13-1 22-4M15 45c6 2 12 3 17 3s11-1 17-3"
      fill="none"
      stroke="#72777d"
      strokeWidth="0.9"
      opacity="0.7"
    />
    <path
      d="M32 5c-5 8-7 17-7 27s2 19 7 27M32 5c5 8 7 17 7 27s-2 19-7 27M21 8c-7 9-10 18-10 24s3 15 10 24M43 8c7 9 10 18 10 24s-3 15-10 24"
      fill="none"
      stroke="#72777d"
      strokeWidth="0.9"
      opacity="0.65"
    />
    {/* Subtle glyphs on puzzle facets */}
    <text x="32" y="22" textAnchor="middle" fontSize="9" fontWeight="700" fill="#202122" fontFamily="serif">W</text>
    <text x="20" y="32" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#202122" fontFamily="sans-serif">و</text>
    <text x="44" y="32" textAnchor="middle" fontSize="8" fontWeight="700" fill="#202122" fontFamily="serif">Ω</text>
    <text x="32" y="44" textAnchor="middle" fontSize="8" fontWeight="700" fill="#202122" fontFamily="serif">Й</text>
  </svg>
);

export const IraqFlagIcon: React.FC<{ className?: string }> = ({ className = 'w-[22px] h-[15px]' }) => (
  <svg viewBox="0 0 900 600" className={`${className} inline-block border border-[#c8ccd1] align-middle shrink-0`} aria-label="علم العراق">
    <rect width="900" height="200" y="0" fill="#CE1126" />
    <rect width="900" height="200" y="200" fill="#FFFFFF" />
    <rect width="900" height="200" y="400" fill="#000000" />
    <text
      x="450"
      y="335"
      textAnchor="middle"
      fill="#007A3D"
      fontSize="120"
      fontWeight="700"
      fontFamily="Amiri, serif"
    >
      الله أكبر
    </text>
  </svg>
);

export const SemiProtectedPadlockIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-label="مقالة محمية جزئياً">
    <path
      d="M7 10V7a5 5 0 0 1 10 0v3h1.5A1.5 1.5 0 0 1 20 11.5v8A1.5 1.5 0 0 1 18.5 21h-13A1.5 1.5 0 0 1 4 19.5v-8A1.5 1.5 0 0 1 5.5 10H7zm2 0h6V7a3 3 0 0 0-6 0v3z"
      fill="#36c"
    />
    <path d="M10.8 16.8l-2-2 .9-.9 1.1 1.1 2.9-2.9.9.9-3.8 3.8z" fill="#fff" />
  </svg>
);

export const FootballPortalIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#ffffff" stroke="#202122" strokeWidth="1.5" />
    <polygon points="12,7 15.5,9.5 14,13.5 10,13.5 8.5,9.5" fill="#202122" />
    <path d="M12 2v5M21.5 9l-6 .5M18 20l-4-6.5M6 20l4-6.5M2.5 9l6 .5" stroke="#202122" strokeWidth="1.2" />
  </svg>
);

export const BiographyPortalIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="8" r="4" fill="#3366cc" />
    <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="#3366cc" />
  </svg>
);

export const WikimediaBadge: React.FC = () => (
  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--wiki-border-subtle)] bg-[var(--wiki-bg-surface)] rounded-[2px] text-[11px] font-medium text-[var(--wiki-text-subtle)] select-none">
    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
      <circle cx="12" cy="6" r="2.2" fill="#990000" />
      <path d="M6.5 9.5A7.5 7.5 0 0 0 12 20a7.5 7.5 0 0 0 5.5-10.5l-2.3 1.4a5 5 0 0 1-3.2 6.6 5 5 0 0 1-3.2-6.6z" fill="#006699" />
      <path d="M12 9v8" stroke="#339966" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
    <span>Wikimedia Foundation</span>
  </div>
);

export const MediaWikiBadge: React.FC = () => (
  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--wiki-border-subtle)] bg-[var(--wiki-bg-surface)] rounded-[2px] text-[11px] font-medium text-[var(--wiki-text-subtle)] select-none">
    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="#3366cc" strokeWidth="1.6" strokeDasharray="3 1.5" />
      <circle cx="12" cy="12" r="4" fill="#3366cc" opacity="0.25" />
    </svg>
    <span>Powered by MediaWiki</span>
  </div>
);
