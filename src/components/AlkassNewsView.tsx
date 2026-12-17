import React, { useState } from 'react';
import {
  Share2,
  Bookmark,
  Check,
  Clock,
  ChevronLeft,
  ArrowRight,
  Sun,
  Moon,
  Printer,
} from 'lucide-react';
import {
  PLAYER_PROFILE,
  PLAYER_IMAGE_URL,
  PLAYER_CELEBRATION_IMAGE_URL,
  PLAYER_KOOORA_IMAGE_URL,
  NEWS_ITEMS,
} from '../data/aliData';
import { AlQuwaCrestSvg, IraqFlagSvg } from './FotmobIcons';

interface AlkassNewsViewProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenFotmobProfile: () => void;
  onOpenKoooraNews: () => void;
}

function AlkassLogoSvg({ className = 'h-9 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 190 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="قنوات الكأس الرياضية"
    >
      <rect x="2" y="4" width="36" height="36" rx="8" fill="#5D0E26" stroke="#D4AF37" strokeWidth="1.5" />
      <path
        d="M12 13H28L25.6 22.5C24.8 25.8 22.5 28 20 28C17.5 28 15.2 25.8 14.4 22.5L12 13Z"
        stroke="#D4AF37"
        strokeWidth="2.2"
        fill="none"
      />
      <path d="M20 28V32.5M15 32.5H25" stroke="#D4AF37" strokeWidth="2.2" strokeLinecap="round" />
      <text
        x="48"
        y="22"
        fill="currentColor"
        fontFamily="Cairo, sans-serif"
        fontWeight="800"
        fontSize="17"
      >
        قنوات الكأس
      </text>
      <text
        x="48"
        y="36"
        fill="#E5C158"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="700"
        fontSize="9.5"
        letterSpacing="1.3"
      >
        ALKASS SPORTS
      </text>
    </svg>
  );
}

const ALKASS_GALLERY = [
  {
    id: 'celeb',
    src: PLAYER_CELEBRATION_IMAGE_URL,
    caption: 'علي مثنى حسن بالقميص رقم 4 — قنوات الكأس الرياضية',
  },
  {
    id: 'portrait',
    src: PLAYER_IMAGE_URL,
    caption: 'علي مثنى حسن بقميص المنتخب العراقي رقم 4',
  },
  {
    id: 'duo',
    src: PLAYER_KOOORA_IMAGE_URL,
    caption: 'فرحة علي مثنى حسن مع المنتخب العراقي',
  },
];

export const AlkassNewsView: React.FC<AlkassNewsViewProps> = ({
  theme,
  onToggleTheme,
  onOpenFotmobProfile,
  onOpenKoooraNews,
}) => {
  const [activeNewsId, setActiveNewsId] = useState<string>('alkass-109378');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number>(0);
  const [saved, setSaved] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [heroImgErr, setHeroImgErr] = useState<boolean>(false);

  const activeArticle =
    NEWS_ITEMS.find((n) => n.id === activeNewsId) || NEWS_ITEMS[1];

  const relatedArticles = NEWS_ITEMS.filter((n) => n.id !== activeArticle.id);
  const currentPhoto = ALKASS_GALLERY[selectedPhotoIdx] || ALKASS_GALLERY[0];

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const isDark = theme === 'dark';

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isDark ? 'bg-[#120d10] text-[#f5f2f4]' : 'bg-[#f4f4f6] text-[#1c191a]'
      }`}
    >
      {/* Signature Alkass Deep Maroon Top Header + Gold Hairline Accent */}
      <header className="sticky top-0 z-40 bg-[#7A1232] text-white border-b-2 border-[#C8A24E] shadow-sm">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Alkass Brand */}
          <button
            type="button"
            onClick={() => setActiveNewsId('alkass-109378')}
            className="flex items-center whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 text-white"
          >
            <AlkassLogoSvg className="h-9 w-auto" />
          </button>

          {/* Zone 2: Clean Single-Line Links */}
          <nav
            aria-label="أقسام قنوات الكأس"
            className="hidden md:flex items-center gap-7 text-[14px] font-bold text-white/85"
          >
            <button
              type="button"
              onClick={() => setActiveNewsId('alkass-109378')}
              className="text-[#F3D27A] hover:text-white hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              الأخبار
            </button>
            <button
              type="button"
              onClick={() => setActiveNewsId('n4')}
              className="hover:text-white hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              الكرة العراقية
            </button>
            <button
              type="button"
              onClick={onOpenKoooraNews}
              className="hover:text-white hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              خبر كووورة
            </button>
            <button
              type="button"
              onClick={onOpenFotmobProfile}
              className="hover:text-white hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              إحصائيات اللاعب
            </button>
          </nav>

          {/* Zone 3: Theme & Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="تبديل المظهر"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px]" />
              ) : (
                <Moon className="w-[18px] h-[18px]" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenFotmobProfile}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#C8A24E] hover:bg-[#b58f3d] text-[#1a0b10] text-[13px] font-extrabold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>ملف FotMob</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Maroon Breadcrumb Strip */}
      <div
        className={`border-b ${
          isDark
            ? 'bg-[#1b1216] border-[#322027] text-[#cbbdc3]'
            : 'bg-white border-[#e4e4e7] text-[#52525b]'
        }`}
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#8A1538] dark:text-[#f06b91]">
              قنوات الكأس
            </span>
            <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
            <span>الأخبار</span>
            <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
            <span>{activeArticle.category}</span>
            <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
            <span className="fm-mono font-semibold">#/news/109378</span>
          </div>
          <span className="text-[12px] font-semibold tabular-nums">
            تاريخ النشر: {activeArticle.date}
          </span>
        </div>
      </div>

      {/* Main Two-Column Alkass News Grid */}
      <main className="flex-1 max-w-[1220px] w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_350px] gap-6 items-start">
        {/* Main News Article Column */}
        <article
          className={`rounded-2xl border overflow-hidden ${
            isDark
              ? 'bg-[#1a1216] border-[#322027]'
              : 'bg-white border-[#e4e4e7]'
          }`}
        >
          {/* Article Header */}
          <div
            className={`p-5 sm:p-8 border-b ${
              isDark ? 'border-[#2f1e25]' : 'border-[#efefef]'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-bold mb-3">
              <span className="text-[#8A1538] dark:text-[#f06b91]">
                {activeArticle.source}
              </span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span className="opacity-75">{activeArticle.category}</span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span className="inline-flex items-center gap-1 opacity-75 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#C8A24E]" />
                {activeArticle.date}
              </span>
            </div>

            <h1 className="text-[24px] sm:text-[32px] font-extrabold leading-snug tracking-tight mb-4">
              {activeArticle.title}
            </h1>

            <p
              className={`text-[15.5px] leading-relaxed mb-5 ${
                isDark ? 'text-[#ddd2d6]' : 'text-[#52525b]'
              }`}
            >
              {activeArticle.summary}
            </p>

            {/* Club Info + Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2.5 text-[13px]">
                <AlQuwaCrestSvg className="w-6 h-6" />
                <span className="font-bold">{PLAYER_PROFILE.club}</span>
                <span aria-hidden="true" className="opacity-40">·</span>
                <IraqFlagSvg className="w-5 h-5" />
                <span className="font-bold">العراق</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-[12.5px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-[#2a1b22] hover:bg-[#38232d] text-white'
                      : 'bg-[#f4f4f6] hover:bg-[#e7e7ec] text-[#1c191a]'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#16a34a]" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>مشاركة</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setSaved((p) => !p)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-[12.5px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    saved
                      ? 'bg-[#8A1538] text-white'
                      : isDark
                        ? 'bg-[#2a1b22] hover:bg-[#38232d] text-white'
                        : 'bg-[#f4f4f6] hover:bg-[#e7e7ec] text-[#1c191a]'
                  }`}
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={saved ? 'currentColor' : 'none'}
                  />
                  <span>{saved ? 'محفوظ' : 'حفظ'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  title="طباعة الخبر"
                  aria-label="طباعة الخبر"
                  className={`min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-[#2a1b22] hover:bg-[#38232d] text-white'
                      : 'bg-[#f4f4f6] hover:bg-[#e7e7ec] text-[#1c191a]'
                  }`}
                >
                  <Printer className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Hero News Image + Photo Switcher */}
          <figure className={isDark ? 'bg-[#100a0c]' : 'bg-[#ececef]'}>
            {!heroImgErr ? (
              <img
                src={currentPhoto.src}
                alt={currentPhoto.caption}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgErr(true)}
                className="w-full max-h-[540px] object-cover object-top"
              />
            ) : (
              <div className="h-72 flex items-center justify-center bg-gradient-to-br from-[#8A1538] to-[#3a0817] text-white font-bold">
                علي مثنى حسن · القميص رقم 4
              </div>
            )}
            <figcaption
              className={`px-5 sm:px-8 py-3 text-[12.5px] border-b flex flex-wrap items-center justify-between gap-3 ${
                isDark
                  ? 'text-[#cbbdc3] border-[#2f1e25]'
                  : 'text-[#52525b] border-[#efefef]'
              }`}
            >
              <span>{currentPhoto.caption}</span>
              <div className="flex items-center gap-1.5">
                {ALKASS_GALLERY.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => {
                      setHeroImgErr(false);
                      setSelectedPhotoIdx(idx);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-colors cursor-pointer ${
                      selectedPhotoIdx === idx
                        ? 'bg-[#8A1538] text-white'
                        : isDark
                          ? 'bg-[#2a1b22] text-[#cbbdc3] hover:text-white'
                          : 'bg-[#e4e4e7] text-[#3f3f46] hover:text-black'
                    }`}
                  >
                    صورة {idx + 1}
                  </button>
                ))}
              </div>
            </figcaption>
          </figure>

          {/* Editorial Body */}
          <div className="p-5 sm:p-8 space-y-6 max-w-3xl">
            <div
              className={`space-y-5 text-[16px] leading-[1.9] ${
                isDark ? 'text-[#ece5e8]' : 'text-[#27272a]'
              }`}
            >
              {activeArticle.fullText.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Clean Editorial Quote */}
            <blockquote
              className={`py-5 my-4 border-y text-[16.5px] sm:text-[18px] font-bold leading-relaxed ${
                isDark
                  ? 'border-[#322027] text-white'
                  : 'border-[#e4e4e7] text-[#1c191a]'
              }`}
            >
              «علي مثنى حسن يجمع بين السرعة الانفجارية والذكاء التموضعي والإنهاء
              الدقيق بكلتا القدمين، مع مرونة تكتيكية تتيح له اللعب كرأس حربة صريح
              أو كمهاجم متأخر بالقميص رقم 4.»
            </blockquote>

            {/* 2020 Signing Data Card */}
            <div className="space-y-3">
              <h2 className="text-[17px] font-extrabold text-[#8A1538] dark:text-[#f06b91]">
                بطاقة اللاعب عند نشر الخبر (يونيو 2020)
              </h2>
              <div
                className={`rounded-xl border overflow-hidden ${
                  isDark ? 'border-[#322027]' : 'border-[#e4e4e7]'
                }`}
              >
                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse text-[13.5px] ${
                    isDark ? 'divide-[#2f1e25]' : 'divide-[#e4e4e7]'
                  }`}
                >
                  <div className="p-4 space-y-2.5">
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">الاسم الكامل</span>
                      <span className="font-bold">{PLAYER_PROFILE.nameAr}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">تاريخ الميلاد</span>
                      <span className="font-bold tabular-nums">
                        {PLAYER_PROFILE.birthDateAr} (15 سنة في 2020)
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">الجنسية</span>
                      <span className="font-bold">{PLAYER_PROFILE.nationality}</span>
                    </div>
                  </div>
                  <div className="p-4 space-y-2.5">
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">النادي</span>
                      <span className="font-bold">{PLAYER_PROFILE.club}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">المركز</span>
                      <span className="font-bold">مهاجم (رأس حربة / متأخر)</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">رقم القميص</span>
                      <span className="font-bold fm-mono text-[#8A1538] dark:text-[#f06b91]">
                        #{PLAYER_PROFILE.shirtNumber}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Alkass Sidebar */}
        <aside className="space-y-5">
          {/* Player Profile Card */}
          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1a1216] border-[#322027]'
                : 'bg-white border-[#e4e4e7]'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <img
                src={PLAYER_IMAGE_URL}
                alt={PLAYER_PROFILE.nameAr}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover object-top border-2 border-[#8A1538]"
              />
              <div className="min-w-0">
                <div className="text-[16px] font-extrabold truncate">
                  {PLAYER_PROFILE.nameAr}
                </div>
                <div className="text-[12.5px] opacity-75">
                  {PLAYER_PROFILE.club} · القميص #{PLAYER_PROFILE.shirtNumber}
                </div>
                <div className="text-[12px] text-[#C8A24E] font-bold mt-0.5">
                  {PLAYER_PROFILE.primaryPositionAr}
                </div>
              </div>
            </div>

            <div
              className={`grid grid-cols-3 gap-2 py-3 border-y text-center ${
                isDark ? 'border-[#2f1e25]' : 'border-[#efefef]'
              }`}
            >
              <div>
                <div className="text-[16px] font-extrabold fm-mono">2020</div>
                <div className="text-[11px] opacity-70">انضمام للصقور</div>
              </div>
              <div>
                <div className="text-[16px] font-extrabold fm-mono text-[#8A1538] dark:text-[#f06b91]">
                  #4
                </div>
                <div className="text-[11px] opacity-70">رقم القميص</div>
              </div>
              <div>
                <div className="text-[16px] font-extrabold">مهاجم</div>
                <div className="text-[11px] opacity-70">المركز</div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={onOpenFotmobProfile}
                className="w-full min-h-[40px] px-4 py-2 rounded-xl bg-[#8A1538] hover:bg-[#70102d] text-white text-[13px] font-bold transition-colors cursor-pointer"
              >
                الإحصائيات الحديثة (FotMob)
              </button>
              <button
                type="button"
                onClick={onOpenKoooraNews}
                className={`w-full min-h-[40px] px-4 py-2 rounded-xl text-[13px] font-bold transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#2a1b22] hover:bg-[#38232d] text-white'
                    : 'bg-[#f4f4f6] hover:bg-[#e7e7ec] text-[#1c191a]'
                }`}
              >
                أرشيف كووورة (2022)
              </button>
            </div>
          </div>

          {/* Related Alkass News */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              isDark
                ? 'bg-[#1a1216] border-[#322027]'
                : 'bg-white border-[#e4e4e7]'
            }`}
          >
            <div className="px-5 py-3.5 bg-[#7A1232] text-white flex items-center justify-between border-b-2 border-[#C8A24E]">
              <h2 className="text-[14.5px] font-extrabold">أخبار ذات صلة</h2>
              <span className="text-[11.5px] text-[#F3D27A] font-bold">
                الكرة العراقية
              </span>
            </div>

            <div
              className={`divide-y ${
                isDark ? 'divide-[#2f1e25]' : 'divide-[#efefef]'
              }`}
            >
              {relatedArticles.map((rel, idx) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => {
                    setHeroImgErr(false);
                    setActiveNewsId(rel.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full text-right p-4 transition-colors flex items-start gap-3 cursor-pointer ${
                    isDark ? 'hover:bg-[#25181e]' : 'hover:bg-[#faf8f9]'
                  }`}
                >
                  <span className="text-[15px] font-extrabold text-[#8A1538] dark:text-[#f06b91] fm-mono shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="text-[13.5px] font-bold leading-snug">
                      {rel.title}
                    </div>
                    <div className="text-[11.5px] opacity-70">
                      {rel.source} · {rel.date}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* Deep Maroon Alkass Footer */}
      <footer className="mt-10 bg-[#5D0E26] text-white border-t-2 border-[#C8A24E] py-6 px-4 sm:px-6">
        <div className="max-w-[1220px] mx-auto flex flex-wrap items-center justify-between gap-4 text-[12.5px]">
          <div className="flex items-center gap-3">
            <AlkassLogoSvg className="h-8 w-auto" />
            <span className="text-white/80">· قنوات الكأس الرياضية</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenFotmobProfile}
              className="font-bold text-[#F3D27A] hover:underline cursor-pointer"
            >
              ملف علي مثنى (FotMob)
            </button>
            <button
              type="button"
              onClick={onOpenKoooraNews}
              className="font-bold text-white/90 hover:underline cursor-pointer"
            >
              خبر كووورة
            </button>
            <span className="fm-mono text-white/75">
              تاريخ النشر: 22 يونيو 2020 · alkass.net/#/news/109378
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
