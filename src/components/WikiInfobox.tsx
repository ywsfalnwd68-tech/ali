import React, { useRef } from 'react';
import { Info, Camera } from 'lucide-react';
import { ARTICLE_IMAGE_URL } from '../data/articleData';
import { IraqFlagIcon } from './WikiIcons';

interface WikiInfoboxProps {
  imageSrc?: string;
  imageCaption?: string;
  onOpenImage: () => void;
  onOpenPreview: (key: string) => void;
  onOpenSource: () => void;
  onUploadPhoto: (dataUrl: string) => void;
}

export const WikiInfobox: React.FC<WikiInfoboxProps> = ({
  imageSrc = ARTICLE_IMAGE_URL,
  imageCaption = 'علي مثنى حسن بقميص المنتخب العراقي رقم 4',
  onOpenImage,
  onOpenPreview,
  onOpenSource,
  onUploadPhoto,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };
  return (
    <table
      className="wiki-infobox w-full sm:w-[290px] sm:float-left sm:mr-5 mb-4 clear-left"
      aria-label="صندوق معلومات سيرة كرة قدم"
    >
      <tbody>
        <tr>
          <th colSpan={3} className="wiki-infobox-title">
            علي مثنى حسن
          </th>
        </tr>

        {/* Player Portrait */}
        <tr>
          <td colSpan={3} className="text-center bg-[var(--wiki-bg-page)] p-2">
            <button
              type="button"
              onClick={onOpenImage}
              className="block mx-auto group cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3366cc]"
              title="اضغط لعرض الصورة بالحجم الكامل"
            >
              <img
                src={imageSrc}
                alt={imageCaption}
                referrerPolicy="no-referrer"
                className="w-[240px] max-w-full h-auto max-h-[320px] object-cover object-top mx-auto border border-[var(--wiki-border-subtle)] group-hover:opacity-95 transition-opacity"
              />
            </button>
            <div className="text-[12px] text-[var(--wiki-text-subtle)] mt-1.5">
              {imageCaption}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label="رفع صورة شخصية لويكيبيديا"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="no-print mt-1.5 inline-flex items-center gap-1 text-[11px] wiki-link cursor-pointer"
            >
              <Camera className="w-3 h-3" />
              <span>تحديث الصورة الشخصية</span>
            </button>
          </td>
        </tr>

        {/* Personal Information */}
        <tr>
          <th colSpan={3} className="wiki-infobox-subheader">
            معلومات شخصية
          </th>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label">
            الاسم الكامل
          </th>
          <td colSpan={2}>علي مثنى حسن</td>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label">
            الميلاد
          </th>
          <td colSpan={2}>
            <button
              type="button"
              onClick={() => onOpenPreview('2 أبريل')}
              className="wiki-link cursor-pointer"
            >
              2 أبريل
            </button>{' '}
            <button
              type="button"
              onClick={() => onOpenPreview('2005')}
              className="wiki-link cursor-pointer"
            >
              2005
            </button>{' '}
            <span className="whitespace-nowrap">(العمر 21 سنة)</span>
            <br />
            <IraqFlagIcon className="w-[21px] h-[14px] ml-1.5" />
            <span>العراق</span>
          </td>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label">
            الجنسية
          </th>
          <td colSpan={2}>
            <IraqFlagIcon className="w-[21px] h-[14px] ml-1.5" />
            <button
              type="button"
              onClick={() => onOpenPreview('عراقيون')}
              className="wiki-link cursor-pointer"
            >
              عراقي
            </button>
          </td>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label">
            مركز اللعب
          </th>
          <td colSpan={2}>
            <button
              type="button"
              onClick={() => onOpenPreview('مهاجم')}
              className="wiki-link cursor-pointer"
            >
              مهاجم
            </button>{' '}
            <span className="text-[11.5px] text-[var(--wiki-text-subtle)]">
              (رأس حربة / مهاجم متأخر)
            </span>
          </td>
        </tr>

        {/* Current Club */}
        <tr>
          <th colSpan={3} className="wiki-infobox-subheader">
            معلومات النادي
          </th>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label">
            النادي الحالي
          </th>
          <td colSpan={2}>
            <button
              type="button"
              onClick={() => onOpenPreview('نادي القوة الجوية')}
              className="wiki-link font-semibold cursor-pointer"
            >
              نادي القوة الجوية
            </button>
          </td>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label">
            الرقم
          </th>
          <td colSpan={2} className="font-bold tabular-nums">
            4
          </td>
        </tr>

        {/* Youth Career */}
        <tr>
          <th colSpan={3} className="wiki-infobox-subheader">
            مسيرة الشباب
          </th>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label tabular-nums">
            2020–2023
          </th>
          <td colSpan={2}>
            <button
              type="button"
              onClick={() => onOpenPreview('نادي القوة الجوية')}
              className="wiki-link cursor-pointer"
            >
              القوة الجوية
            </button>
          </td>
        </tr>

        {/* Senior Career */}
        <tr>
          <th colSpan={3} className="wiki-infobox-subheader">
            المسيرة الاحترافية*
          </th>
        </tr>
        <tr className="text-[11.5px] font-bold text-[var(--wiki-text-subtle)] bg-[var(--wiki-bg-surface)]">
          <td>سنوات</td>
          <td>نادي</td>
          <td className="text-center">مشاركة (أهداف)</td>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label tabular-nums">
            2023–الآن
          </th>
          <td>
            <button
              type="button"
              onClick={() => onOpenPreview('نادي القوة الجوية')}
              className="wiki-link cursor-pointer"
            >
              القوة الجوية
            </button>
          </td>
          <td className="text-center tabular-nums">40 (19)</td>
        </tr>

        {/* National Team */}
        <tr>
          <th colSpan={3} className="wiki-infobox-subheader">
            المنتخب الوطني
          </th>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label tabular-nums">
            2024–الآن
          </th>
          <td>
            <IraqFlagIcon className="w-[18px] h-[12px] ml-1" />
            <button
              type="button"
              onClick={() => onOpenPreview('منتخب العراق لكرة القدم')}
              className="wiki-link cursor-pointer"
            >
              العراق
            </button>
          </td>
          <td className="text-center tabular-nums">10 (4)</td>
        </tr>

        {/* Official Social Profiles */}
        <tr>
          <th colSpan={3} className="wiki-infobox-subheader">
            الحسابات الرسمية
          </th>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label">
            إنستغرام
          </th>
          <td colSpan={2} dir="ltr" className="text-right">
            <a
              href="https://www.instagram.com/v.35c"
              target="_blank"
              rel="noopener noreferrer"
              className="wiki-link"
            >
              @v.35c
            </a>
          </td>
        </tr>
        <tr>
          <th scope="row" className="wiki-infobox-label">
            تيك توك
          </th>
          <td colSpan={2} dir="ltr" className="text-right">
            <a
              href="https://www.tiktok.com/@ali.muthanna3"
              target="_blank"
              rel="noopener noreferrer"
              className="wiki-link"
            >
              @ali.muthanna3
            </a>
          </td>
        </tr>

        {/* Footer note & edit links matching Wikipedia Infobox2 */}
        <tr>
          <td colSpan={3} className="text-[11px] text-[var(--wiki-text-subtle)] text-center">
            * عدد المباريات والأهداف التقديرية في البطولات الرسمية.
          </td>
        </tr>
        <tr>
          <td
            colSpan={3}
            className="text-[11px] border-t-2 border-dotted border-[var(--wiki-border-base)]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[var(--wiki-text-subtle)]">
                <button
                  type="button"
                  onClick={onOpenSource}
                  className="hover:underline cursor-pointer"
                >
                  تعديل مصدري
                </button>
                <span>-</span>
                <button
                  type="button"
                  onClick={onOpenSource}
                  className="hover:underline cursor-pointer"
                >
                  تعديل
                </button>
              </div>
              <button
                type="button"
                onClick={onOpenSource}
                title="طالع توثيق القالب"
                className="text-[#3366cc] hover:opacity-80 cursor-pointer"
              >
                <Info className="w-3.5 h-3.5" />
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  );
};
