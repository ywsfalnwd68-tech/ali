import React, { useState } from 'react';
import {
  Share2,
  Bookmark,
  Check,
  Clock,
  ChevronLeft,
  Sun,
  Moon,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import {
  PLAYER_PROFILE,
  PLAYER_IMAGE_URL,
  PLAYER_CELEBRATION_IMAGE_URL,
  PLAYER_KOOORA_IMAGE_URL,
  CAREER_BREAKDOWN_TABLE,
  NEWS_ITEMS,
  TROPHIES,
} from '../data/aliData';
import { AlQuwaCrestSvg, IraqFlagSvg } from './FotmobIcons';

interface KoooraNewsViewProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenFotmobProfile: () => void;
  onOpenAlkassNews: () => void;
}

function KoooraLogoSvg({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 156 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="كووورة"
    >
      <circle cx="20" cy="20" r="15" fill="#007B3E" />
      <circle cx="20" cy="20" r="11" stroke="#FFFFFF" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="20" cy="20" r="4.5" fill="#FFFFFF" />
      <text
        x="43"
        y="25"
        fill="currentColor"
        fontFamily="Cairo, sans-serif"
        fontWeight="800"
        fontSize="20"
      >
        كووورة
      </text>
      <text
        x="110"
        y="25"
        fill="#16A34A"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="700"
        fontSize="10"
      >
        KOOORA
      </text>
    </svg>
  );
}

export const KoooraNewsView: React.FC<KoooraNewsViewProps> = ({
  theme,
  onToggleTheme,
  onOpenFotmobProfile,
  onOpenAlkassNews,
}) => {
  const [activeNewsId, setActiveNewsId] = useState<string>('kooora-736809');
  const [saved, setSaved] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [imgErr, setImgErr] = useState<boolean>(false);

  const activeArticle =
    NEWS_ITEMS.find((n) => n.id === activeNewsId) || NEWS_ITEMS[0];
  const relatedArticles = NEWS_ITEMS.filter((n) => n.id !== activeArticle.id);

  const articleHeroImg =
    activeArticle.id === 'kooora-736809'
      ? PLAYER_KOOORA_IMAGE_URL
      : activeArticle.id === 'alkass-109378'
        ? PLAYER_CELEBRATION_IMAGE_URL
        : PLAYER_IMAGE_URL;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`min-h-screen flex flex-col ${
        theme === 'dark'
          ? 'bg-[#101417] text-[#eef2f5]'
          : 'bg-[#f3f5f7] text-[#1a2024]'
      }`}
    >
      {/* Kooora Top Header (Clean 3-Zone Contract) */}
      <header
        className={`sticky top-0 z-40 h-[72px] border-b ${
          theme === 'dark'
            ? 'bg-[#161c21] border-[#263038]'
            : 'bg-white border-[#e2e6ea]'
        }`}
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-8">
          {/* Zone 1: Kooora Wordmark */}
          <button
            type="button"
            onClick={() => setActiveNewsId('kooora-736809')}
            className="flex items-center whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90"
          >
            <KoooraLogoSvg className="h-9 w-auto" />
          </button>

          {/* Zone 2: Clean Single-Line Links */}
          <nav
            aria-label="أقسام كووورة"
            className={`hidden md:flex items-center gap-7 text-[14px] font-bold ${
              theme === 'dark' ? 'text-[#9aa7b2]' : 'text-[#525e68]'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveNewsId('kooora-736809')}
              className="text-[#007B3E] dark:text-[#34d399] hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              كرة قدم · أخبار
            </button>
            <button
              type="button"
              onClick={() => setActiveNewsId('n3')}
              className="hover:text-current hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              دوري نجوم العراق
            </button>
            <button
              type="button"
              onClick={onOpenAlkassNews}
              className="hover:text-current hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              تقرير الكأس
            </button>
            <button
              type="button"
              onClick={onOpenFotmobProfile}
              className="hover:text-current hover:underline underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer"
            >
              ملف اللاعب
            </button>
          </nav>

          {/* Zone 3: Theme + Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="تبديل المظهر"
              className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#212930] hover:bg-[#2a343d] text-white'
                  : 'bg-[#edf0f3] hover:bg-[#e1e5e9] text-[#1a2024]'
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
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#007B3E] hover:bg-[#006332] text-white text-[13px] font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>ملف FotMob</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div
        className={`max-w-[1220px] w-full mx-auto px-4 sm:px-6 pt-5 pb-2 flex flex-wrap items-center gap-2 text-[12.5px] ${
          theme === 'dark' ? 'text-[#9aa7b2]' : 'text-[#5f6b75]'
        }`}
      >
        <span>كووورة</span>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span>كرة قدم</span>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span>أخبار</span>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="text-[#007B3E] dark:text-[#34d399] font-semibold">
          {PLAYER_PROFILE.nameAr}
        </span>
        <span aria-hidden="true">·</span>
        <span className="fm-mono">#736809</span>
      </div>

      {/* Main Two-Column Article + Sidebar */}
      <main className="flex-1 max-w-[1220px] w-full mx-auto px-4 sm:px-6 py-4 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_350px] gap-6 items-start">
        {/* News Article Column */}
        <article
          className={`rounded-2xl border overflow-hidden ${
            theme === 'dark'
              ? 'bg-[#161c21] border-[#263038]'
              : 'bg-white border-[#e2e6ea]'
          }`}
        >
          {/* Headline & Metadata */}
          <div
            className={`p-5 sm:p-8 border-b ${
              theme === 'dark' ? 'border-[#232d35]' : 'border-[#edf0f3]'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold mb-3">
              <span className="text-[#007B3E] dark:text-[#34d399]">
                {activeArticle.source}
              </span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span
                className={
                  theme === 'dark' ? 'text-[#9aa7b2]' : 'text-[#5f6b75]'
                }
              >
                {activeArticle.category}
              </span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span
                className={`inline-flex items-center gap-1 tabular-nums ${
                  theme === 'dark' ? 'text-[#9aa7b2]' : 'text-[#5f6b75]'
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
                theme === 'dark' ? 'text-[#cbd4dc]' : 'text-[#48535c]'
              }`}
            >
              {activeArticle.summary}
            </p>

            {/* Club/NT Line + Share Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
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
                      ? 'bg-[#212930] hover:bg-[#2a343d] text-white'
                      : 'bg-[#edf0f3] hover:bg-[#e1e5e9] text-[#1a2024]'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#22c55e]" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>مشاركة الخبر</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setSaved((p) => !p)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-[12.5px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    saved
                      ? 'bg-[#007B3E] text-white'
                      : theme === 'dark'
                        ? 'bg-[#212930] hover:bg-[#2a343d] text-white'
                        : 'bg-[#edf0f3] hover:bg-[#e1e5e9] text-[#1a2024]'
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

          {/* Attached Landscape Celebration Photo */}
          <figure className={theme === 'dark' ? 'bg-[#0d1114]' : 'bg-[#eaeef2]'}>
            {!imgErr ? (
              <img
                src={articleHeroImg}
                alt="علي مثنى حسن بقميص المنتخب العراقي رقم 4 محتفلاً مع زميله"
                referrerPolicy="no-referrer"
                onError={() => setImgErr(true)}
                className="w-full max-h-[500px] object-cover object-top"
              />
            ) : (
              <div className="h-72 flex items-center justify-center bg-gradient-to-br from-[#007B3E] to-[#161c21] text-white font-bold">
                علي مثنى حسن · القميص رقم 4
              </div>
            )}
            <figcaption
              className={`px-5 sm:px-8 py-3 text-[12.5px] border-b ${
                theme === 'dark'
                  ? 'text-[#9aa7b2] border-[#232d35]'
                  : 'text-[#5f6b75] border-[#edf0f3]'
              }`}
            >
              علي مثنى حسن (يميناً بالقميص الأبيض رقم 4) خلال احتفاله بانتصار المنتخب العراقي أمام الجماهير.
            </figcaption>
          </figure>

          {/* Article Body */}
          <div className="p-5 sm:p-8 space-y-6 max-w-3xl">
            <div
              className={`space-y-5 text-[16px] leading-[1.9] ${
                theme === 'dark' ? 'text-[#e3e9ee]' : 'text-[#252d34]'
              }`}
            >
              {activeArticle.fullText.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Clean Editorial Highlight Block (Hairline Top/Bottom Dividers) */}
            <blockquote
              className={`py-5 my-4 border-y text-[16.5px] sm:text-[18px] font-bold leading-relaxed ${
                theme === 'dark'
                  ? 'border-[#263038] text-white'
                  : 'border-[#e2e6ea] text-[#1a2024]'
              }`}
            >
              «يجمع علي مثنى حسن بين اللعب كرأس حربة صريح ومهاجم متأخر، ويتميز
              بالسرعة الانفجارية والذكاء التموضعي والإنهاء الدقيق بكلتا القدمين.»
            </blockquote>

            {/* 2022 Player Info Card vs Modern Career Table */}
            {activeArticle.id === 'kooora-736809' ? (
              <div className="space-y-3">
                <h2 className="text-[17px] font-extrabold">
                  بطاقة اللاعب عند التثبيت (سبتمبر 2022)
                </h2>
                <div
                  className={`rounded-xl border overflow-hidden ${
                    theme === 'dark' ? 'border-[#263038]' : 'border-[#e2e6ea]'
                  }`}
                >
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse text-[13.5px] ${
                      theme === 'dark'
                        ? 'divide-[#232d35]'
                        : 'divide-[#e2e6ea]'
                    }`}
                  >
                    <div className="p-4 space-y-2.5">
                      <div className="flex justify-between gap-2">
                        <span className="opacity-70">الاسم الكامل</span>
                        <span className="font-bold">علي مثنى حسن</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="opacity-70">الميلاد (العمر)</span>
                        <span className="font-bold tabular-nums">2 أبريل 2005 (17 سنة)</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="opacity-70">النادي</span>
                        <span className="font-bold">نادي القوة الجوية</span>
                      </div>
                    </div>
                    <div className="p-4 space-y-2.5">
                      <div className="flex justify-between gap-2">
                        <span className="opacity-70">المركز</span>
                        <span className="font-bold">مهاجم (رأس حربة / متأخر)</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="opacity-70">رقم القميص</span>
                        <span className="font-bold fm-mono text-[#007B3E] dark:text-[#34d399]">#4</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="opacity-70">الفئات السنية</span>
                        <span className="font-bold">القوة الجوية (2020–2022)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <h2 className="text-[17px] font-extrabold">إنجازات الفئات العمرية (حتى 2022)</h2>
                  <ul
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13.5px] ${
                      theme === 'dark' ? 'text-[#cbd4dc]' : 'text-[#3f4a53]'
                    }`}
                  >
                    <li
                      className={`p-3 rounded-xl border ${
                        theme === 'dark'
                          ? 'bg-[#1b2228] border-[#263038]'
                          : 'bg-[#f8fafc] border-[#e2e6ea]'
                      }`}
                    >
                      <div className="font-bold">بطولة الفئات العمرية للشباب والناشئين</div>
                      <div className="text-[12px] opacity-75 mt-0.5">
                        منتخب العراق · المركز الأول (2022)
                      </div>
                    </li>
                    <li
                      className={`p-3 rounded-xl border ${
                        theme === 'dark'
                          ? 'bg-[#1b2228] border-[#263038]'
                          : 'bg-[#f8fafc] border-[#e2e6ea]'
                      }`}
                    >
                      <div className="font-bold">هداف البطولات الودية والرسمية</div>
                      <div className="text-[12px] opacity-75 mt-0.5">
                        الفئات السنية · 2021–2022
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  <h2 className="text-[17px] font-extrabold">
                    سجل أرقام علي مثنى حسن (النادي والمنتخب)
                  </h2>
                  <div
                    className={`rounded-xl border overflow-x-auto ${
                      theme === 'dark' ? 'border-[#263038]' : 'border-[#e2e6ea]'
                    }`}
                  >
                    <table className="w-full text-[13.5px] border-collapse">
                      <thead>
                        <tr
                          className={
                            theme === 'dark'
                              ? 'bg-[#1e262d] text-[#9aa7b2]'
                              : 'bg-[#f3f5f7] text-[#525e68]'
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
                            ? 'divide-[#232d35]'
                            : 'divide-[#e2e6ea]'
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
                            <td className="py-2.5 px-4 text-center fm-mono font-bold text-[#007B3E] dark:text-[#34d399]">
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
                            theme === 'dark' ? 'bg-[#1e262d]' : 'bg-[#f3f5f7]'
                          }`}
                        >
                          <td className="py-2.5 px-4" colSpan={2}>
                            المجموع الكلي
                          </td>
                          <td className="py-2.5 px-4 text-center fm-mono">50</td>
                          <td className="py-2.5 px-4 text-center fm-mono text-[#007B3E] dark:text-[#34d399]">
                            23
                          </td>
                          <td className="py-2.5 px-4 text-center fm-mono">14</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>

                {/* Honours Quick List */}
                <div className="space-y-2.5 pt-2">
                  <h2 className="text-[17px] font-extrabold">أبرز البطولات والجوائز</h2>
                  <ul
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13.5px] ${
                      theme === 'dark' ? 'text-[#cbd4dc]' : 'text-[#3f4a53]'
                    }`}
                  >
                    {TROPHIES.slice(0, 6).map((t) => (
                      <li
                        key={t.id}
                        className={`p-3 rounded-xl border ${
                          theme === 'dark'
                            ? 'bg-[#1b2228] border-[#263038]'
                            : 'bg-[#f8fafc] border-[#e2e6ea]'
                        }`}
                      >
                        <div className="font-bold text-[var(--fm-text-primary)]">
                          {t.title}
                        </div>
                        <div className="text-[12px] opacity-75 mt-0.5">
                          {t.team} · {t.years}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </article>

        {/* Kooora Sidebar */}
        <aside className="space-y-5">
          {/* Player Identity Card */}
          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              theme === 'dark'
                ? 'bg-[#161c21] border-[#263038]'
                : 'bg-white border-[#e2e6ea]'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <img
                src={PLAYER_IMAGE_URL}
                alt={PLAYER_PROFILE.nameAr}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover object-top border-2 border-[#007B3E]"
              />
              <div className="min-w-0">
                <div className="text-[16px] font-extrabold truncate">
                  {PLAYER_PROFILE.nameAr}
                </div>
                <div
                  className={`text-[12.5px] ${
                    theme === 'dark' ? 'text-[#9aa7b2]' : 'text-[#5f6b75]'
                  }`}
                >
                  {PLAYER_PROFILE.club} · القميص #{PLAYER_PROFILE.shirtNumber}
                </div>
                <div className="text-[12px] text-[#007B3E] dark:text-[#34d399] font-bold mt-0.5">
                  {PLAYER_PROFILE.birthDateAr} ({PLAYER_PROFILE.age} سنة)
                </div>
              </div>
            </div>

            <div
              className={`grid grid-cols-3 gap-2 py-3 border-y text-center ${
                theme === 'dark' ? 'border-[#232d35]' : 'border-[#edf0f3]'
              }`}
            >
              <div>
                <div className="text-[17px] font-extrabold fm-mono">50</div>
                <div className="text-[11px] opacity-70">مباراة</div>
              </div>
              <div>
                <div className="text-[17px] font-extrabold fm-mono text-[#007B3E] dark:text-[#34d399]">
                  23
                </div>
                <div className="text-[11px] opacity-70">هدفاً</div>
              </div>
              <div>
                <div className="text-[17px] font-extrabold fm-mono">14</div>
                <div className="text-[11px] opacity-70">صناعة</div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={onOpenFotmobProfile}
                className="w-full min-h-[40px] px-4 py-2 rounded-xl bg-[#007B3E] hover:bg-[#006332] text-white text-[13px] font-bold transition-colors cursor-pointer"
              >
                عرض ملف وإحصائيات FotMob
              </button>
              <button
                type="button"
                onClick={onOpenAlkassNews}
                className={`w-full min-h-[40px] px-4 py-2 rounded-xl text-[13px] font-bold transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#212930] hover:bg-[#2a343d] text-white'
                    : 'bg-[#edf0f3] hover:bg-[#e1e5e9] text-[#1a2024]'
                }`}
              >
                عرض خبر قنوات الكأس (#109378)
              </button>
            </div>
          </div>

          {/* Related Kooora News */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              theme === 'dark'
                ? 'bg-[#161c21] border-[#263038]'
                : 'bg-white border-[#e2e6ea]'
            }`}
          >
            <div
              className={`px-5 py-4 border-b flex items-center justify-between ${
                theme === 'dark' ? 'border-[#232d35]' : 'border-[#edf0f3]'
              }`}
            >
              <h2 className="text-[15px] font-extrabold">أخبار متعلقة باللاعب</h2>
              <span className="text-[11.5px] text-[#007B3E] dark:text-[#34d399] font-bold">
                العراق
              </span>
            </div>

            <div
              className={`divide-y ${
                theme === 'dark' ? 'divide-[#232d35]' : 'divide-[#edf0f3]'
              }`}
            >
              {relatedArticles.map((rel, idx) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => {
                    setImgErr(false);
                    setActiveNewsId(rel.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full text-right p-4 transition-colors flex items-start gap-3 cursor-pointer ${
                    theme === 'dark'
                      ? 'hover:bg-[#1e262d]'
                      : 'hover:bg-[#f8fafc]'
                  }`}
                >
                  <span className="text-[15px] font-extrabold text-[#007B3E] dark:text-[#34d399] fm-mono shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="text-[13.5px] font-bold leading-snug">
                      {rel.title}
                    </div>
                    <div
                      className={`text-[11.5px] ${
                        theme === 'dark' ? 'text-[#9aa7b2]' : 'text-[#5f6b75]'
                      }`}
                    >
                      {rel.source} · {rel.date}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Official Social Accounts */}
          <div
            className={`rounded-2xl border p-5 space-y-3 ${
              theme === 'dark'
                ? 'bg-[#161c21] border-[#263038]'
                : 'bg-white border-[#e2e6ea]'
            }`}
          >
            <h3 className="text-[14px] font-extrabold">الحسابات الرسمية للاعب</h3>
            <div className="space-y-2 text-[13px]">
              <a
                href={PLAYER_PROFILE.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:text-[#007B3E] dark:hover:text-[#34d399]"
              >
                <span className="font-semibold">Instagram</span>
                <span className="inline-flex items-center gap-1 fm-mono font-bold" dir="ltr">
                  {PLAYER_PROFILE.socials.instagram}
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
              <a
                href={PLAYER_PROFILE.socials.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:text-[#007B3E] dark:hover:text-[#34d399]"
              >
                <span className="font-semibold">TikTok</span>
                <span className="inline-flex items-center gap-1 fm-mono font-bold" dir="ltr">
                  {PLAYER_PROFILE.socials.tiktok}
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </div>
        </aside>
      </main>

      {/* Kooora Footer */}
      <footer
        className={`mt-10 border-t py-6 px-4 sm:px-6 ${
          theme === 'dark'
            ? 'bg-[#161c21] border-[#263038] text-[#9aa7b2]'
            : 'bg-white border-[#e2e6ea] text-[#5f6b75]'
        }`}
      >
        <div className="max-w-[1220px] mx-auto flex flex-wrap items-center justify-between gap-4 text-[12.5px]">
          <div className="flex items-center gap-3">
            <KoooraLogoSvg className="h-7 w-auto" />
            <span>· أخبار كرة القدم العراقية</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenFotmobProfile}
              className="font-bold text-[#007B3E] dark:text-[#34d399] hover:underline cursor-pointer"
            >
              ملف علي مثنى (FotMob)
            </button>
            <button
              type="button"
              onClick={onOpenAlkassNews}
              className="font-bold hover:underline cursor-pointer"
            >
              خبر الكأس
            </button>
            <span className="fm-mono">نُشر 15 سبتمبر 2022 · kooora.com · #736809</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
