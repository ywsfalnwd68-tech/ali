import React, { useState, useRef, useEffect } from 'react';
import { Search, Sun, Moon, X } from 'lucide-react';
import { FotmobWordmark } from './FotmobIcons';
import { SEARCH_ENTITIES } from '../data/aliData';

interface FotmobHeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'hero-section', label: 'نظرة عامة' },
  { id: 'stats-section', label: 'الإحصائيات' },
  { id: 'matches-section', label: 'المباريات' },
  { id: 'career-section', label: 'المسيرة' },
  { id: 'news-section', label: 'الأخبار' },
];

export const FotmobHeader: React.FC<FotmobHeaderProps> = ({
  theme,
  onToggleTheme,
  onNavigateSection,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const filtered = query.trim()
    ? SEARCH_ENTITIES.filter(
        (item) =>
          item.title.includes(query.trim()) ||
          item.subtitle.includes(query.trim())
      )
    : SEARCH_ENTITIES;

  return (
    <>
      <header className="sticky top-0 z-40 h-[72px] bg-[var(--fm-bg-header)] border-b border-[var(--fm-border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero-section"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('hero-section');
            }}
            className="text-[var(--fm-text-primary)] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 flex items-center"
            aria-label="FotMob الرئيسية"
          >
            <FotmobWordmark className="h-[22px] w-auto" />
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center gap-7 text-[14px] font-semibold text-[var(--fm-text-secondary)]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(link.id);
                }}
                className="hover:text-[var(--fm-text-primary)] hover:underline underline-offset-8 decoration-2 decoration-[var(--fm-accent)] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action & Theme Control */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
              title={theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-[var(--fm-bg-surface)] hover:bg-[var(--fm-bg-surface-hover)] text-[var(--fm-text-primary)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--fm-bg-surface)] hover:bg-[var(--fm-bg-surface-hover)] text-[var(--fm-text-primary)] text-[13px] font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 text-[var(--fm-text-secondary)]" />
              <span>بحث</span>
            </button>
          </div>
        </div>
      </header>

      {/* Search Palette Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg fm-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--fm-divider)]">
              <Search className="w-4 h-4 text-[var(--fm-text-secondary)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث في ملف علي مثنى حسن (الإحصائيات، المباريات، الألقاب...)"
                className="w-full bg-transparent text-[14px] text-[var(--fm-text-primary)] placeholder:text-[var(--fm-text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-[var(--fm-bg-surface)] text-[var(--fm-text-secondary)] cursor-pointer"
                aria-label="إغلاق البحث"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-[var(--fm-divider)]">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-[13px] text-[var(--fm-text-secondary)]">
                  لا توجد نتائج مطابقة للبحث «{query}»
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery('');
                      onNavigateSection(item.sectionId);
                    }}
                    className="w-full text-right px-4 py-3 hover:bg-[var(--fm-bg-surface)] transition-colors flex flex-col gap-0.5 cursor-pointer"
                  >
                    <span className="text-[14px] font-bold text-[var(--fm-text-primary)]">
                      {item.title}
                    </span>
                    <span className="text-[12px] text-[var(--fm-text-secondary)]">
                      {item.subtitle}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
