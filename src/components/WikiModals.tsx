import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, ChevronRight, ChevronLeft } from 'lucide-react';
import { ARTICLE_IMAGES, WIKITEXT_SOURCE, WIKI_PREVIEWS } from '../data/articleData';
import { WikipediaGlobeIcon } from './WikiIcons';

interface ModalProps {
  onClose: () => void;
  initialIndex?: number;
  customPortraitUrl?: string | null;
}

export const MediaViewerModal: React.FC<ModalProps> = ({
  onClose,
  initialIndex = 0,
  customPortraitUrl,
}) => {
  const [index, setIndex] = useState(initialIndex);
  const current = ARTICLE_IMAGES[index] || ARTICLE_IMAGES[0];
  const currentSrc = index === 0 && customPortraitUrl ? customPortraitUrl : current.src;

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + ARTICLE_IMAGES.length) % ARTICLE_IMAGES.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % ARTICLE_IMAGES.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex flex-col justify-between p-4"
      role="dialog"
      aria-modal="true"
      aria-label="عارض الوسائط"
    >
      <div className="flex items-center justify-between text-white">
        <div className="text-[14px] font-medium">
          ملف: {current.fileName} — ويكيميديا كومنز
          {ARTICLE_IMAGES.length > 1 && ` (${index + 1} / ${ARTICLE_IMAGES.length})`}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-[2px] hover:bg-white/10 text-white cursor-pointer"
          aria-label="إغلاق عارض الصور"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-between gap-4 overflow-hidden py-4">
        {ARTICLE_IMAGES.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            className="p-2.5 rounded-[2px] bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
            aria-label="الصورة السابقة"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        <div className="flex-1 flex items-center justify-center overflow-hidden h-full">
          <img
            src={currentSrc}
            alt={current.caption}
            referrerPolicy="no-referrer"
            className="max-h-[78vh] max-w-full object-contain border border-white/20 shadow-2xl"
          />
        </div>

        {ARTICLE_IMAGES.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            className="p-2.5 rounded-[2px] bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
            aria-label="الصورة التالية"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
      </div>

      <div className="bg-[#181a1c] text-[#eaecf0] border-t border-white/10 px-4 py-3 text-[13px] flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-bold">{current.caption}</span>
          <span className="mx-2 text-[#a2a9b1]">·</span>
          <span className="text-[#a2a9b1]">{current.description}</span>
        </div>
        <div className="text-[12px] text-[#a2a9b1]">
          الترخيص: المشاع الإبداعي CC BY-SA 4.0
        </div>
      </div>
    </div>
  );
};

interface PreviewModalProps {
  previewKey: string;
  onClose: () => void;
}

export const WikiPreviewModal: React.FC<PreviewModalProps> = ({ previewKey, onClose }) => {
  const entry = WIKI_PREVIEWS[previewKey];
  if (!entry) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[var(--wiki-bg-page)] text-[var(--wiki-text-base)] border border-[var(--wiki-border-base)] shadow-xl rounded-[2px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--wiki-bg-surface)] border-b border-[var(--wiki-border-subtle)]">
          <div className="flex items-center gap-2">
            <WikipediaGlobeIcon className="w-5 h-5" />
            <span className="text-[13px] font-semibold text-[var(--wiki-text-subtle)]">
              معاينة مقالة ويكيبيديا
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 hover:bg-[var(--wiki-bg-hover)] rounded-[2px] cursor-pointer"
            aria-label="إغلاق المعاينة"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-2.5">
          <h3 className="wiki-heading-font text-[22px] font-bold text-[var(--wiki-text-heading)] border-b border-[var(--wiki-border-divider)] pb-1">
            {entry.title}
          </h3>
          <div className="text-[12px] text-[var(--wiki-text-subtle)]">{entry.subtitle}</div>
          <p className="text-[14px] leading-relaxed">{entry.summary}</p>
          <div className="pt-2 flex items-center justify-between text-[12px] text-[var(--wiki-text-subtle)] border-t border-[var(--wiki-border-divider)]">
            <span>تصنيف: {entry.category}</span>
            <a
              href={`https://ar.wikipedia.org/wiki/${encodeURIComponent(entry.title.replace(/ /g, '_'))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="wiki-link inline-flex items-center gap-1"
            >
              <span>فتح في ويكيبيديا</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

interface InfoDialogProps {
  type: 'donate' | 'login' | 'about' | 'cite' | 'info' | 'edit';
  onClose: () => void;
}

export const WikiInfoDialog: React.FC<InfoDialogProps> = ({ type, onClose }) => {
  const [copied, setCopied] = useState(false);

  const citationText =
    'المساهمون في ويكيبيديا. "علي مثنى حسن". ويكيبيديا، الموسوعة الحرة. 17 ديسمبر 2026.';

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[var(--wiki-bg-page)] text-[var(--wiki-text-base)] border border-[var(--wiki-border-base)] shadow-xl rounded-[2px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--wiki-bg-surface)] border-b border-[var(--wiki-border-subtle)]">
          <span className="font-bold text-[14px] text-[var(--wiki-text-heading)]">
            {type === 'cite' && 'استشهد بهذه الصفحة — علي مثنى حسن'}
            {type === 'info' && 'معلومات الصفحة — علي مثنى حسن'}
            {type === 'donate' && 'دعم مؤسسة ويكيميديا'}
            {type === 'login' && 'دخول / إنشاء حساب في ويكيبيديا'}
            {type === 'about' && 'حول ويكيبيديا العربية'}
            {type === 'edit' && 'معاينة الكود المصدري (ويكي نص)'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 hover:bg-[var(--wiki-bg-hover)] rounded-[2px] cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 text-[13.5px] space-y-3">
          {type === 'cite' && (
            <>
              <p className="text-[var(--wiki-text-subtle)]">
                يمكنك استخدام الصيغة التالية للاستشهاد بمقالة <b>علي مثنى حسن</b> في الأبحاث والتقارير الرياضية:
              </p>
              <div className="p-3 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-subtle)] rounded-[2px] text-[13px] leading-relaxed">
                {citationText}
              </div>
              <button
                type="button"
                onClick={() => handleCopy(citationText)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#3366cc] text-white rounded-[2px] text-[13px] font-medium hover:bg-[#2a54a8] cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'تم النسخ' : 'نسخ الاستشهاد'}</span>
              </button>
            </>
          )}

          {type === 'info' && (
            <table className="wikitable w-full m-0">
              <tbody>
                <tr>
                  <th>عنوان العرض</th>
                  <td>علي مثنى حسن</td>
                </tr>
                <tr>
                  <th>معرف الصفحة</th>
                  <td className="tabular-nums">10428915</td>
                </tr>
                <tr>
                  <th>عنصر ويكي بيانات</th>
                  <td>Q139842110</td>
                </tr>
                <tr>
                  <th>حماية الصفحة</th>
                  <td>محمية جزئياً (سماح للمحررين المؤكدين)</td>
                </tr>
                <tr>
                  <th>لغة المحتوى</th>
                  <td>ar — العربية</td>
                </tr>
                <tr>
                  <th>تاريخ آخر تعديل</th>
                  <td>17 ديسمبر 2026، الساعة 15:40</td>
                </tr>
              </tbody>
            </table>
          )}

          {type === 'donate' && (
            <>
              <p>
                ويكيبيديا موسوعة حرة مستقلة تستضيفها مؤسسة ويكيميديا غير الربحية وتعتمد على مساهمات القراء والمحررين حول العالم.
              </p>
              <p className="text-[var(--wiki-text-subtle)] text-[12.5px]">
                لا تعرض ويكيبيديا إعلانات تجارية، وتُحفظ جميع المقالات متاحة مجاناً للجميع.
              </p>
            </>
          )}

          {type === 'login' && (
            <>
              <p>
                يمنحك الحساب الشخصي في ويكيبيديا قائمة مراقبة للمقالات المفضلة وإمكانية المساهمة في تحرير الصفحات غير المحمية.
              </p>
              <p className="text-[var(--wiki-text-subtle)] text-[12.5px]">
                ملاحظة: هذه الصفحة محمية جزئياً؛ يمكن للجميع قراءة المقالة وعرض مصدرها وتاريخها بالكامل دون تسجيل الدخول.
              </p>
            </>
          )}

          {type === 'about' && (
            <p>
              ويكيبيديا العربية هي النسخة العربية من موسوعة ويكيبيديا الحرة، انطلقت عام 2003 وتضم أكثر من مليون وربع المليون مقالة محررة وفق معايير الموثوقية والحياد والاستشهاد بالمصادر.
            </p>
          )}

          {type === 'edit' && (
            <>
              <p className="text-[12.5px] text-[var(--wiki-text-subtle)]">
                هذه الصفحة محمية جزئياً. يمكنك مطالعة مصدرها أو نسخه بالكامل:
              </p>
              <pre
                dir="rtl"
                className="wiki-mono text-[12px] p-3 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-subtle)] max-h-64 overflow-y-auto whitespace-pre-wrap leading-relaxed"
              >
                {WIKITEXT_SOURCE}
              </pre>
              <button
                type="button"
                onClick={() => handleCopy(WIKITEXT_SOURCE)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#3366cc] text-white rounded-[2px] text-[13px] font-medium hover:bg-[#2a54a8] cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'تم نسخ المصدر' : 'نسخ كود ويكي'}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
