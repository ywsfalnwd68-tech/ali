import React, { useState, useEffect, useRef } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronLeft,
  Languages,
  MoreVertical,
  Printer,
  FileText,
  Quote,
  Info,
  List,
  X,
} from 'lucide-react';
import { TOC_SECTIONS } from './data/articleData';
import { WikiHeader } from './components/WikiHeader';
import { WikiArticleContent } from './components/WikiArticleContent';
import { WikiSourceView, WikiHistoryView, WikiTalkView } from './components/WikiSubViews';
import { MediaViewerModal, WikiPreviewModal, WikiInfoDialog } from './components/WikiModals';
import {
  SemiProtectedPadlockIcon,
  WikimediaBadge,
  MediaWikiBadge,
} from './components/WikiIcons';

type NamespaceTab = 'article' | 'talk';
type ViewMode = 'read' | 'source' | 'history';
type FontSizeOption = 'small' | 'standard' | 'large';
type WidthOption = 'standard' | 'wide';
type ThemeOption = 'day' | 'night' | 'auto';

export default function App() {
  const [namespace, setNamespace] = useState<NamespaceTab>('article');
  const [viewMode, setViewMode] = useState<ViewMode>('read');
  const [activeSection, setActiveSection] = useState<string>('intro');
  const [tocVisible, setTocVisible] = useState<boolean>(true);
  const [appearanceVisible, setAppearanceVisible] = useState<boolean>(true);
  const [mobileAppearanceOpen, setMobileAppearanceOpen] = useState<boolean>(false);
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);

  const [fontSize, setFontSize] = useState<FontSizeOption>('standard');
  const [contentWidth, setContentWidth] = useState<WidthOption>('standard');
  const [theme, setTheme] = useState<ThemeOption>('day');

  const [bookmarked, setBookmarked] = useState<boolean>(false);
  const [langMenuOpen, setLangMenuOpen] = useState<boolean>(false);
  const [toolsMenuOpen, setToolsMenuOpen] = useState<boolean>(false);
  const [showStickyBar, setShowStickyBar] = useState<boolean>(false);

  const [imageViewerIndex, setImageViewerIndex] = useState<number | null>(null);
  const [customPortraitUrl, setCustomPortraitUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem('wiki_ali_custom_portrait');
    } catch {
      return null;
    }
  });
  const [previewKey, setPreviewKey] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<
    'donate' | 'login' | 'about' | 'cite' | 'info' | 'edit' | null
  >(null);
  const [expandedCareerToc, setExpandedCareerToc] = useState<boolean>(true);
  const [expandedHonoursToc, setExpandedHonoursToc] = useState<boolean>(true);

  const langRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);

  // Sync dark theme class on documentElement
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'night') {
      root.classList.add('dark');
    } else if (theme === 'day') {
      root.classList.remove('dark');
    } else {
      const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      if (prefersDark) root.classList.add('dark');
      else root.classList.remove('dark');
    }
  }, [theme]);

  // Close dropdowns on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) {
        setToolsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Scroll spy for sticky bar & active TOC section
  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 180);

      const allIds = TOC_SECTIONS.flatMap((sec) => [
        sec.id,
        ...(sec.subSections ? sec.subSections.map((s) => s.id) : []),
      ]);
      for (let i = allIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(allIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 130) {
            setActiveSection(allIds[i]);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setNamespace('article');
    setViewMode('read');
    setMobileTocOpen(false);
    setTimeout(() => {
      if (sectionId === 'intro') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveSection('intro');
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: y, behavior: 'smooth' });
        setActiveSection(sectionId);
      }
    }, 30);
  };

  const fontSizeClass =
    fontSize === 'small'
      ? 'text-[13.5px]'
      : fontSize === 'large'
        ? 'text-[17px]'
        : 'text-[15px]';

  const containerMaxWidth =
    contentWidth === 'wide' ? 'max-w-[1596px]' : 'max-w-[1440px]';

  const handlePrint = () => {
    setToolsMenuOpen(false);
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--wiki-bg-page)] text-[var(--wiki-text-base)]">
      <a
        href="#bodyContent"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:right-2 focus:z-50 focus:px-3 focus:py-1.5 focus:bg-[#3366cc] focus:text-white"
      >
        انتقل إلى المحتوى
      </a>

      {/* Vector 2022 Sticky Scroll Bar */}
      {showStickyBar && (
        <div className="no-print fixed top-0 inset-x-0 z-40 h-12 bg-[var(--wiki-bg-page)] border-b border-[var(--wiki-border-divider)] shadow-sm transition-opacity">
          <div className={`${containerMaxWidth} mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileTocOpen((prev) => !prev)}
                className="p-1.5 rounded-[2px] hover:bg-[var(--wiki-bg-hover)] lg:hidden cursor-pointer"
                aria-label="جدول المحتويات"
              >
                <List className="w-4 h-4" />
              </button>
              <span className="wiki-heading-font text-[19px] font-bold text-[var(--wiki-text-heading)] truncate">
                علي مثنى حسن
              </span>
            </div>

            <div className="flex items-center gap-2 text-[13px] shrink-0">
              <button
                type="button"
                onClick={() => {
                  setNamespace('talk');
                }}
                className="wiki-link px-2 py-1 hover:bg-[var(--wiki-bg-hover)] rounded-[2px] cursor-pointer"
              >
                نقاش
              </button>
              <button
                type="button"
                onClick={() => {
                  setNamespace('article');
                  setViewMode('source');
                }}
                className="wiki-link px-2 py-1 hover:bg-[var(--wiki-bg-hover)] rounded-[2px] cursor-pointer"
              >
                عرض المصدر
              </button>
              <button
                type="button"
                onClick={() => {
                  setNamespace('article');
                  setViewMode('history');
                }}
                className="wiki-link px-2 py-1 hover:bg-[var(--wiki-bg-hover)] rounded-[2px] cursor-pointer hidden sm:inline"
              >
                تاريخ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Wikipedia Header */}
      <WikiHeader
        onSelectSection={scrollToSection}
        onOpenPreview={(key) => setPreviewKey(key)}
        onOpenModal={(m) => setActiveModal(m)}
        onToggleAppearance={() => setMobileAppearanceOpen((prev) => !prev)}
        onNavigateMain={() => {
          setNamespace('article');
          setViewMode('read');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main 3-Column Vector 2022 Container */}
      <div className={`flex-1 w-full ${containerMaxWidth} mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10`}>
        <div className="flex items-start gap-6 lg:gap-8">
          {/* Right Sidebar (RTL Start): Sticky Table of Contents */}
          {tocVisible && (
            <aside
              aria-label="المحتويات"
              className="no-print hidden lg:block w-[220px] shrink-0 sticky top-16 pt-2 text-[13px]"
            >
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--wiki-border-divider)]">
                <h2 className="font-bold text-[13.5px] text-[var(--wiki-text-heading)] m-0">
                  المحتويات
                </h2>
                <button
                  type="button"
                  onClick={() => setTocVisible(false)}
                  className="text-[12px] px-1.5 py-0.5 rounded-[2px] bg-[var(--wiki-bg-surface)] text-[var(--wiki-text-subtle)] hover:bg-[var(--wiki-bg-hover)] cursor-pointer"
                >
                  أخف
                </button>
              </div>

              <ul className="space-y-1">
                {TOC_SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  const isCareer = sec.id === 'career';
                  const isHonours = sec.id === 'honours';
                  const subOpen = isCareer
                    ? expandedCareerToc
                    : isHonours
                      ? expandedHonoursToc
                      : true;

                  return (
                    <li key={sec.id}>
                      <div className="flex items-center gap-1">
                        {sec.subSections && (
                          <button
                            type="button"
                            onClick={() =>
                              isCareer
                                ? setExpandedCareerToc((p) => !p)
                                : setExpandedHonoursToc((p) => !p)
                            }
                            aria-label={`تبديل قسم ${sec.title}`}
                            className="p-0.5 text-[var(--wiki-text-subtle)] hover:text-[var(--wiki-text-heading)] cursor-pointer"
                          >
                            {subOpen ? (
                              <ChevronDown className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronLeft className="w-3.5 h-3.5" />
                            )}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => scrollToSection(sec.id)}
                          className={`text-right w-full py-1 px-1.5 rounded-[2px] transition-colors cursor-pointer ${
                            isActive
                              ? 'font-bold text-[var(--wiki-text-heading)]'
                              : 'text-[var(--wiki-link)] hover:underline'
                          } ${!sec.subSections ? 'pr-5' : ''}`}
                        >
                          {sec.num && (
                            <span className="ml-1.5 text-[var(--wiki-text-subtle)] tabular-nums">
                              {sec.num}
                            </span>
                          )}
                          <span>{sec.title}</span>
                        </button>
                      </div>

                      {sec.subSections && subOpen && (
                        <ul className="pr-6 mt-0.5 space-y-0.5">
                          {sec.subSections.map((sub) => (
                            <li key={sub.id}>
                              <button
                                type="button"
                                onClick={() => scrollToSection(sub.id)}
                                className={`text-right w-full py-0.5 px-1.5 rounded-[2px] transition-colors cursor-pointer ${
                                  activeSection === sub.id
                                    ? 'font-bold text-[var(--wiki-text-heading)]'
                                    : 'text-[var(--wiki-link)] hover:underline'
                                }`}
                              >
                                <span className="ml-1.5 text-[var(--wiki-text-subtle)] tabular-nums">
                                  {sub.num}
                                </span>
                                <span>{sub.title}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </aside>
          )}

          {/* Center Main Article Column */}
          <main id="bodyContent" className="flex-1 min-w-0">
            {/* Page Title Bar */}
            <header className="flex items-end justify-between gap-4 border-b border-[var(--wiki-border-base)] pb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                {!tocVisible && (
                  <button
                    type="button"
                    onClick={() => setTocVisible(true)}
                    title="إظهار جدول المحتويات"
                    className="no-print hidden lg:inline-flex p-1.5 rounded-[2px] hover:bg-[var(--wiki-bg-hover)] text-[var(--wiki-text-base)] cursor-pointer"
                  >
                    <List className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  title="تبديل عرض جدول المحتويات"
                  className="no-print lg:hidden p-1.5 rounded-[2px] hover:bg-[var(--wiki-bg-hover)] text-[var(--wiki-text-base)] cursor-pointer"
                >
                  <List className="w-4 h-4" />
                </button>

                <h1
                  id="firstHeading"
                  className="wiki-heading-font text-[28px] sm:text-[32px] font-normal text-[var(--wiki-text-heading)] leading-tight m-0"
                >
                  {namespace === 'talk' ? 'نقاش: علي مثنى حسن' : 'علي مثنى حسن'}
                </h1>
              </div>

              {/* Language Switcher Dropdown */}
              <div className="no-print relative shrink-0" ref={langRef}>
                <button
                  type="button"
                  onClick={() => setLangMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[13px] font-semibold text-[#3366cc] hover:bg-[var(--wiki-bg-active)] rounded-[2px] cursor-pointer whitespace-nowrap"
                >
                  <Languages className="w-4 h-4" />
                  <span>2 لغة</span>
                </button>

                {langMenuOpen && (
                  <div className="absolute left-0 top-full mt-1 w-48 bg-[var(--wiki-bg-page)] border border-[var(--wiki-border-subtle)] shadow-lg rounded-[2px] py-1.5 z-40 text-[13px]">
                    <div className="px-3 py-1 text-[11px] font-semibold text-[var(--wiki-text-subtle)] border-b border-[var(--wiki-border-divider)]">
                      اللغات المتاحة
                    </div>
                    <button
                      type="button"
                      onClick={() => setLangMenuOpen(false)}
                      className="w-full text-right px-3 py-1.5 hover:bg-[var(--wiki-bg-hover)] font-semibold cursor-pointer block"
                    >
                      العربية (الحالية)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLangMenuOpen(false);
                        setPreviewKey('الإنجليزية');
                      }}
                      className="w-full text-right px-3 py-1.5 hover:bg-[var(--wiki-bg-hover)] wiki-link cursor-pointer block"
                    >
                      English — Ali Muthanna Hassan
                    </button>
                  </div>
                )}
              </div>
            </header>

            {/* Mobile TOC Drawer */}
            {mobileTocOpen && (
              <div className="no-print lg:hidden my-3 p-3 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-subtle)] rounded-[2px] text-[13.5px]">
                <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-[var(--wiki-border-divider)]">
                  <span className="font-bold">المحتويات</span>
                  <button
                    type="button"
                    onClick={() => setMobileTocOpen(false)}
                    className="p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <ul className="space-y-1">
                  {TOC_SECTIONS.map((sec) => (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className="wiki-link block text-right py-0.5 cursor-pointer"
                      >
                        {sec.num ? `${sec.num}. ` : ''}
                        {sec.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Mobile Appearance Drawer */}
            {mobileAppearanceOpen && (
              <div className="no-print lg:hidden my-3 p-3 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-subtle)] rounded-[2px] text-[13px] space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--wiki-border-divider)] pb-1.5">
                  <span className="font-bold">المظهر</span>
                  <button
                    type="button"
                    onClick={() => setMobileAppearanceOpen(false)}
                    className="p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-4">
                  <div>
                    <div className="font-semibold mb-1 text-[12px]">حجم النص</div>
                    <div className="flex gap-2">
                      {(['small', 'standard', 'large'] as FontSizeOption[]).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setFontSize(opt)}
                          className={`px-2 py-0.5 border rounded-[2px] cursor-pointer ${
                            fontSize === opt
                              ? 'border-[#3366cc] bg-[var(--wiki-bg-active)] font-semibold'
                              : 'border-[var(--wiki-border-subtle)]'
                          }`}
                        >
                          {opt === 'small' ? 'صغير' : opt === 'standard' ? 'قياسي' : 'كبير'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold mb-1 text-[12px]">اللون</div>
                    <div className="flex gap-2">
                      {(['day', 'night', 'auto'] as ThemeOption[]).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setTheme(opt)}
                          className={`px-2 py-0.5 border rounded-[2px] cursor-pointer ${
                            theme === opt
                              ? 'border-[#3366cc] bg-[var(--wiki-bg-active)] font-semibold'
                              : 'border-[var(--wiki-border-subtle)]'
                          }`}
                        >
                          {opt === 'day' ? 'نهاري' : opt === 'night' ? 'ليلي' : 'تلقائي'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Vector Page Toolbar (Tabs: مقالة / نقاش | اقرأ / عرض المصدر / تاريخ / حفظ / أدوات) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wiki-border-divider)] text-[13px] pt-1">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setNamespace('article');
                    setViewMode('read');
                  }}
                  className={`py-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    namespace === 'article'
                      ? 'border-[var(--wiki-text-heading)] text-[var(--wiki-text-heading)] font-medium'
                      : 'border-transparent text-[var(--wiki-link)] hover:border-[var(--wiki-border-base)]'
                  }`}
                >
                  مقالة
                </button>
                <button
                  type="button"
                  onClick={() => setNamespace('talk')}
                  className={`py-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    namespace === 'talk'
                      ? 'border-[var(--wiki-text-heading)] text-[var(--wiki-text-heading)] font-medium'
                      : 'border-transparent text-[var(--wiki-link)] hover:border-[var(--wiki-border-base)]'
                  }`}
                >
                  نقاش
                </button>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setNamespace('article');
                    setViewMode('read');
                  }}
                  className={`py-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    namespace === 'article' && viewMode === 'read'
                      ? 'border-[var(--wiki-text-heading)] text-[var(--wiki-text-heading)] font-medium'
                      : 'border-transparent text-[var(--wiki-link)] hover:border-[var(--wiki-border-base)]'
                  }`}
                >
                  اقرأ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNamespace('article');
                    setViewMode('source');
                  }}
                  className={`py-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    namespace === 'article' && viewMode === 'source'
                      ? 'border-[var(--wiki-text-heading)] text-[var(--wiki-text-heading)] font-medium'
                      : 'border-transparent text-[var(--wiki-link)] hover:border-[var(--wiki-border-base)]'
                  }`}
                >
                  عرض المصدر
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNamespace('article');
                    setViewMode('history');
                  }}
                  className={`py-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    namespace === 'article' && viewMode === 'history'
                      ? 'border-[var(--wiki-text-heading)] text-[var(--wiki-text-heading)] font-medium'
                      : 'border-transparent text-[var(--wiki-link)] hover:border-[var(--wiki-border-base)]'
                  }`}
                >
                  تاريخ
                </button>

                <button
                  type="button"
                  onClick={() => setBookmarked((prev) => !prev)}
                  title={bookmarked ? 'إزالة من العناصر المحفوظة' : 'أضف هذه الصفحة إلى عناصرك المحفوظة'}
                  aria-label="حفظ"
                  className={`p-1.5 rounded-[2px] hover:bg-[var(--wiki-bg-hover)] cursor-pointer ${
                    bookmarked ? 'text-[#3366cc]' : 'text-[var(--wiki-text-subtle)]'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
                </button>

                <div className="relative" ref={toolsRef}>
                  <button
                    type="button"
                    onClick={() => setToolsMenuOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1 py-1.5 px-2 rounded-[2px] text-[var(--wiki-text-base)] hover:bg-[var(--wiki-bg-hover)] cursor-pointer whitespace-nowrap"
                  >
                    <span>أدوات</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <MoreVertical className="w-3.5 h-3.5 sm:hidden" />
                  </button>

                  {toolsMenuOpen && (
                    <div className="absolute left-0 top-full mt-1 w-52 bg-[var(--wiki-bg-page)] border border-[var(--wiki-border-subtle)] shadow-lg rounded-[2px] py-2 z-40 text-[13px]">
                      <div className="px-3 py-1 text-[11px] font-semibold text-[var(--wiki-text-subtle)]">
                        أدوات الصفحة
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setToolsMenuOpen(false);
                          setActiveModal('info');
                        }}
                        className="w-full text-right px-3 py-1.5 hover:bg-[var(--wiki-bg-hover)] flex items-center gap-2 cursor-pointer"
                      >
                        <Info className="w-3.5 h-3.5 text-[var(--wiki-text-subtle)]" />
                        <span>معلومات الصفحة</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setToolsMenuOpen(false);
                          setActiveModal('cite');
                        }}
                        className="w-full text-right px-3 py-1.5 hover:bg-[var(--wiki-bg-hover)] flex items-center gap-2 cursor-pointer"
                      >
                        <Quote className="w-3.5 h-3.5 text-[var(--wiki-text-subtle)]" />
                        <span>استشهد بهذه الصفحة</span>
                      </button>
                      <button
                        type="button"
                        onClick={handlePrint}
                        className="w-full text-right px-3 py-1.5 hover:bg-[var(--wiki-bg-hover)] flex items-center gap-2 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5 text-[var(--wiki-text-subtle)]" />
                        <span>نسخة للطباعة</span>
                      </button>
                      <button
                        type="button"
                        onClick={handlePrint}
                        className="w-full text-right px-3 py-1.5 hover:bg-[var(--wiki-bg-hover)] flex items-center gap-2 cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 text-[var(--wiki-text-subtle)]" />
                        <span>تحميل بصيغة PDF</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Body Before Content: "من ويكيبيديا، الموسوعة الحرة" + Semi-protection icon */}
            <div className="flex items-center justify-between pt-2 pb-3 text-[12.5px] text-[var(--wiki-text-subtle)]">
              <div id="siteSub">من ويكيبيديا، الموسوعة الحرة</div>
              <button
                type="button"
                onClick={() => setActiveModal('info')}
                title="هذه المقالة محمية جزئيًّا (سماح للمحررين)."
                className="no-print hover:opacity-80 cursor-pointer"
              >
                <SemiProtectedPadlockIcon className="w-[18px] h-[18px]" />
              </button>
            </div>

            {/* Main Active View */}
            {namespace === 'talk' ? (
              <WikiTalkView />
            ) : viewMode === 'source' ? (
              <WikiSourceView onReturnToRead={() => setViewMode('read')} />
            ) : viewMode === 'history' ? (
              <WikiHistoryView />
            ) : (
              <WikiArticleContent
                customPortraitUrl={customPortraitUrl}
                onUploadPhoto={(dataUrl) => {
                  setCustomPortraitUrl(dataUrl);
                  try {
                    localStorage.setItem('wiki_ali_custom_portrait', dataUrl);
                  } catch {
                    // ignore storage quota errors
                  }
                }}
                onOpenImage={(idx = 0) => setImageViewerIndex(idx)}
                onOpenPreview={(key) => setPreviewKey(key)}
                onOpenSource={() => setActiveModal('edit')}
                onSwitchTab={(tab) => {
                  if (tab === 'talk') setNamespace('talk');
                  else {
                    setNamespace('article');
                    setViewMode(tab);
                  }
                }}
                fontSizeClass={fontSizeClass}
              />
            )}
          </main>

          {/* Left Sidebar (RTL End): Vector 2022 Appearance Panel */}
          {appearanceVisible && (
            <aside
              aria-label="المظهر"
              className="no-print hidden lg:block w-[195px] shrink-0 sticky top-16 pt-2 text-[13px]"
            >
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-[var(--wiki-border-divider)]">
                <h2 className="font-bold text-[13.5px] text-[var(--wiki-text-heading)] m-0">
                  المظهر
                </h2>
                <button
                  type="button"
                  onClick={() => setAppearanceVisible(false)}
                  className="text-[12px] px-1.5 py-0.5 rounded-[2px] bg-[var(--wiki-bg-surface)] text-[var(--wiki-text-subtle)] hover:bg-[var(--wiki-bg-hover)] cursor-pointer"
                >
                  أخف
                </button>
              </div>

              <div className="space-y-4">
                {/* Text Size */}
                <div>
                  <div className="text-[12.5px] text-[var(--wiki-text-subtle)] pb-1 mb-1.5 border-b border-[var(--wiki-border-divider)]">
                    النص
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { value: 'small', label: 'صغير' },
                      { value: 'standard', label: 'قياسي' },
                      { value: 'large', label: 'كبير' },
                    ].map((item) => (
                      <label key={item.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="wiki-font-size"
                          checked={fontSize === item.value}
                          onChange={() => setFontSize(item.value as FontSizeOption)}
                          className="accent-[#3366cc] cursor-pointer"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Width */}
                <div>
                  <div className="text-[12.5px] text-[var(--wiki-text-subtle)] pb-1 mb-1.5 border-b border-[var(--wiki-border-divider)]">
                    العرض
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { value: 'standard', label: 'قياسي' },
                      { value: 'wide', label: 'عريض' },
                    ].map((item) => (
                      <label key={item.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="wiki-width"
                          checked={contentWidth === item.value}
                          onChange={() => setContentWidth(item.value as WidthOption)}
                          className="accent-[#3366cc] cursor-pointer"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Color Theme */}
                <div>
                  <div className="text-[12.5px] text-[var(--wiki-text-subtle)] pb-1 mb-1.5 border-b border-[var(--wiki-border-divider)]">
                    اللون
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { value: 'auto', label: 'تلقائي' },
                      { value: 'day', label: 'نهاري' },
                      { value: 'night', label: 'ليلي' },
                    ].map((item) => (
                      <label key={item.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="wiki-theme"
                          checked={theme === item.value}
                          onChange={() => setTheme(item.value as ThemeOption)}
                          className="accent-[#3366cc] cursor-pointer"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Authentic Arabic Wikipedia Footer */}
      <footer className="border-t border-[var(--wiki-border-base)] bg-[var(--wiki-bg-page)] mt-auto">
        <div className={`${containerMaxWidth} mx-auto px-4 sm:px-6 lg:px-8 py-6 text-[12px] text-[var(--wiki-text-subtle)] space-y-3`}>
          <ul className="space-y-1.5 leading-relaxed">
            <li>آخر تعديل لهذه الصفحة كان يوم 17 ديسمبر 2026، الساعة 15:40.</li>
            <li>
              النصوص متاحة تحت{' '}
              <button
                type="button"
                onClick={() => setActiveModal('about')}
                className="wiki-link cursor-pointer"
              >
                رخصة المشاع الإبداعي الملزمة بنسبة العمل لمؤلفه وبترخيص الأعمال المشتقة بالمثل 4.0
              </button>
              ؛ قد تُطبّق شروط إضافية. ويكيبيديا ® هي علامة تجارية مسجلة لمؤسسة ويكيميديا، وهي منظمة غير ربحية.
            </li>
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <li>
                <button type="button" onClick={() => setActiveModal('about')} className="wiki-link cursor-pointer">
                  سياسة الخصوصية
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveModal('about')} className="wiki-link cursor-pointer">
                  حول ويكيبيديا
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveModal('about')} className="wiki-link cursor-pointer">
                  إخلاء مسؤولية
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveModal('info')} className="wiki-link cursor-pointer">
                  إحصائيات
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setAppearanceVisible(true)}
                  className="wiki-link cursor-pointer"
                >
                  إعدادات المظهر
                </button>
              </li>
            </ul>

            <div className="flex items-center gap-2">
              <WikimediaBadge />
              <MediaWikiBadge />
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {imageViewerIndex !== null && (
        <MediaViewerModal
          initialIndex={imageViewerIndex}
          customPortraitUrl={customPortraitUrl}
          onClose={() => setImageViewerIndex(null)}
        />
      )}
      {previewKey && (
        <WikiPreviewModal previewKey={previewKey} onClose={() => setPreviewKey(null)} />
      )}
      {activeModal && (
        <WikiInfoDialog type={activeModal} onClose={() => setActiveModal(null)} />
      )}
    </div>
  );
}
