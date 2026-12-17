import React, { useState } from 'react';
import {
  Trophy,
  Award,
  Check,
  Copy,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from 'lucide-react';
import {
  PLAYER_PROFILE,
  TROPHIES,
  MARKET_VALUE_HISTORY,
  PLAYER_TRAITS,
} from '../data/aliData';
import { AlQuwaCrestSvg, IraqFlagSvg } from './FotmobIcons';

export const SidebarColumn: React.FC = () => {
  const [careerExpanded, setCareerExpanded] = useState(false);
  const [hoveredValueIdx, setHoveredValueIdx] = useState<number>(
    MARKET_VALUE_HISTORY.length - 1
  );
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);

  const teamTrophies = TROPHIES.filter((t) => t.type === 'team');
  const individualAwards = TROPHIES.filter((t) => t.type === 'individual');

  const copyHandle = (handle: string) => {
    navigator.clipboard?.writeText(handle);
    setCopiedHandle(handle);
    setTimeout(() => setCopiedHandle(null), 1800);
  };

  // Market value SVG coordinates
  const svgW = 320;
  const svgH = 110;
  const padX = 20;
  const padY = 16;
  const maxVal = 500;
  const pts = MARKET_VALUE_HISTORY.map((pt, i) => {
    const x =
      padX +
      (i / (MARKET_VALUE_HISTORY.length - 1)) * (svgW - padX * 2);
    const y = svgH - padY - (pt.value / maxVal) * (svgH - padY * 2);
    return { ...pt, x, y };
  });
  const linePath = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${
    svgH - padY
  } L ${pts[0].x.toFixed(1)} ${svgH - padY} Z`;

  const activePoint = pts[hoveredValueIdx] || pts[pts.length - 1];

  return (
    <aside className="space-y-4">
      {/* 1. Career Card (Matches FotMob's PlayerCareerSideSectionCSS) */}
      <section id="career-section" className="fm-card">
        <div className="px-5 py-4 border-b border-[var(--fm-divider)] flex items-center justify-between">
          <h3 className="text-[16px] font-bold text-[var(--fm-text-primary)]">
            المسيرة
          </h3>
          <button
            type="button"
            onClick={() => setCareerExpanded((p) => !p)}
            className="text-[12px] font-semibold text-[var(--fm-accent)] flex items-center gap-1 cursor-pointer"
          >
            <span>{careerExpanded ? 'ملخص' : 'تفاصيل المواسم'}</span>
            {careerExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="divide-y divide-[var(--fm-divider)]">
          {/* Senior Club Career */}
          <div className="p-5 space-y-3">
            <h4 className="text-[12px] font-bold text-[var(--fm-text-muted)]">
              الفريق الأول (المسيرة الاحترافية)
            </h4>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <AlQuwaCrestSvg className="w-7 h-7 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[14px] font-bold text-[var(--fm-text-primary)] truncate">
                    نادي القوة الجوية
                  </div>
                  <div className="text-[12px] text-[var(--fm-text-secondary)] tabular-nums">
                    2023 – الآن
                  </div>
                </div>
              </div>
              <div className="text-left shrink-0">
                <div className="text-[13px] font-bold text-[var(--fm-text-primary)] fm-mono">
                  40 (19)
                </div>
                <div className="text-[11px] text-[var(--fm-text-muted)]">
                  مباراة (هدف)
                </div>
              </div>
            </div>

            {careerExpanded && (
              <div className="pt-2 space-y-2 border-t border-[var(--fm-divider)] text-[12.5px]">
                <div className="flex items-center justify-between text-[var(--fm-text-secondary)]">
                  <span className="fm-mono">2024–2025</span>
                  <span className="fm-mono text-[var(--fm-text-primary)] font-semibold">
                    18 مباراة · 11 هدف · 7 صناعة
                  </span>
                </div>
                <div className="flex items-center justify-between text-[var(--fm-text-secondary)]">
                  <span className="fm-mono">2023–2024</span>
                  <span className="fm-mono text-[var(--fm-text-primary)] font-semibold">
                    22 مباراة · 8 أهداف · 5 صناعة
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Youth Career */}
          <div className="p-5 space-y-3">
            <h4 className="text-[12px] font-bold text-[var(--fm-text-muted)]">
              مسيرة الشباب
            </h4>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <AlQuwaCrestSvg className="w-7 h-7 shrink-0 opacity-85" />
                <div className="min-w-0">
                  <div className="text-[14px] font-bold text-[var(--fm-text-primary)] truncate">
                    أكاديمية القوة الجوية
                  </div>
                  <div className="text-[12px] text-[var(--fm-text-secondary)] tabular-nums">
                    2020 – 2023
                  </div>
                </div>
              </div>
              <span className="text-[12px] text-[var(--fm-text-secondary)] shrink-0">
                الفئات العمرية
              </span>
            </div>
          </div>

          {/* National Team */}
          <div className="p-5 space-y-3">
            <h4 className="text-[12px] font-bold text-[var(--fm-text-muted)]">
              الفريق الوطني
            </h4>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <IraqFlagSvg className="w-7 h-7 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[14px] font-bold text-[var(--fm-text-primary)] truncate">
                    منتخب العراق
                  </div>
                  <div className="text-[12px] text-[var(--fm-text-secondary)] tabular-nums">
                    2024 – الآن
                  </div>
                </div>
              </div>
              <div className="text-left shrink-0">
                <div className="text-[13px] font-bold text-[var(--fm-text-primary)] fm-mono">
                  10 (4)
                </div>
                <div className="text-[11px] text-[var(--fm-text-muted)]">
                  مباراة (هدف)
                </div>
              </div>
            </div>

            {careerExpanded && (
              <div className="pt-2 border-t border-[var(--fm-divider)] text-[12px] text-[var(--fm-text-secondary)] flex items-center justify-between">
                <span>منتخبات الفئات العمرية</span>
                <span className="text-[var(--fm-text-primary)] font-semibold">
                  المركز الأول · هداف البطولة
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Market Value Card */}
      <section className="fm-card">
        <div className="px-5 py-4 border-b border-[var(--fm-divider)] flex items-center justify-between">
          <div>
            <h3 className="text-[16px] font-bold text-[var(--fm-text-primary)]">
              القيمة السوقية
            </h3>
            <div className="text-[12px] text-[var(--fm-text-secondary)]">
              تطور القيمة التقديرية
            </div>
          </div>
          <div className="text-left">
            <div className="text-[18px] font-extrabold text-[var(--fm-accent)] tabular-nums">
              {activePoint.label}
            </div>
            <div className="text-[11.5px] text-[var(--fm-text-muted)]">
              {activePoint.date}
            </div>
          </div>
        </div>

        <div className="p-4">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-28 overflow-visible"
            aria-label="منحنى القيمة السوقية"
          >
            <defs>
              <linearGradient id="mvAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--fm-accent)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--fm-accent)" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            <path d={areaPath} fill="url(#mvAreaGrad)" />
            <path
              d={linePath}
              fill="none"
              stroke="var(--fm-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {pts.map((p, idx) => (
              <g
                key={p.date}
                onMouseEnter={() => setHoveredValueIdx(idx)}
                onClick={() => setHoveredValueIdx(idx)}
                className="cursor-pointer"
              >
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={hoveredValueIdx === idx ? 5.5 : 3.5}
                  fill="var(--fm-bg-card)"
                  stroke="var(--fm-accent)"
                  strokeWidth="2.5"
                />
              </g>
            ))}
          </svg>
          <p className="text-[12px] text-[var(--fm-text-secondary)] text-center mt-1">
            {activePoint.note}
          </p>
        </div>
      </section>

      {/* 3. Trophies & Individual Honours */}
      <section id="trophies-section" className="fm-card">
        <div className="px-5 py-4 border-b border-[var(--fm-divider)]">
          <h3 className="text-[16px] font-bold text-[var(--fm-text-primary)]">
            الألقاب والجوائز
          </h3>
        </div>

        <div className="p-5 space-y-5">
          {/* Team Trophies */}
          <div className="space-y-3">
            <div className="text-[12px] font-bold text-[var(--fm-text-muted)]">
              الإنجازات الجماعية
            </div>
            <div className="space-y-3">
              {teamTrophies.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--fm-bg-surface)] flex items-center justify-center shrink-0 text-[#eab308]">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] font-bold text-[var(--fm-text-primary)] leading-snug">
                      {item.title}
                    </div>
                    <div className="text-[12px] text-[var(--fm-text-secondary)]">
                      {item.team} · {item.years}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Individual Awards */}
          <div className="pt-4 border-t border-[var(--fm-divider)] space-y-3">
            <div className="text-[12px] font-bold text-[var(--fm-text-muted)]">
              الإنجازات الفردية
            </div>
            <div className="space-y-3">
              {individualAwards.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--fm-accent-soft)] flex items-center justify-center shrink-0 text-[var(--fm-accent)]">
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] font-bold text-[var(--fm-text-primary)] leading-snug">
                      {item.title}
                    </div>
                    <div className="text-[12px] text-[var(--fm-text-secondary)]">
                      {item.team} · {item.years}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Playing Style & Traits Summary */}
      <section id="traits-section" className="fm-card">
        <div className="px-5 py-4 border-b border-[var(--fm-divider)]">
          <h3 className="text-[16px] font-bold text-[var(--fm-text-primary)]">
            أسلوب اللعب (مهاجم شامل)
          </h3>
        </div>
        <div className="p-5 space-y-3">
          {PLAYER_TRAITS.slice(0, 4).map((trait) => (
            <div key={trait.id} className="space-y-1">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-bold text-[var(--fm-text-primary)]">
                  {trait.name}
                </span>
                <span className="font-bold text-[var(--fm-accent)] fm-mono">
                  {trait.score}/100
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--fm-bg-surface)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--fm-accent)]"
                  style={{ width: `${trait.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Official Accounts */}
      <section className="fm-card">
        <div className="px-5 py-4 border-b border-[var(--fm-divider)]">
          <h3 className="text-[16px] font-bold text-[var(--fm-text-primary)]">
            الحسابات الرسمية
          </h3>
        </div>
        <div className="p-4 space-y-2.5">
          {[
            {
              platform: 'إنستغرام (Instagram)',
              handle: PLAYER_PROFILE.socials.instagram,
              url: PLAYER_PROFILE.socials.instagramUrl,
            },
            {
              platform: 'تيك توك (TikTok)',
              handle: PLAYER_PROFILE.socials.tiktok,
              url: PLAYER_PROFILE.socials.tiktokUrl,
            },
          ].map((acc) => (
            <div
              key={acc.platform}
              className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[var(--fm-bg-surface)]"
            >
              <div className="min-w-0">
                <div className="text-[12px] text-[var(--fm-text-secondary)]">
                  {acc.platform}
                </div>
                <a
                  href={acc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[14px] font-bold text-[var(--fm-text-primary)] hover:text-[var(--fm-accent)] fm-mono"
                  dir="ltr"
                >
                  <span>{acc.handle}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyHandle(acc.handle)}
                aria-label={`نسخ حساب ${acc.handle}`}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg bg-[var(--fm-bg-card)] border border-[var(--fm-border)] text-[var(--fm-text-secondary)] hover:text-[var(--fm-text-primary)] cursor-pointer"
              >
                {copiedHandle === acc.handle ? (
                  <Check className="w-4 h-4 text-[var(--fm-accent)]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
};
