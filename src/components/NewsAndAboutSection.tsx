import React, { useState } from 'react';
import { X, Newspaper } from 'lucide-react';
import {
  NEWS_ITEMS,
  PLAYER_PROFILE,
  IRAQ_NT_TEAMMATES,
  NewsItem,
} from '../data/aliData';

interface NewsAndAboutSectionProps {
  onJumpToSection: (sectionId: string) => void;
}

export const NewsAndAboutSection: React.FC<NewsAndAboutSectionProps> = ({
  onJumpToSection,
}) => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [aboutExpanded, setAboutExpanded] = useState<boolean>(false);

  return (
    <>
      {/* 1. News & Reports Card */}
      <section id="news-section" className="fm-card">
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--fm-divider)] flex items-center justify-between">
          <h2 className="text-[16px] sm:text-[18px] font-bold text-[var(--fm-text-primary)]">
            الأخبار والتقارير
          </h2>
          <span className="text-[12px] text-[var(--fm-text-muted)]">
            {NEWS_ITEMS.length} تقارير موثقة
          </span>
        </div>

        <div className="divide-y divide-[var(--fm-divider)]">
          {NEWS_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedNews(item)}
              className="w-full text-right px-5 sm:px-6 py-4 hover:bg-[var(--fm-bg-surface)] transition-colors flex items-start justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-1.5 min-w-0 flex-1">
                <h3 className="text-[14.5px] font-bold text-[var(--fm-text-primary)] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[12.5px] text-[var(--fm-text-secondary)] line-clamp-2">
                  {item.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--fm-text-muted)] pt-0.5">
                  <span className="text-[var(--fm-accent)] font-semibold">
                    {item.source}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.readTime}</span>
                </div>
              </div>

              <div className="hidden sm:flex w-20 h-16 rounded-xl bg-[var(--fm-bg-surface)] border border-[var(--fm-border)] shrink-0 items-center justify-center text-[var(--fm-text-muted)]">
                <Newspaper className="w-6 h-6" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. FotMob-style "About" Section with Expand/Collapse */}
      <section className="fm-card">
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--fm-divider)]">
          <h2 className="text-[16px] sm:text-[18px] font-bold text-[var(--fm-text-primary)]">
            حول {PLAYER_PROFILE.nameAr}
          </h2>
        </div>

        <div className="p-5 sm:p-6 space-y-3 text-[14px] text-[var(--fm-text-secondary)] leading-relaxed">
          <p>
            <strong className="text-[var(--fm-text-primary)]">
              {PLAYER_PROFILE.nameAr}
            </strong>{' '}
            ({PLAYER_PROFILE.nameEn}) هو لاعب كرة قدم{' '}
            <button
              type="button"
              onClick={() => onJumpToSection('career-section')}
              className="text-[var(--fm-accent)] hover:underline font-semibold cursor-pointer"
            >
              عراقي
            </button>{' '}
            محترف يبلغ من العمر {PLAYER_PROFILE.age} عاماً (وُلد في{' '}
            {PLAYER_PROFILE.birthDateAr})، ويلعب في مركز{' '}
            <strong className="text-[var(--fm-text-primary)]">
              المهاجم (رأس حربة / مهاجم متأخر)
            </strong>{' '}
            لصالح{' '}
            <button
              type="button"
              onClick={() => onJumpToSection('career-section')}
              className="text-[var(--fm-accent)] hover:underline font-semibold cursor-pointer"
            >
              نادي القوة الجوية
            </button>{' '}
            و{' '}
            <button
              type="button"
              onClick={() => onJumpToSection('matches-section')}
              className="text-[var(--fm-accent)] hover:underline font-semibold cursor-pointer"
            >
              المنتخب العراقي
            </button>
            ، مرتدياً القميص رقم 4.
          </p>

          <p>
            تدرج علي في أكاديمية القوة الجوية (2020–2023) قبل تصعيده إلى الفريق الأول
            عام 2023، حيث خاض 40 مباراة رسمية سجل خلالها 19 هدفاً وصنع 12 تمريرة
            حاسمة في الدوري العراقي، وحصد جائزة أفضل لاعب شاب في موسم 2024–2025، كما
            تصدر قائمة التمريرات الحاسمة لنادي القوة الجوية لعام 2025.
          </p>

          {aboutExpanded && (
            <>
              <p>
                على الصعيد الدولي، مثّل علي مثنى حسن المنتخبات العراقية في الفئات
                العمرية (الشباب والناشئين) وحقق معها المركز الأول ولقب الهداف في عدة
                بطولات، وصولاً إلى المنتخب الوطني الأول عام 2024 حيث شارك في 10 مباريات
                وسجل 4 أهداف وصنع هدفين.
              </p>

              <p>
                يُصنف علي كمهاجم شامل يتميز بالسرعة الانفجارية في المساحات الضيقة،
                الذكاء التموضعي، والإنهاء الدقيق بكلتا القدمين مع إجادة التعامل مع الكرات
                العرضية والتحول السريع من الحالة الدفاعية إلى الهجومية.
              </p>

              <p>
                تضم قائمة زملائه في{' '}
                <strong className="text-[var(--fm-text-primary)]">
                  منتخب العراق
                </strong>{' '}
                كلاً من:{' '}
                {IRAQ_NT_TEAMMATES.map((mate, idx) => (
                  <React.Fragment key={mate}>
                    <span className="text-[var(--fm-text-primary)] font-medium">
                      {mate}
                    </span>
                    {idx < IRAQ_NT_TEAMMATES.length - 1 ? '، ' : '.'}
                  </React.Fragment>
                ))}
              </p>
            </>
          )}

          <button
            type="button"
            onClick={() => setAboutExpanded((prev) => !prev)}
            className="pt-1 text-[13.5px] font-bold text-[var(--fm-accent)] hover:underline cursor-pointer"
          >
            {aboutExpanded ? 'عرض أقل' : 'توسيع'}
          </button>
        </div>
      </section>

      {/* News Article Reader Modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="w-full max-w-xl fm-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[var(--fm-divider)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[12.5px] text-[var(--fm-text-secondary)]">
                <span className="font-bold text-[var(--fm-accent)]">
                  {selectedNews.source}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedNews.date}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-[var(--fm-bg-surface)] text-[var(--fm-text-secondary)] cursor-pointer"
                aria-label="إغلاق الخبر"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <h3 className="text-[18px] font-extrabold text-[var(--fm-text-primary)] leading-snug">
                {selectedNews.title}
              </h3>
              <div className="space-y-3 text-[14.5px] text-[var(--fm-text-secondary)] leading-relaxed">
                {selectedNews.fullText.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
