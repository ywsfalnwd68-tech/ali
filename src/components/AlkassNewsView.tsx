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
} from 'lucide-react';
import {
  PLAYER_PROFILE,
  PLAYER_IMAGE_URL,
  PLAYER_CELEBRATION_IMAGE_URL,
  CAREER_BREAKDOWN_TABLE,
  NEWS_ITEMS,
} from '../data/aliData';
import { AlQuwaCrestSvg, IraqFlagSvg } from './FotmobIcons';

interface AlkassNewsViewProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenFotmobProfile: () => void;
}

function AlkassLogoSvg({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="قنوات الكأس الرياضية"
    >
      <rect x="2" y="4" width="34" height="34" rx="8" fill="#8A1538" />
      <path
        d="M12 13H26L24 22C23.4 25 21.4 27 19 27C16.6 27 14.6 25 14 22L12 13Z"
        stroke="#E5B94C"
        strokeWidth="2.2"
        fill="none"
      />
      <path d="M19 27V31M14.5 31H23.5" stroke="#E5B94C" strokeWidth="2.2" strokeLinecap="round" />
      <text
        x="45"
        y="21"
        fill="currentColor"
        fontFamily="Cairo, sans-serif"
        fontWeight="800"
        fontSize="16"
      >
        قنوات الكأس
      </text>
      <text
        x="45"
        y="34"
        fill="#C8A24E"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="700"
        fontSize="9.5"
        letterSpacing="1.2"
      >
        ALKASS SPORTS
      </text>
    </svg>
  );
}

export const AlkassNewsView: React.FC<AlkassNewsViewProps> = ({
  theme,
  onToggleTheme,
  onOpenFotmobProfile,
}) => {
  const [activeNewsId, setActiveNewsId] = useState<string>('alkass-109378');
  const [saved, setSaved] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [heroImgErr, setHeroImgErr] = useState<boolean>(false);

  const activeArticle =
    NEWS_ITEMS.find((n) => n.id === activeNewsId) || NEWS_ITEMS[0];

  const relatedArticles = NEWS_ITEMS.filter((n) => n.id !== activeArticle.id);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`min-h-screen flex flex-col ${
        theme === 'dark'
          ? 'bg-[#121214] text-[#f3f4f6]'
          : 'bg-[#f6f6f7] text-[#18181b]'
      }`}
    >
      {/* Alkass Sports Top Header (Clean 3-Zone Contract) */}
      <header
        className={`sticky top-0 z-40 h-[72px] border-b ${
          theme === 'dark'
            ? 'bg-[#18181c] border-[#2a2a32]'
            : 'bg-white border-[#e4e4e7]'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-8">
          {/* Zone 1: Alkass Brand */}
          <button
            type="button"
            onClick={() => setActiveNewsId('alkass-109378')}
            className="flex items-center whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90"
          >
            <AlkassLogoSvg className="h-9 w-auto" />
          </button>

          {/* Zone 2: Clean Single-Line Links */}
          <nav
            aria-label="أقسام الكأس"
            className={`hidden md:flex items-center gap-7 text-[14px] font-bold ${
              theme === 'dark' ? 'text-[#a1a1aa]' : 'text-[#52525b]'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveNewsId('alkass-109378')}
              className="text-[#8A1538] dark:text-[#e14974] hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              الكرة العراقية
            </button>
            <button
              type="button"
              onClick={() => setActiveNewsId('n5')}
              className="hover:text-current hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              المنتخبات
            </button>
            <button
              type="button"
              onClick={() => setActiveNewsId('n3')}
              className="hover:text-current hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              دوري النجوم
            </button>
            <button
              type="button"
              onClick={onOpenFotmobProfile}
              className="hover:text-current hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              ملف اللاعب
            </button>
          </nav>

          {/* Zone 3: Theme + Switch to FotMob */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="تبديل المظهر"
              className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#25252c] hover:bg-[#30303a] text-white'
                  : 'bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#18181b]'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px]" />
              ) : (
                <Moon className="w-[18px] h-[18px]" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenFotmobProfile}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#8A1538] hover:bg-[#70102d] text-white text-[13px] font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>إحصائيات FotMob</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
          </div>
        </div>
      </header>

      {/* Breadcrumb Bar */}
      <div
        className={`max-w-[1200px] w-full mx-auto px-4 sm:px-6 pt-5 pb-2 flex flex-wrap items-center gap-2 text-[12.5px] ${
          theme === 'dark' ? 'text-[#a1a1aa]' : 'text-[#71717a]'
        }`}
      >
        <span>الرئيسية</span>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span>أخبار كرة القدم</span>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="text-[#8A1538] dark:text-[#e14974] font-semibold">
          {activeArticle.category}
        </span>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="fm-mono">#109378</span>
      </div>

      {/* Main Two-Column News Layout */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-4 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
        {/* Article Column */}
        <article
          className={`rounded-2xl border overflow-hidden ${
            theme === 'dark'
              ? 'bg-[#18181c] border-[#2a2a32]'
              : 'bg-white border-[#e4e4e7]'
          }`}
        >
          {/* Article Headline & Meta */}
          <div
            className={`p-5 sm:p-8 border-b ${
              theme === 'dark' ? 'border-[#27272f]' : 'border-[#f1f1f4]'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold mb-3">
              <span className="text-[#8A1538] dark:text-[#e14974]">
                {activeArticle.source}
              </span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span
                className={
                  theme === 'dark' ? 'text-[#a1a1aa]' : 'text-[#71717a]'
                }
              >
                {activeArticle.category}
              </span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span
                className={`inline-flex items-center gap-1 tabular-nums ${
                  theme === 'dark' ? 'text-[#a1a1aa]' : 'text-[#71717a]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {activeArticle.date}
              </span>
            </div>

            <h1 className="text-[24px] sm:text-[32px] font-extrabold leading-snug tracking-tight mb-4">
              {activeArticle.title}
            </h1>

            <p
              className={`text-[15.5px] leading-relaxed mb-5 ${
                theme === 'dark' ? 'text-[#d4d4d8]' : 'text-[#52525b]'
              }`}
            >
              {activeArticle.summary}
            </p>

            {/* Share & Save Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-[13px]">
                <AlQuwaCrestSvg className="w-6 h-6" />
                <span className="font-bold">{PLAYER_PROFILE.club}</span>
                <span aria-hidden="true" className="opacity-40">·</span>
                <IraqFlagSvg className="w-5 h-5" />
                <span className="font-bold">المنتخب العراقي</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-[12.5px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-[#25252c] hover:bg-[#30303a] text-white'
                      : 'bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#18181b]'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#22c55e]" />
                      <span>تم نسخ الرابط</span>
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
                      : theme === 'dark'
                        ? 'bg-[#25252c] hover:bg-[#30303a] text-white'
                        : 'bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#18181b]'
                  }`}
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={saved ? 'currentColor' : 'none'}
                  />
                  <span>{saved ? 'محفوظ' : 'حفظ'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Hero News Image */}
          <figure
            className={
              theme === 'dark' ? 'bg-[#101013]' : 'bg-[#f1f1f4]'
            }
          >
            {!heroImgErr ? (
              <img
                src={
                  activeArticle.id === 'alkass-109378'
                    ? PLAYER_CELEBRATION_IMAGE_URL
                    : PLAYER_IMAGE_URL
                }
                alt="علي مثنى حسن بقميص المنتخب العراقي رقم 4"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgErr(true)}
                className="w-full max-h-[540px] object-cover object-top"
              />
            ) : (
              <div className="h-72 flex items-center justify-center bg-gradient-to-br from-[#8A1538] to-[#1f2937] text-white font-bold">
                علي مثنى حسن · القميص رقم 4
              </div>
            )}
            <figcaption
              className={`px-5 sm:px-8 py-3 text-[12.5px] border-b ${
                theme === 'dark'
                  ? 'text-[#a1a1aa] border-[#27272f]'
                  : 'text-[#71717a] border-[#f1f1f4]'
              }`}
            >
              علي مثنى حسن محتفلاً بقميص المنتخب العراقي رقم 4 بعد تألقه مع «أسود الرافدين» ونادي القوة الجوية.
            </figcaption>
          </figure>

          {/* Editorial Body Prose */}
          <div className="p-5 sm:p-8 space-y-6 max-w-3xl">
            <div
              className={`space-y-5 text-[16px] leading-[1.9] ${
                theme === 'dark' ? 'text-[#e4e4e7]' : 'text-[#27272a]'
              }`}
            >
              {activeArticle.fullText.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Clean Editorial Pull Quote (Hairline Top/Bottom Dividers) */}
            <blockquote
              className={`py-5 my-6 border-y text-[17px] sm:text-[18px] font-bold leading-relaxed ${
                theme === 'dark'
                  ? 'border-[#2d2d36] text-white'
                  : 'border-[#e4e4e7] text-[#18181b]'
              }`}
            >
              «يمثل علي مثنى حسن نموذج المهاجم الشامل في الكرة العراقية؛ بفضل سرعته
              الانفجارية وذكائه التموضعي ودقته في الإنهاء بكلتا القدمين، فضلاً عن
              تصدره تمريرات القوة الجوية الحاسمة.»
            </blockquote>

            {/* Inline Career Statistics Snapshot Table */}
            <div className="space-y-3 pt-2">
              <h2 className="text-[17px] font-extrabold">
                أرقام علي مثنى حسن الرسمية مع القوة الجوية والمنتخب
              </h2>
              <div
                className={`rounded-xl border overflow-x-auto ${
                  theme === 'dark'
                    ? 'border-[#2a2a32]'
                    : 'border-[#e4e4e7]'
                }`}
              >
                <table className="w-full text-[13.5px] border-collapse">
                  <thead>
                    <tr
                      className={
                        theme === 'dark'
                          ? 'bg-[#202026] text-[#a1a1aa]'
                          : 'bg-[#f4f4f5] text-[#52525b]'
                      }
                    >
                      <th className="py-2.5 px-4 text-right font-bold">الموسم</th>
                      <th className="py-2.5 px-4 text-right font-bold">الفريق</th>
                      <th className="py-2.5 px-4 text-center font-bold">المباريات</th>
                      <th className="py-2.5 px-4 text-center font-bold">الأهداف</th>
                      <th className="py-2.5 px-4 text-center font-bold">الصناعة</th>
                    </tr>
                  </thead>
                  <tbody
                    className={`divide-y ${
                      theme === 'dark'
                        ? 'divide-[#27272f]'
                        : 'divide-[#e4e4e7]'
                    }`}
                  >
                    {CAREER_BREAKDOWN_TABLE.map((row) => (
                      <tr key={row.season + row.team}>
                        <td className="py-2.5 px-4 fm-mono font-semibold">
                          {row.season}
                        </td>
                        <td className="py-2.5 px-4 font-bold">{row.team}</td>
                        <td className="py-2.5 px-4 text-center fm-mono">
                          {row.matches}
                        </td>
                        <td className="py-2.5 px-4 text-center fm-mono font-bold text-[#8A1538] dark:text-[#e14974]">
                          {row.goals}
                        </td>
                        <td className="py-2.5 px-4 text-center fm-mono">
                          {row.assists}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr
                      className={`font-extrabold ${
                        theme === 'dark' ? 'bg-[#202026]' : 'bg-[#f4f4f5]'
                      }`}
                    >
                      <td className="py-2.5 px-4" colSpan={2}>
                        المجموع الإجمالي
                      </td>
                      <td className="py-2.5 px-4 text-center fm-mono">50</td>
                      <td className="py-2.5 px-4 text-center fm-mono text-[#8A1538] dark:text-[#e14974]">
                        23
                      </td>
                      <td className="py-2.5 px-4 text-center fm-mono">14</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </article>

        {/* Alkass Sidebar */}
        <aside className="space-y-5">
          {/* Quick Player Profile Card linking to FotMob view */}
          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              theme === 'dark'
                ? 'bg-[#18181c] border-[#2a2a32]'
                : 'bg-white border-[#e4e4e7]'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <img
                src={PLAYER_IMAGE_URL}
                alt={PLAYER_PROFILE.nameAr}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover object-top border border-[#8A1538]"
              />
              <div className="min-w-0">
                <div className="text-[16px] font-extrabold truncate">
                  {PLAYER_PROFILE.nameAr}
                </div>
                <div
                  className={`text-[12.5px] ${
                    theme === 'dark' ? 'text-[#a1a1aa]' : 'text-[#71717a]'
                  }`}
                >
                  {PLAYER_PROFILE.club} · القميص #{PLAYER_PROFILE.shirtNumber}
                </div>
                <div className="text-[12px] text-[#C8A24E] font-bold mt-0.5">
                  {PLAYER_PROFILE.primaryPositionAr}
                </div>
              </div>
            </div>

            <div
              className={`grid grid-cols-3 gap-2 py-3 border-y text-center ${
                theme === 'dark' ? 'border-[#27272f]' : 'border-[#f1f1f4]'
              }`}
            >
              <div>
                <div className="text-[17px] font-extrabold fm-mono">50</div>
                <div className="text-[11px] opacity-70">مباراة</div>
              </div>
              <div>
                <div className="text-[17px] font-extrabold fm-mono text-[#8A1538] dark:text-[#e14974]">
                  23
                </div>
                <div className="text-[11px] opacity-70">هدفاً</div>
              </div>
              <div>
                <div className="text-[17px] font-extrabold fm-mono">14</div>
                <div className="text-[11px] opacity-70">صناعة</div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenFotmobProfile}
              className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#8A1538] hover:bg-[#70102d] text-white text-[13px] font-bold transition-colors cursor-pointer"
            >
              عرض الملف الكامل وإحصائيات FotMob
            </button>
          </div>

          {/* Related Alkass News */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              theme === 'dark'
                ? 'bg-[#18181c] border-[#2a2a32]'
                : 'bg-white border-[#e4e4e7]'
            }`}
          >
            <div
              className={`px-5 py-4 border-b flex items-center justify-between ${
                theme === 'dark' ? 'border-[#27272f]' : 'border-[#f1f1f4]'
              }`}
            >
              <h2 className="text-[15px] font-extrabold">أخبار ذات صلة</h2>
              <span className="text-[11.5px] text-[#C8A24E] font-bold">
                الكرة العراقية
              </span>
            </div>

            <div
              className={`divide-y ${
                theme === 'dark' ? 'divide-[#27272f]' : 'divide-[#f1f1f4]'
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
                    theme === 'dark'
                      ? 'hover:bg-[#202026]'
                      : 'hover:bg-[#f9f9fb]'
                  }`}
                >
                  <span className="text-[15px] font-extrabold text-[#8A1538] dark:text-[#e14974] fm-mono shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="text-[13.5px] font-bold leading-snug">
                      {rel.title}
                    </div>
                    <div
                      className={`text-[11.5px] ${
                        theme === 'dark' ? 'text-[#a1a1aa]' : 'text-[#71717a]'
                      }`}
                    >
                      {rel.source} · {rel.date}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* Alkass Footer */}
      <footer
        className={`mt-10 border-t py-6 px-4 sm:px-6 ${
          theme === 'dark'
            ? 'bg-[#18181c] border-[#2a2a32] text-[#a1a1aa]'
            : 'bg-white border-[#e4e4e7] text-[#71717a]'
        }`}
      >
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-4 text-[12.5px]">
          <div className="flex items-center gap-3">
            <AlkassLogoSvg className="h-7 w-auto" />
            <span>· تغطية الكرة العراقية والدولية</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenFotmobProfile}
              className="font-bold text-[#8A1538] dark:text-[#e14974] hover:underline cursor-pointer"
            >
              الانتقال إلى ملف علي مثنى (FotMob)
            </button>
            <span className="fm-mono">alkass.net · #109378</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
