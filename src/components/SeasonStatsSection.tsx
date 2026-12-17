import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  SEASON_STATS,
  CAREER_BREAKDOWN_TABLE,
  PLAYER_TRAITS,
} from '../data/aliData';
import {
  IraqLeagueCrestSvg,
  IraqFlagSvg,
  AlQuwaCrestSvg,
} from './FotmobIcons';

type StatsTab = 'detailed' | 'radar' | 'table';

function getRatingColor(rating: number): string {
  if (rating >= 8.5) return 'var(--fm-rating-blue)';
  if (rating >= 7.0) return 'var(--fm-rating-green)';
  if (rating >= 6.0) return 'var(--fm-rating-orange)';
  return 'var(--fm-rating-red)';
}

export const SeasonStatsSection: React.FC = () => {
  const [selectedSeasonId, setSelectedSeasonId] = useState<string>('2024-2025');
  const [activeTab, setActiveTab] = useState<StatsTab>('detailed');
  const [hoveredTrait, setHoveredTrait] = useState<number | null>(null);

  const currentSeason =
    SEASON_STATS.find((s) => s.id === selectedSeasonId) || SEASON_STATS[0];

  // Hexagonal radar chart calculation
  const cx = 150;
  const cy = 135;
  const maxR = 88;
  const levels = [0.25, 0.5, 0.75, 1];
  const traits = PLAYER_TRAITS;

  const getPoint = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / traits.length - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const polygonPoints = traits
    .map((t, i) => {
      const p = getPoint(i, t.score / 100);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div id="stats-section" className="space-y-4">
      {/* 1. Main League Summary Card (Matches FotMob's PlayerCareerMainLeagueSectionCSS) */}
      <section className="fm-card">
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--fm-divider)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {currentSeason.clubType === 'national' ? (
              <IraqFlagSvg className="w-6 h-6 shrink-0" />
            ) : (
              <IraqLeagueCrestSvg className="w-6 h-6 shrink-0" />
            )}
            <h2 className="text-[16px] sm:text-[18px] font-bold text-[var(--fm-text-primary)] truncate">
              {currentSeason.competition}{' '}
              <span className="text-[var(--fm-text-secondary)] font-semibold fm-mono">
                {currentSeason.season}
              </span>
            </h2>
          </div>

          {/* Season Switcher Buttons */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--fm-bg-surface)]">
            {SEASON_STATS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSeasonId(s.id)}
                className={`px-3 py-1.5 text-[12px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedSeasonId === s.id
                    ? 'bg-[var(--fm-bg-card)] text-[var(--fm-text-primary)] shadow-xs'
                    : 'text-[var(--fm-text-secondary)] hover:text-[var(--fm-text-primary)]'
                }`}
              >
                {s.id === 'national-team'
                  ? 'المنتخب'
                  : s.id === 'career-total'
                    ? 'الإجمالي'
                    : s.season}
              </button>
            ))}
          </div>
        </div>

        {/* 5-Column FotMob KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[var(--fm-divider)]">
          <div className="p-4 sm:p-5 flex flex-col items-center justify-center text-center">
            <span
              className="px-2.5 py-0.5 rounded-lg text-[16px] font-bold text-white fm-mono"
              style={{ backgroundColor: getRatingColor(currentSeason.rating) }}
            >
              {currentSeason.rating.toFixed(2)}
            </span>
            <span className="text-[12px] text-[var(--fm-text-secondary)] mt-1.5">
              تقييم FotMob
            </span>
          </div>

          <div className="p-4 sm:p-5 flex flex-col items-center justify-center text-center">
            <span className="text-[20px] font-extrabold text-[var(--fm-text-primary)] fm-mono">
              {currentSeason.goals}
            </span>
            <span className="text-[12px] text-[var(--fm-text-secondary)] mt-1">
              الأهداف
            </span>
          </div>

          <div className="p-4 sm:p-5 flex flex-col items-center justify-center text-center">
            <span className="text-[20px] font-extrabold text-[var(--fm-text-primary)] fm-mono">
              {currentSeason.assists}
            </span>
            <span className="text-[12px] text-[var(--fm-text-secondary)] mt-1">
              تمريرات حاسمة
            </span>
          </div>

          <div className="p-4 sm:p-5 flex flex-col items-center justify-center text-center">
            <span className="text-[20px] font-extrabold text-[var(--fm-text-primary)] fm-mono">
              {currentSeason.matches}
            </span>
            <span className="text-[12px] text-[var(--fm-text-secondary)] mt-1">
              المباريات
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1 p-4 sm:p-5 flex flex-col items-center justify-center text-center">
            <span className="text-[20px] font-extrabold text-[var(--fm-accent)] fm-mono">
              {currentSeason.goalContributionsPer90}
            </span>
            <span className="text-[12px] text-[var(--fm-text-secondary)] mt-1">
              مساهمة / 90 د
            </span>
          </div>
        </div>
      </section>

      {/* 2. Detailed Stats & Tactical Analytics Card (Matches FotMob's PlayerDetailedStatsCSS) */}
      <section className="fm-card">
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--fm-divider)] flex flex-wrap items-center justify-between gap-3">
          {/* Season Dropdown */}
          <div className="relative inline-flex items-center gap-2">
            <AlQuwaCrestSvg className="w-5 h-5 shrink-0" />
            <div className="relative">
              <select
                aria-label="اختر الموسم والبطولة"
                value={selectedSeasonId}
                onChange={(e) => setSelectedSeasonId(e.target.value)}
                className="appearance-none bg-[var(--fm-bg-surface)] hover:bg-[var(--fm-bg-surface-hover)] text-[var(--fm-text-primary)] text-[13px] font-bold rounded-xl pl-8 pr-3.5 py-2 border border-[var(--fm-border)] cursor-pointer focus:outline-none"
              >
                {SEASON_STATS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[var(--fm-text-secondary)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Analytics View Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--fm-bg-surface)]">
            {[
              { id: 'detailed', label: 'إحصائيات الموسم' },
              { id: 'radar', label: 'الرادار الفني' },
              { id: 'table', label: 'سجل المواسم' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as StatsTab)}
                className={`px-3 py-1.5 text-[12px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[var(--fm-bg-card)] text-[var(--fm-text-primary)] shadow-xs'
                    : 'text-[var(--fm-text-secondary)] hover:text-[var(--fm-text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Detailed Percentile Bars */}
        {activeTab === 'detailed' && (
          <div className="p-5 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {currentSeason.categories.map((cat) => (
                <div key={cat.title} className="space-y-4">
                  <h3 className="text-[14px] font-bold text-[var(--fm-text-primary)] pb-2 border-b border-[var(--fm-divider)]">
                    {cat.title}
                  </h3>
                  <div className="space-y-3.5">
                    {cat.items.map((item) => (
                      <div key={item.label} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-[13.5px]">
                          <span className="text-[var(--fm-text-secondary)]">
                            {item.label}
                          </span>
                          <span className="font-bold text-[var(--fm-text-primary)] fm-mono">
                            {item.value}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[var(--fm-bg-surface)] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${item.percentile}%`,
                              backgroundColor:
                                item.percentile >= 88
                                  ? 'var(--fm-accent)'
                                  : 'var(--fm-rating-green)',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--fm-divider)] flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[var(--fm-text-secondary)]">
              <span>
                الدقائق الملعوبة:{' '}
                <strong className="text-[var(--fm-text-primary)] fm-mono">
                  {currentSeason.minutes.toLocaleString('en-US')} دقيقة
                </strong>
              </span>
              <span>
                البطاقات: صفراء{' '}
                <strong className="text-[var(--fm-text-primary)] fm-mono">
                  {currentSeason.yellowCards}
                </strong>{' '}
                · حمراء{' '}
                <strong className="text-[var(--fm-text-primary)] fm-mono">
                  {currentSeason.redCards}
                </strong>
              </span>
            </div>
          </div>
        )}

        {/* Tab 2: Tactical Radar Chart */}
        {activeTab === 'radar' && (
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 items-center">
            <div className="flex justify-center">
              <svg
                viewBox="0 0 300 270"
                className="w-[290px] h-[260px]"
                aria-label="مخطط الرادار الفني لعلي مثنى حسن"
              >
                {/* Concentric Hexagons */}
                {levels.map((lvl) => {
                  const pts = traits
                    .map((_, i) => {
                      const p = getPoint(i, lvl);
                      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                    })
                    .join(' ');
                  return (
                    <polygon
                      key={lvl}
                      points={pts}
                      fill="none"
                      stroke="var(--fm-border)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Axis Lines */}
                {traits.map((_, i) => {
                  const p = getPoint(i, 1);
                  return (
                    <line
                      key={i}
                      x1={cx}
                      y1={cy}
                      x2={p.x}
                      y2={p.y}
                      stroke="var(--fm-border)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Data Polygon */}
                <polygon
                  points={polygonPoints}
                  fill="var(--fm-accent-soft)"
                  stroke="var(--fm-accent)"
                  strokeWidth="2.2"
                />

                {/* Interactive Vertices & Short Labels */}
                {traits.map((t, i) => {
                  const p = getPoint(i, t.score / 100);
                  const lbl = getPoint(i, 1.18);
                  const isHovered = hoveredTrait === i;
                  return (
                    <g
                      key={t.id}
                      onMouseEnter={() => setHoveredTrait(i)}
                      onMouseLeave={() => setHoveredTrait(null)}
                      onClick={() => setHoveredTrait(isHovered ? null : i)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={isHovered ? 6 : 4}
                        fill="var(--fm-accent)"
                      />
                      <text
                        x={lbl.x}
                        y={lbl.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={
                          isHovered
                            ? 'var(--fm-accent)'
                            : 'var(--fm-text-secondary)'
                        }
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="Cairo, sans-serif"
                      >
                        {t.score}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="space-y-3">
              <div className="text-[14px] font-bold text-[var(--fm-text-primary)]">
                مؤشرات المهاجم الشامل (تحليل فني)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {traits.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onMouseEnter={() => setHoveredTrait(idx)}
                    onMouseLeave={() => setHoveredTrait(null)}
                    onClick={() => setHoveredTrait(idx)}
                    className={`text-right p-3 rounded-xl border transition-colors cursor-pointer ${
                      hoveredTrait === idx
                        ? 'bg-[var(--fm-accent-soft)] border-[var(--fm-accent)]'
                        : 'bg-[var(--fm-bg-surface)] border-[var(--fm-border)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-bold text-[var(--fm-text-primary)]">
                        {t.name}
                      </span>
                      <span className="text-[13px] font-bold text-[var(--fm-accent)] fm-mono">
                        {t.score}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[var(--fm-text-secondary)] mt-1 leading-snug">
                      {t.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Season-by-Season Career Table */}
        {activeTab === 'table' && (
          <div className="overflow-x-auto">
            <table className="w-full text-[13.5px] border-collapse">
              <thead>
                <tr className="border-b border-[var(--fm-divider)] text-[var(--fm-text-secondary)] text-[12px]">
                  <th className="py-3 px-5 text-right font-semibold">الموسم</th>
                  <th className="py-3 px-4 text-right font-semibold">الفريق</th>
                  <th className="py-3 px-4 text-center font-semibold">مباريات</th>
                  <th className="py-3 px-4 text-center font-semibold">أهداف</th>
                  <th className="py-3 px-4 text-center font-semibold">صناعة</th>
                  <th className="py-3 px-5 text-left font-semibold">التقييم</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--fm-divider)]">
                {CAREER_BREAKDOWN_TABLE.map((row) => (
                  <tr
                    key={row.season + row.team}
                    className="hover:bg-[var(--fm-bg-surface)] transition-colors"
                  >
                    <td className="py-3.5 px-5 font-semibold text-[var(--fm-text-primary)] fm-mono">
                      {row.season}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2 font-semibold text-[var(--fm-text-primary)]">
                        {row.type === 'national' ? (
                          <IraqFlagSvg className="w-5 h-5 shrink-0" />
                        ) : (
                          <AlQuwaCrestSvg className="w-5 h-5 shrink-0" />
                        )}
                        <span>{row.team}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center fm-mono text-[var(--fm-text-primary)]">
                      {row.matches}
                    </td>
                    <td className="py-3.5 px-4 text-center fm-mono font-bold text-[var(--fm-text-primary)]">
                      {row.goals}
                    </td>
                    <td className="py-3.5 px-4 text-center fm-mono text-[var(--fm-text-primary)]">
                      {row.assists}
                    </td>
                    <td className="py-3.5 px-5 text-left">
                      <span
                        className="inline-block px-2 py-0.5 rounded-md text-[12px] font-bold text-white fm-mono"
                        style={{ backgroundColor: getRatingColor(row.rating) }}
                      >
                        {row.rating.toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[var(--fm-bg-surface)] font-bold text-[var(--fm-text-primary)]">
                  <td className="py-3.5 px-5" colSpan={2}>
                    المجموع الإجمالي
                  </td>
                  <td className="py-3.5 px-4 text-center fm-mono">50</td>
                  <td className="py-3.5 px-4 text-center fm-mono text-[var(--fm-accent)]">
                    23
                  </td>
                  <td className="py-3.5 px-4 text-center fm-mono">14</td>
                  <td className="py-3.5 px-5 text-left fm-mono">7.55</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
