import React, { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { CITATIONS } from '../data/articleData';
import { WikiInfobox } from './WikiInfobox';
import { BiographyPortalIcon, FootballPortalIcon, IraqFlagIcon } from './WikiIcons';

interface WikiArticleContentProps {
  customPortraitUrl?: string | null;
  onUploadPhoto: (dataUrl: string) => void;
  onOpenImage: (index?: number) => void;
  onOpenPreview: (key: string) => void;
  onOpenSource: () => void;
  onSwitchTab: (tab: 'source' | 'history' | 'talk') => void;
  fontSizeClass: string;
}

export const WikiArticleContent: React.FC<WikiArticleContentProps> = ({
  customPortraitUrl,
  onUploadPhoto,
  onOpenImage,
  onOpenPreview,
  onOpenSource,
  onSwitchTab,
  fontSizeClass,
}) => {
  const [navboxExpanded, setNavboxExpanded] = useState(false);

  const LinkBtn: React.FC<{ term: string; children: React.ReactNode }> = ({ term, children }) => (
    <button
      type="button"
      onClick={() => onOpenPreview(term)}
      className="wiki-link inline cursor-pointer text-right font-normal"
    >
      {children}
    </button>
  );

  const CiteSup: React.FC<{ num: number; refId: string }> = ({ num, refId }) => (
    <sup id={refId} className="text-[75%] leading-none mx-[1px]">
      <a href={`#cite_note-${num}`} className="wiki-link">
        [{num}]
      </a>
    </sup>
  );

  return (
    <div className={`mw-parser-output ${fontSizeClass} leading-[1.7] text-[var(--wiki-text-base)]`}>
      {/* Infobox floated left in RTL */}
      <WikiInfobox
        imageSrc={customPortraitUrl || undefined}
        onOpenImage={() => onOpenImage(0)}
        onOpenPreview={onOpenPreview}
        onOpenSource={onOpenSource}
        onUploadPhoto={onUploadPhoto}
      />

      {/* Lead Section */}
      <section id="intro" aria-label="المقدمة">
        <p className="mb-4">
          <b className="font-bold">عَلِيُّ مُثَنَّى حَسَن</b> (
          <LinkBtn term="الإنجليزية">بالإنجليزية</LinkBtn>: <span dir="ltr">Ali Muthanna Hassan</span>)؛ وُلد في{' '}
          <LinkBtn term="2 أبريل">2 أبريل</LinkBtn> <LinkBtn term="2005">2005</LinkBtn>، هو لاعب كرة قدم{' '}
          <LinkBtn term="عراقيون">عراقي</LinkBtn> محترف يلعب في مركز{' '}
          <LinkBtn term="مهاجم">الهجوم</LinkBtn> لنادي{' '}
          <LinkBtn term="نادي القوة الجوية">القوة الجوية</LinkBtn> و
          <LinkBtn term="منتخب العراق لكرة القدم">المنتخب العراقي</LinkBtn>. يُعد أحد أبرز المواهب الشابة في الكرة العراقية، ويتميز بمرونة تكتيكية عالية تسمح له باللعب ك
          <LinkBtn term="رأس حربة">رأس حربة</LinkBtn> صريح أو كمهاجم متأخر، ويرتدي القميص رقم 4.
          <CiteSup num={1} refId="cite_ref-1-0" />
          <CiteSup num={2} refId="cite_ref-2-0" />
        </p>
      </section>

      {/* Section 1: السيرة المهنية */}
      <section id="career" aria-labelledby="heading-career" className="mt-6">
        <div className="border-b border-[var(--wiki-border-base)] pb-1 mb-3 flex items-baseline justify-between">
          <h2 id="heading-career" className="wiki-heading-font text-[1.55em] font-normal text-[var(--wiki-text-heading)] m-0">
            السيرة المهنية
          </h2>
          <span className="text-[12px] text-[var(--wiki-text-subtle)] no-print">
            [<button type="button" onClick={onOpenSource} className="wiki-link cursor-pointer">عدل</button>]
          </span>
        </div>

        <section id="al-quwa-al-jawiya" aria-labelledby="heading-al-quwa" className="mt-4">
          <h3 id="heading-al-quwa" className="text-[1.18em] font-bold text-[var(--wiki-text-heading)] mb-2">
            البدايات ونادي القوة الجوية
          </h3>
          <p className="mb-3.5">
            بدأ علي مسيرته في صفوف <LinkBtn term="نادي القوة الجوية">نادي القوة الجوية</LinkBtn>، حيث تدرج في الفئات العمرية وصولاً إلى الفريق الأول. وبفضل رؤيته الثاقبة للملعب وتحركاته الذكية، استطاع حجز مكانة أساسية في تشكيلة «الصقور»، حيث ساهم في قيادة الفريق لتحقيق عدة ألقاب محلية، متميزاً بقدرته على تحويل مجرى المباريات بلمسة واحدة.
            <CiteSup num={1} refId="cite_ref-1-1" />
          </p>
        </section>

        <section id="international-career" aria-labelledby="heading-international" className="mt-4">
          <h3 id="heading-international" className="text-[1.18em] font-bold text-[var(--wiki-text-heading)] mb-2">
            المسيرة الدولية
          </h3>

          <p className="mb-3.5">
            استُدعي علي لتمثيل <LinkBtn term="منتخب العراق لكرة القدم">المنتخب العراقي</LinkBtn> في عدة فئات عمرية، وصولاً إلى المنتخب الوطني الأول. تميزت مشاركاته الدولية بالقدرة على التكيف مع مختلف أساليب اللعب، مما جعله خياراً استراتيجياً للمدربين بفضل سرعته في التحول من الحالة الدفاعية إلى الهجومية.
            <CiteSup num={3} refId="cite_ref-3-0" />
            <CiteSup num={6} refId="cite_ref-6-0" />
          </p>
        </section>
      </section>

      {/* Section 2: أسلوب اللعب */}
      <section id="playing-style" aria-labelledby="heading-style" className="mt-6">
        <div className="border-b border-[var(--wiki-border-base)] pb-1 mb-3 flex items-baseline justify-between">
          <h2 id="heading-style" className="wiki-heading-font text-[1.55em] font-normal text-[var(--wiki-text-heading)] m-0">
            أسلوب اللعب
          </h2>
          <span className="text-[12px] text-[var(--wiki-text-subtle)] no-print">
            [<button type="button" onClick={onOpenSource} className="wiki-link cursor-pointer">عدل</button>]
          </span>
        </div>

        <p className="mb-2.5">
          يُصنف علي كمهاجم «شامل»؛ فهو لا يعتمد فقط على تسجيل الأهداف، بل يتميز بـ:
          <CiteSup num={4} refId="cite_ref-4-0" />
        </p>
        <ul className="list-disc pr-6 space-y-1.5 mb-4">
          <li>
            <b>السرعة الانفجارية</b>: القدرة على تجاوز المدافعين في المساحات الضيقة وبناء الهجمات السريعة.
          </li>
          <li>
            <b>الذكاء التموضعي</b>: القدرة على اختيار التمركز الصحيح لاستلام الكرة وتوزيع اللعب.
          </li>
          <li>
            <b>الإنهاء الدقيق</b>: دقة عالية في التسديد بكلتا القدمين، مع تميز ملحوظ في التعامل مع الكرات العرضية.
          </li>
        </ul>
      </section>

      {/* Section 3: الإنجازات والبطولات */}
      <section id="honours" aria-labelledby="heading-honours" className="mt-6">
        <div className="border-b border-[var(--wiki-border-base)] pb-1 mb-3 flex items-baseline justify-between">
          <h2 id="heading-honours" className="wiki-heading-font text-[1.55em] font-normal text-[var(--wiki-text-heading)] m-0">
            الإنجازات والبطولات
          </h2>
          <span className="text-[12px] text-[var(--wiki-text-subtle)] no-print">
            [<button type="button" onClick={onOpenSource} className="wiki-link cursor-pointer">عدل</button>]
          </span>
        </div>

        <section id="team-honours" aria-labelledby="heading-team-honours" className="mt-3">
          <h3 id="heading-team-honours" className="text-[1.18em] font-bold text-[var(--wiki-text-heading)] mb-2">
            إنجازات جماعية
          </h3>
          <ul className="list-disc pr-6 space-y-1.5 mb-4">
            <li>
              <b><LinkBtn term="الدوري العراقي الممتاز">الدوري العراقي الممتاز</LinkBtn></b>: التتويج بلقب الدوري مع نادي القوة الجوية.
            </li>
            <li>
              <b><LinkBtn term="كأس العراق">كأس العراق</LinkBtn></b>: تحقيق اللقب من خلال أداء متميز في الأدوار الإقصائية.
            </li>
            <li>
              <b><LinkBtn term="كأس السوبر العراقي">كأس السوبر العراقي</LinkBtn></b>: التتويج باللقب في مواجهات حاسمة.
            </li>
            <li>
              <b>بطولات الفئات العمرية</b>: تحقيق المركز الأول في بطولة الشباب/الناشئين مع المنتخب الوطني.
            </li>
          </ul>
        </section>

        <section id="individual-honours" aria-labelledby="heading-individual-honours" className="mt-3">
          <h3 id="heading-individual-honours" className="text-[1.18em] font-bold text-[var(--wiki-text-heading)] mb-2">
            إنجازات فردية
          </h3>
          <ul className="list-disc pr-6 space-y-1.5 mb-4">
            <li>
              <b>هداف البطولة</b>: الحصول على لقب الهداف في عدة بطولات ودية ورسمية للفئات العمرية.
            </li>
            <li>
              <b>أفضل لاعب شاب</b>: تم اختياره كأفضل موهبة صاعدة في الدوري العراقي لموسم (2024-2025).
              <CiteSup num={5} refId="cite_ref-5-0" />
            </li>
            <li>
              <b>صانع الألعاب المتميز</b>: سجل أعلى معدل تمريرات حاسمة (<span dir="ltr">Assists</span>) في مباريات القوة الجوية لعام 2025.
              <CiteSup num={7} refId="cite_ref-7-0" />
            </li>
          </ul>
        </section>
      </section>

      {/* Section 4: البيانات الشخصية */}
      <section id="personal-data" aria-labelledby="heading-personal-data" className="mt-6">
        <div className="border-b border-[var(--wiki-border-base)] pb-1 mb-3 flex items-baseline justify-between">
          <h2 id="heading-personal-data" className="wiki-heading-font text-[1.55em] font-normal text-[var(--wiki-text-heading)] m-0">
            البيانات الشخصية
          </h2>
          <span className="text-[12px] text-[var(--wiki-text-subtle)] no-print">
            [<button type="button" onClick={onOpenSource} className="wiki-link cursor-pointer">عدل</button>]
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="wikitable min-w-[340px] sm:min-w-[440px]">
            <thead>
              <tr>
                <th>البيان</th>
                <th>التفاصيل</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>الاسم الكامل</th>
                <td>علي مثنى حسن</td>
              </tr>
              <tr>
                <th>تاريخ الميلاد</th>
                <td>2 أبريل 2005</td>
              </tr>
              <tr>
                <th>الجنسية</th>
                <td>
                  <IraqFlagIcon className="w-[20px] h-[13px] ml-1.5" />
                  عراقي
                </td>
              </tr>
              <tr>
                <th>النادي الحالي</th>
                <td>
                  <LinkBtn term="نادي القوة الجوية">القوة الجوية</LinkBtn>
                </td>
              </tr>
              <tr>
                <th>المركز</th>
                <td>
                  <LinkBtn term="مهاجم">مهاجم</LinkBtn>
                </td>
              </tr>
              <tr>
                <th>رقم القميص</th>
                <td className="tabular-nums font-semibold">4</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 5: إحصائيات اللاعب (تقديرية) */}
      <section id="career-stats" aria-labelledby="heading-career-stats" className="mt-6">
        <div className="border-b border-[var(--wiki-border-base)] pb-1 mb-3 flex items-baseline justify-between">
          <h2 id="heading-career-stats" className="wiki-heading-font text-[1.55em] font-normal text-[var(--wiki-text-heading)] m-0">
            إحصائيات اللاعب (تقديرية)
          </h2>
          <span className="text-[12px] text-[var(--wiki-text-subtle)] no-print">
            [<button type="button" onClick={onOpenSource} className="wiki-link cursor-pointer">عدل</button>]
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="wikitable min-w-[480px] text-center">
            <thead>
              <tr>
                <th className="text-right">الموسم</th>
                <th className="text-right">النادي/المنتخب</th>
                <th className="text-center">المباريات</th>
                <th className="text-center">الأهداف</th>
                <th className="text-center">التمريرات الحاسمة</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-right tabular-nums">2023-2024</td>
                <td className="text-right">
                  <LinkBtn term="نادي القوة الجوية">القوة الجوية</LinkBtn>
                </td>
                <td className="tabular-nums">22</td>
                <td className="tabular-nums">8</td>
                <td className="tabular-nums">5</td>
              </tr>
              <tr>
                <td className="text-right tabular-nums">2024-2025</td>
                <td className="text-right">
                  <LinkBtn term="نادي القوة الجوية">القوة الجوية</LinkBtn>
                </td>
                <td className="tabular-nums">18</td>
                <td className="tabular-nums">11</td>
                <td className="tabular-nums">7</td>
              </tr>
              <tr>
                <td className="text-right">المنتخب الوطني</td>
                <td className="text-right">
                  <IraqFlagIcon className="w-[18px] h-[12px] ml-1" />
                  <LinkBtn term="منتخب العراق لكرة القدم">العراق</LinkBtn>
                </td>
                <td className="tabular-nums">10</td>
                <td className="tabular-nums">4</td>
                <td className="tabular-nums">2</td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="bg-[var(--wiki-bg-surface-alt)] font-bold">
                <th colSpan={2} className="text-right">
                  المجموع الإجمالي
                </th>
                <td className="tabular-nums">50</td>
                <td className="tabular-nums">23</td>
                <td className="tabular-nums">14</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      {/* Section 6: الحياة الشخصية والتواصل */}
      <section id="personal-life" aria-labelledby="heading-personal-life" className="mt-6">
        <div className="border-b border-[var(--wiki-border-base)] pb-1 mb-3 flex items-baseline justify-between">
          <h2 id="heading-personal-life" className="wiki-heading-font text-[1.55em] font-normal text-[var(--wiki-text-heading)] m-0">
            الحياة الشخصية والتواصل
          </h2>
          <span className="text-[12px] text-[var(--wiki-text-subtle)] no-print">
            [<button type="button" onClick={onOpenSource} className="wiki-link cursor-pointer">عدل</button>]
          </span>
        </div>

        <p className="mb-2.5">
          يُعرف علي بانضباطه العالي خارج الملعب، ويحظى بشعبية واسعة بفضل نشاطه الرقمي:
        </p>
        <ul className="list-disc pr-6 space-y-1.5 mb-4">
          <li>
            <b>Instagram</b>: عبر حسابه{' '}
            <a
              href="https://www.instagram.com/v.35c"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="wiki-link inline-flex items-center gap-1"
            >
              <span>@v.35c</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </li>
          <li>
            <b>TikTok</b>: عبر حسابه{' '}
            <a
              href="https://www.tiktok.com/@ali.muthanna3"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="wiki-link inline-flex items-center gap-1"
            >
              <span>@ali.muthanna3</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </li>
        </ul>
      </section>

      {/* Section 7: انظر أيضاً */}
      <section id="see-also" aria-labelledby="heading-see-also" className="mt-6">
        <div className="border-b border-[var(--wiki-border-base)] pb-1 mb-3 flex items-baseline justify-between">
          <h2 id="heading-see-also" className="wiki-heading-font text-[1.55em] font-normal text-[var(--wiki-text-heading)] m-0">
            انظر أيضاً
          </h2>
          <span className="text-[12px] text-[var(--wiki-text-subtle)] no-print">
            [<button type="button" onClick={onOpenSource} className="wiki-link cursor-pointer">عدل</button>]
          </span>
        </div>

        <ul className="list-disc pr-6 space-y-1.5 mb-4">
          <li>
            <LinkBtn term="نادي القوة الجوية">نادي القوة الجوية</LinkBtn>
          </li>
          <li>
            <LinkBtn term="منتخب العراق لكرة القدم">منتخب العراق لكرة القدم</LinkBtn>
          </li>
          <li>
            <LinkBtn term="الدوري العراقي الممتاز">الدوري العراقي الممتاز</LinkBtn>
          </li>
        </ul>
      </section>

      {/* Section 8: المراجع */}
      <section id="references" aria-labelledby="heading-references" className="mt-6">
        <div className="border-b border-[var(--wiki-border-base)] pb-1 mb-3 flex items-baseline justify-between">
          <h2 id="heading-references" className="wiki-heading-font text-[1.55em] font-normal text-[var(--wiki-text-heading)] m-0">
            المراجع
          </h2>
          <span className="text-[12px] text-[var(--wiki-text-subtle)] no-print">
            [<button type="button" onClick={onOpenSource} className="wiki-link cursor-pointer">عدل</button>]
          </span>
        </div>

        <div className="text-[88%] md:columns-2 gap-6 leading-relaxed">
          <ol className="list-decimal pr-6 space-y-2 m-0">
            {CITATIONS.map((cite) => (
              <li
                key={cite.id}
                id={cite.id}
                className="citation-target break-inside-avoid rounded-[2px] px-1 transition-colors"
              >
                <span className="ml-1 text-[12px]">
                  {cite.backlinks.length === 1 ? (
                    <a href={`#${cite.backlinks[0]}`} className="wiki-link" title="العودة إلى النص">
                      ↑
                    </a>
                  ) : (
                    <>
                      ^
                      {cite.backlinks.map((bl, idx) => (
                        <a key={bl} href={`#${bl}`} className="wiki-link mx-0.5 font-semibold">
                          <sup>{idx + 1}</sup>
                        </a>
                      ))}
                    </>
                  )}
                </span>
                <span>
                  «{cite.title}». <i>{cite.publisher}</i>
                  {cite.lang === 'en' ? ' (بالإنجليزية)' : ''}. {cite.date}. اطلع عليه بتاريخ{' '}
                  <span className="whitespace-nowrap">{cite.accessDate}</span>.
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Authentic Wikipedia Navbox */}
      <div
        role="navigation"
        aria-label="شريط تصفح"
        className="mt-6 border border-[var(--wiki-border-base)] bg-[var(--wiki-bg-page)] p-[2px] text-[86%] clear-both"
      >
        <div
          className="flex items-center justify-between px-3 py-1.5 font-bold text-[var(--wiki-text-heading)]"
          style={{ backgroundColor: 'var(--wiki-bg-navbox-title)' }}
        >
          <div className="flex items-center gap-1 text-[11px] font-normal">
            <button type="button" onClick={onOpenSource} className="wiki-link cursor-pointer" title="عرض القالب">
              ع
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => onSwitchTab('talk')}
              className="wiki-link cursor-pointer"
              title="ناقش القالب"
            >
              ن
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => onSwitchTab('source')}
              className="wiki-link cursor-pointer"
              title="عدل القالب"
            >
              ت
            </button>
          </div>

          <div className="text-center font-bold">
            <LinkBtn term="نادي القوة الجوية">نادي القوة الجوية</LinkBtn> –{' '}
            <LinkBtn term="منتخب العراق لكرة القدم">منتخب العراق لكرة القدم</LinkBtn>
          </div>

          <button
            type="button"
            onClick={() => setNavboxExpanded((prev) => !prev)}
            className="wiki-link text-[12px] font-normal inline-flex items-center gap-0.5 cursor-pointer"
          >
            <span>{navboxExpanded ? 'أخف' : 'أظهر'}</span>
            {navboxExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {navboxExpanded && (
          <table className="w-full border-collapse text-[12.5px] mt-[2px]">
            <tbody>
              <tr>
                <th
                  className="p-2 text-right font-bold whitespace-nowrap border-l-2 border-[var(--wiki-bg-page)]"
                  style={{ backgroundColor: 'var(--wiki-bg-navbox-group)' }}
                >
                  الأندية والبطولات
                </th>
                <td className="p-2 bg-[var(--wiki-bg-surface)]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <IraqFlagIcon className="w-[20px] h-[13px]" />
                    <LinkBtn term="نادي القوة الجوية">نادي القوة الجوية</LinkBtn>
                    <span>·</span>
                    <LinkBtn term="الدوري العراقي الممتاز">الدوري العراقي الممتاز</LinkBtn>
                    <span>·</span>
                    <LinkBtn term="كأس العراق">كأس العراق</LinkBtn>
                    <span>·</span>
                    <LinkBtn term="كأس السوبر العراقي">كأس السوبر العراقي</LinkBtn>
                  </div>
                </td>
              </tr>
              <tr className="border-t-2 border-[var(--wiki-bg-page)]">
                <th
                  className="p-2 text-right font-bold whitespace-nowrap border-l-2 border-[var(--wiki-bg-page)]"
                  style={{ backgroundColor: 'var(--wiki-bg-navbox-group)' }}
                >
                  مراكز اللعب والتمثيل
                </th>
                <td className="p-2 bg-[var(--wiki-bg-page)]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <LinkBtn term="منتخب العراق لكرة القدم">منتخب العراق لكرة القدم</LinkBtn>
                    <span>·</span>
                    <LinkBtn term="مهاجم">مهاجم</LinkBtn>
                    <span>·</span>
                    <LinkBtn term="رأس حربة">رأس حربة صريح</LinkBtn>
                    <span>·</span>
                    <span className="font-bold text-[var(--wiki-text-heading)]">علي مثنى حسن (4)</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        )}
      </div>

      {/* Authentic Portal Bar (شريط بوابات) */}
      <ul
        role="navigation"
        aria-label="بوابات"
        className="mt-4 py-1.5 px-3 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-base)] flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[13.5px] font-bold"
      >
        <li className="inline-flex items-center gap-2">
          <BiographyPortalIcon className="w-5 h-5" />
          <button type="button" onClick={() => onOpenPreview('عراقيون')} className="wiki-link cursor-pointer">
            بوابة أعلام
          </button>
        </li>
        <li className="inline-flex items-center gap-2">
          <FootballPortalIcon className="w-5 h-5" />
          <button type="button" onClick={() => onOpenPreview('الدوري العراقي الممتاز')} className="wiki-link cursor-pointer">
            بوابة كرة القدم
          </button>
        </li>
        <li className="inline-flex items-center gap-2">
          <IraqFlagIcon className="w-[24px] h-[16px]" />
          <button type="button" onClick={() => onOpenPreview('منتخب العراق لكرة القدم')} className="wiki-link cursor-pointer">
            بوابة العراق
          </button>
        </li>
      </ul>

      {/* Categories Box (تصنيفات) */}
      <div
        id="catlinks"
        className="mt-4 p-2.5 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-base)] text-[13px]"
      >
        <span className="font-semibold ml-1.5">تصنيفات:</span>
        <ul className="inline m-0 p-0 list-none">
          {[
            { label: 'مواليد 2005', key: '2005' },
            { label: 'أشخاص أحياء', key: 'عراقيون' },
            { label: 'لاعبو كرة قدم عراقيون', key: 'منتخب العراق لكرة القدم' },
            { label: 'مهاجمو كرة قدم', key: 'مهاجم' },
            { label: 'لاعبو نادي القوة الجوية', key: 'نادي القوة الجوية' },
            { label: 'لاعبو منتخب العراق لكرة القدم', key: 'منتخب العراق لكرة القدم' },
            { label: 'لاعبو الدوري العراقي الممتاز', key: 'الدوري العراقي الممتاز' },
          ].map((cat, index, arr) => (
            <li key={cat.label} className="inline">
              <button
                type="button"
                onClick={() => onOpenPreview(cat.key)}
                className="wiki-link cursor-pointer"
              >
                {cat.label}
              </button>
              {index < arr.length - 1 && (
                <span className="mx-2 text-[var(--wiki-border-base)]">|</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
