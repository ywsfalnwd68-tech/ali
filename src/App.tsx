import React, { useState, useEffect } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { FotmobHeader } from './components/FotmobHeader';
import { PlayerHeroCard } from './components/PlayerHeroCard';
import { SeasonStatsSection } from './components/SeasonStatsSection';
import { MatchesSection } from './components/MatchesSection';
import { NewsAndAboutSection } from './components/NewsAndAboutSection';
import { SidebarColumn } from './components/SidebarColumn';
import { AlkassNewsView } from './components/AlkassNewsView';
import { KoooraNewsView } from './components/KoooraNewsView';
import { FotmobWordmark } from './components/FotmobIcons';
import { PLAYER_IMAGE_URL, PLAYER_PROFILE } from './data/aliData';

export default function App() {
  const [activeView, setActiveView] = useState<'kooora' | 'alkass' | 'fotmob'>('alkass');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('alkass_ali_theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [following, setFollowing] = useState<boolean>(() => {
    try {
      return localStorage.getItem('fotmob_ali_follow') === '1';
    } catch {
      return false;
    }
  });

  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem('wiki_ali_custom_portrait');
    } catch {
      return null;
    }
  });

  const [photoModalOpen, setPhotoModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('alkass_ali_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleToggleFollow = () => {
    setFollowing((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('fotmob_ali_follow', next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleUploadPhoto = (dataUrl: string) => {
    setCustomPhotoUrl(dataUrl);
    try {
      localStorage.setItem('wiki_ali_custom_portrait', dataUrl);
    } catch {
      // ignore storage errors
    }
  };

  const handleResetPhoto = () => {
    setCustomPhotoUrl(null);
    try {
      localStorage.removeItem('wiki_ali_custom_portrait');
    } catch {
      // ignore storage errors
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  if (activeView === 'kooora') {
    return (
      <KoooraNewsView
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenFotmobProfile={() => {
          setActiveView('fotmob');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAlkassNews={() => {
          setActiveView('alkass');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  if (activeView === 'alkass') {
    return (
      <AlkassNewsView
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenFotmobProfile={() => {
          setActiveView('fotmob');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenKoooraNews={() => {
          setActiveView('kooora');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--fm-bg-page)] text-[var(--fm-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:right-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--fm-accent)] focus:text-black focus:font-bold"
      >
        تخطَّ إلى المحتوى الرئيسي
      </a>

      {/* Top Navigation */}
      <FotmobHeader
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onNavigateSection={scrollToSection}
      />

      {/* Breadcrumb Bar + Quick Link to Alkass News */}
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 pt-4 pb-1 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[var(--fm-text-secondary)]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToSection('hero-section')}
            className="hover:text-[var(--fm-text-primary)] cursor-pointer"
          >
            الرئيسية
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => scrollToSection('stats-section')}
            className="hover:text-[var(--fm-text-primary)] cursor-pointer"
          >
            دوري نجوم العراق
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => scrollToSection('career-section')}
            className="hover:text-[var(--fm-text-primary)] cursor-pointer"
          >
            {PLAYER_PROFILE.club}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--fm-text-primary)] font-semibold">
            {PLAYER_PROFILE.nameAr}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              setActiveView('kooora');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-[12.5px] font-bold text-[var(--fm-accent)] hover:underline cursor-pointer"
          >
            خبر كووورة (#736809)
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveView('alkass');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-[12.5px] font-bold text-[var(--fm-accent)] hover:underline cursor-pointer"
          >
            خبر الكأس (#109378)
          </button>
        </div>
      </div>

      {/* Main Two-Column FotMob Layout (848px + 416px proportions) */}
      <main
        id="main-content"
        className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-4 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-4 items-start"
      >
        {/* Primary Column (RTL Right) */}
        <div className="space-y-4 min-w-0">
          <PlayerHeroCard
            following={following}
            onToggleFollow={handleToggleFollow}
            customPhotoUrl={customPhotoUrl}
            onUploadPhoto={handleUploadPhoto}
            onOpenPhotoModal={() => setPhotoModalOpen(true)}
            onSelectClub={() => scrollToSection('career-section')}
          />

          <SeasonStatsSection />

          <MatchesSection />

          <NewsAndAboutSection onJumpToSection={scrollToSection} />
        </div>

        {/* Secondary Sidebar Column (RTL Left) */}
        <SidebarColumn />
      </main>

      {/* Authentic FotMob-style Arabic Footer */}
      <footer className="mt-10 bg-[var(--fm-footer-bg)] border-t border-[var(--fm-border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <FotmobWordmark className="h-5 w-auto text-[var(--fm-text-primary)]" />
            <p className="text-[12.5px] text-[var(--fm-text-secondary)]">
              ملف اللاعب: علي مثنى حسن · مهاجم نادي القوة الجوية ومنتخب العراق (#4)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-semibold text-[var(--fm-text-secondary)]">
            <button
              type="button"
              onClick={() => scrollToSection('stats-section')}
              className="hover:text-[var(--fm-text-primary)] cursor-pointer"
            >
              الإحصائيات
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('matches-section')}
              className="hover:text-[var(--fm-text-primary)] cursor-pointer"
            >
              المباريات
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('career-section')}
              className="hover:text-[var(--fm-text-primary)] cursor-pointer"
            >
              المسيرة
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('trophies-section')}
              className="hover:text-[var(--fm-text-primary)] cursor-pointer"
            >
              الألقاب
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('news-section')}
              className="hover:text-[var(--fm-text-primary)] cursor-pointer"
            >
              الأخبار
            </button>
          </div>
        </div>
        <div className="bg-[var(--fm-footer-bottom)] border-t border-[var(--fm-border)] py-3.5 px-4 sm:px-6">
          <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--fm-text-muted)]">
            <span>بيانات اللاعب محدثة لموسم 2025/2026</span>
            <span className="fm-mono">Ali Muthanna Hassan · #4</span>
          </div>
        </div>
      </footer>

      {/* Fullscreen Photo Viewer Modal */}
      {photoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPhotoModalOpen(false)}
        >
          <div
            className="w-full max-w-md fm-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-[var(--fm-divider)] flex items-center justify-between">
              <span className="text-[14px] font-bold text-[var(--fm-text-primary)]">
                {PLAYER_PROFILE.nameAr} · القميص رقم {PLAYER_PROFILE.shirtNumber}
              </span>
              <div className="flex items-center gap-1.5">
                {customPhotoUrl && (
                  <button
                    type="button"
                    onClick={handleResetPhoto}
                    title="استعادة الصورة الأصلية"
                    className="min-h-[34px] px-2.5 rounded-lg bg-[var(--fm-bg-surface)] text-[12px] font-semibold text-[var(--fm-text-secondary)] hover:text-[var(--fm-text-primary)] flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>الأصلية</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPhotoModalOpen(false)}
                  aria-label="إغلاق"
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg hover:bg-[var(--fm-bg-surface)] text-[var(--fm-text-secondary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-4 flex justify-center bg-[var(--fm-bg-surface)]">
              <img
                src={customPhotoUrl || PLAYER_IMAGE_URL}
                alt="علي مثنى حسن بقميص المنتخب العراقي رقم 4"
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
