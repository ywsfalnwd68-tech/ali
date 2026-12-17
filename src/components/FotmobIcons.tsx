import React from 'react';

export function FotmobWordmark({ className = 'h-5 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 132 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="FOTMOB"
    >
      <circle cx="11" cy="12" r="9.5" stroke="var(--fm-accent)" strokeWidth="2.4" />
      <path
        d="M11 5.5L14.8 9.2L13.3 14.5H8.7L7.2 9.2L11 5.5Z"
        fill="var(--fm-accent)"
      />
      <text
        x="27"
        y="17.5"
        fill="currentColor"
        fontFamily="Cairo, sans-serif"
        fontWeight="800"
        fontSize="16"
        letterSpacing="1.4"
      >
        FOTMOB
      </text>
    </svg>
  );
}

export function IraqFlagSvg({ className = 'w-4 h-4 rounded-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="علم العراق">
      <clipPath id="iraq-flag-clip">
        <circle cx="12" cy="12" r="11.5" />
      </clipPath>
      <g clipPath="url(#iraq-flag-clip)">
        <rect x="0" y="0" width="24" height="8" fill="#CE1126" />
        <rect x="0" y="8" width="24" height="8" fill="#FFFFFF" />
        <rect x="0" y="16" width="24" height="8" fill="#111111" />
        <text
          x="12"
          y="13.8"
          textAnchor="middle"
          fill="#007A3D"
          fontSize="4.6"
          fontWeight="700"
          fontFamily="Noto Sans Arabic, sans-serif"
        >
          الله أكبر
        </text>
      </g>
      <circle cx="12" cy="12" r="11.5" fill="none" stroke="rgba(128,128,128,0.35)" strokeWidth="1" />
    </svg>
  );
}

export function AlQuwaCrestSvg({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-label="شعار نادي القوة الجوية">
      <path
        d="M16 2L28 6.5V15.5C28 22.8 22.8 28.2 16 30C9.2 28.2 4 22.8 4 15.5V6.5L16 2Z"
        fill="#0A4DA2"
        stroke="#E5B94C"
        strokeWidth="1.6"
      />
      <path
        d="M8.5 11.5L16 8.5L23.5 11.5L21 14.5L16 12.8L11 14.5L8.5 11.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M11.5 17.5L16 15.2L20.5 17.5L18.5 23.5H13.5L11.5 17.5Z"
        fill="#E5B94C"
      />
    </svg>
  );
}

export function IraqLeagueCrestSvg({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-label="دوري نجوم العراق">
      <circle cx="16" cy="16" r="14" fill="#13294B" stroke="#D4AF37" strokeWidth="1.5" />
      <path
        d="M16 6L18.7 12.4L25.5 13L20.3 17.4L21.9 24L16 20.4L10.1 24L11.7 17.4L6.5 13L13.3 12.4L16 6Z"
        fill="#D4AF37"
      />
    </svg>
  );
}

export function OpponentCrestSvg({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  if (name.includes('القوة الجوية')) return <AlQuwaCrestSvg className={className} />;
  if (name.includes('العراق')) return <IraqFlagSvg className={className} />;

  const palette: Record<string, { bg: string; fg: string; letter: string }> = {
    'الشرطة': { bg: '#6C2BD9', fg: '#FFFFFF', letter: 'ش' },
    'أربيل': { bg: '#D97706', fg: '#FFFFFF', letter: 'أ' },
    'الطلبة': { bg: '#1D4ED8', fg: '#FFFFFF', letter: 'ط' },
    'الكرخ': { bg: '#CA8A04', fg: '#111111', letter: 'ك' },
    'الزوراء': { bg: '#EAEAEA', fg: '#111111', letter: 'ز' },
    'الأردن': { bg: '#B91C1C', fg: '#FFFFFF', letter: 'أ' },
    'عمان': { bg: '#DC2626', fg: '#FFFFFF', letter: 'ع' },
  };
  const cfg = palette[name] || { bg: '#374151', fg: '#FFFFFF', letter: name.slice(0, 1) };

  return (
    <svg viewBox="0 0 24 24" className={className} aria-label={name}>
      <circle cx="12" cy="12" r="11" fill={cfg.bg} stroke="rgba(128,128,128,0.35)" strokeWidth="1" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fill={cfg.fg}
        fontSize="10"
        fontWeight="700"
        fontFamily="Cairo, sans-serif"
      >
        {cfg.letter}
      </text>
    </svg>
  );
}
