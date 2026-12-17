import React, { useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Target, Sparkles } from 'lucide-react';
import { PLAYER_PROFILE, RECENT_MATCHES } from '../data/aliData';
import { OpponentCrestSvg } from './FotmobIcons';

type MatchFilter = 'all' | 'club' | 'national';

function getRatingBg(rating: number): string {
  if (rating >= 8.5) return 'var(--fm-rating-blue)';
  if (rating >= 7.0) return 'var(--fm-rating-green)';
  if (rating >= 6.0) return 'var(--fm-rating-orange)';
  return 'var(--fm-rating-red)';
}

export const MatchesSection: React.FC = () => {
  const [filter, setFilter] = useState<MatchFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>('m1');

  const matches = RECENT_MATCHES.filter((m) =>
    filter === 'all' ? true : m.teamType === filter
  );

  return (
    <section id="matches-section" className="fm-card">
      {/* Header & Filter */}
      <div className="px-5 sm:px-6 py-4 border-b border-[var(--fm-divider)] flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[16px] sm:text-[18px] font-bold text-[var(--fm-text-primary)]">
          المباريات
        </h2>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--fm-bg-surface)]">
          {[
            { id: 'all', label: 'الكل' },
            { id: 'club', label: 'القوة الجوية' },
            { id: 'national', label: 'المنتخب العراقي' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as MatchFilter)}
              className={`px-3 py-1.5 text-[12px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id
                  ? 'bg-[var(--fm-bg-card)] text-[var(--fm-text-primary)] shadow-xs'
                  : 'text-[var(--fm-text-secondary)] hover:text-[var(--fm-text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Upcoming Fixture Strip */}
      <div className="px-5 sm:px-6 py-3.5 bg-[var(--fm-bg-surface)] border-b border-[var(--fm-divider)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[12.5px] text-[var(--fm-text-secondary)]">
          <Calendar className="w-4 h-4 text-[var(--fm-accent)] shrink-0" />
          <span className="font-semibold text-[var(--fm-text-primary)]">
            المباراة القادمة:
          </span>
          <span>{PLAYER_PROFILE.nextMatch.competition}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{PLAYER_PROFILE.nextMatch.date}</span>
        </div>

        <div className="flex items-center gap-2.5 text-[13.5px] font-bold text-[var(--fm-text-primary)]">
          <span className="flex items-center gap-1.5">
            <OpponentCrestSvg name={PLAYER_PROFILE.nextMatch.homeTeam} className="w-5 h-5" />
            {PLAYER_PROFILE.nextMatch.homeTeam}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[var(--fm-bg-card)] border border-[var(--fm-border)] text-[12px] fm-mono">
            {PLAYER_PROFILE.nextMatch.time}
          </span>
          <span className="flex items-center gap-1.5">
            {PLAYER_PROFILE.nextMatch.awayTeam}
            <OpponentCrestSvg name={PLAYER_PROFILE.nextMatch.awayTeam} className="w-5 h-5" />
          </span>
        </div>
      </div>

      {/* Match Rows */}
      <div className="divide-y divide-[var(--fm-divider)]">
        {matches.map((match) => {
          const isOpen = expandedId === match.id;
          return (
            <div key={match.id}>
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : match.id)}
                className="w-full px-5 sm:px-6 py-3.5 hover:bg-[var(--fm-bg-surface)] transition-colors flex items-center justify-between gap-3 text-right cursor-pointer"
              >
                {/* Date & Competition */}
                <div className="hidden sm:flex flex-col w-36 shrink-0">
                  <span className="text-[12.5px] font-semibold text-[var(--fm-text-primary)] truncate">
                    {match.competition}
                  </span>
                  <span className="text-[11.5px] text-[var(--fm-text-muted)] tabular-nums">
                    {match.date}
                  </span>
                </div>

                {/* Teams & Scoreline */}
                <div className="flex-1 min-w-0 flex items-center justify-center sm:justify-start gap-2.5 text-[13.5px]">
                  <span
                    className={`truncate max-w-[100px] sm:max-w-none ${
                      match.isHome
                        ? 'font-bold text-[var(--fm-text-primary)]'
                        : 'text-[var(--fm-text-secondary)]'
                    }`}
                  >
                    {match.homeTeam}
                  </span>
                  <OpponentCrestSvg name={match.homeTeam} className="w-5 h-5 shrink-0" />
                  <span className="px-2 py-0.5 rounded-md bg-[var(--fm-bg-surface)] text-[var(--fm-text-primary)] font-bold text-[13px] fm-mono shrink-0">
                    {match.homeScore} - {match.awayScore}
                  </span>
                  <OpponentCrestSvg name={match.awayTeam} className="w-5 h-5 shrink-0" />
                  <span
                    className={`truncate max-w-[100px] sm:max-w-none ${
                      !match.isHome
                        ? 'font-bold text-[var(--fm-text-primary)]'
                        : 'text-[var(--fm-text-secondary)]'
                    }`}
                  >
                    {match.awayTeam}
                  </span>
                </div>

                {/* Player Contributions + Rating */}
                <div className="flex items-center gap-3 shrink-0">
                  <div className="hidden md:flex items-center gap-2 text-[12px] text-[var(--fm-text-secondary)] fm-mono">
                    <span>{match.minutes}&apos;</span>
                    {match.goals > 0 && (
                      <span className="inline-flex items-center gap-1 text-[var(--fm-text-primary)] font-semibold">
                        <Target className="w-3.5 h-3.5 text-[var(--fm-accent)]" />
                        {match.goals}
                      </span>
                    )}
                    {match.assists > 0 && (
                      <span className="inline-flex items-center gap-1 text-[var(--fm-text-primary)] font-semibold">
                        <Sparkles className="w-3.5 h-3.5 text-[var(--fm-rating-blue)]" />
                        {match.assists}
                      </span>
                    )}
                  </div>

                  <span
                    className="w-10 text-center py-0.5 rounded-md text-[12.5px] font-bold text-white fm-mono"
                    style={{ backgroundColor: getRatingBg(match.rating) }}
                  >
                    {match.rating.toFixed(1)}
                  </span>

                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[var(--fm-text-muted)]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[var(--fm-text-muted)]" />
                  )}
                </div>
              </button>

              {/* Expandable Match Breakdown */}
              {isOpen && (
                <div className="px-5 sm:px-6 pb-4 pt-2 bg-[var(--fm-bg-surface)] border-t border-[var(--fm-divider)] space-y-3">
                  <p className="text-[13px] text-[var(--fm-text-primary)]">
                    {match.note}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1 text-[12px]">
                    <div>
                      <span className="text-[var(--fm-text-muted)] block">الدقائق</span>
                      <span className="font-bold text-[var(--fm-text-primary)] fm-mono">
                        {match.minutes} دقيقة
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--fm-text-muted)] block">التسديدات على المرمى</span>
                      <span className="font-bold text-[var(--fm-text-primary)] fm-mono">
                        {match.shotsOnTarget}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--fm-text-muted)] block">تمريرات مفتاحية</span>
                      <span className="font-bold text-[var(--fm-text-primary)] fm-mono">
                        {match.keyPasses}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--fm-text-muted)] block">الأهداف المتوقعة (xG)</span>
                      <span className="font-bold text-[var(--fm-text-primary)] fm-mono">
                        {match.xG}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--fm-text-muted)] block">المراوغات الناجحة</span>
                      <span className="font-bold text-[var(--fm-text-primary)] fm-mono">
                        {match.dribbles}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
