import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search, Glasses, Heart, User, LogIn, X } from 'lucide-react';
import { WikipediaGlobeIcon } from './WikiIcons';
import { SEARCHABLE_INDEX, WIKI_PREVIEWS } from '../data/articleData';

interface WikiHeaderProps {
  onSelectSection: (sectionId: string) => void;
  onOpenPreview: (key: string) => void;
  onOpenModal: (modal: 'donate' | 'login' | 'about' | 'cite' | 'info') => void;
  onToggleAppearance: () => void;
  onNavigateMain: () => void;
}

export const WikiHeader: React.FC<WikiHeaderProps> = ({
  onSelectSection,
  onOpenPreview,
  onOpenModal,
  onToggleAppearance,
  onNavigateMain,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchingSections = SEARCHABLE_INDEX.filter(
    (item) =>
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery)
  );

  const matchingArticles = Object.values(WIKI_PREVIEWS).filter(
    (entry) =>
      normalizedQuery &&
      (entry.title.toLowerCase().includes(normalizedQuery) ||
        entry.summary.toLowerCase().includes(normalizedQuery))
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matchingSections.length > 0) {
      onSelectSection(matchingSections[0].sectionId);
      setSearchOpen(false);
    }
  };

  return (
    <header className="no-print border-b border-[var(--wiki-border-divider)] bg-[var(--wiki-bg-page)]">
      <div className="max-w-[1596px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Right side (RTL Start): Hamburger + Wikipedia Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="القائمة الرئيسة"
              title="القائمة الرئيسة"
              className="w-9 h-9 flex items-center justify-center rounded-[2px] text-[var(--wiki-text-base)] hover:bg-[var(--wiki-bg-hover)] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full mt-1 w-60 bg-[var(--wiki-bg-page)] border border-[var(--wiki-border-subtle)] shadow-lg rounded-[2px] py-3 px-4 z-50 text-[13.5px]">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--wiki-border-divider)]">
                  <span className="font-bold text-[var(--wiki-text-heading)]">القائمة الرئيسة</span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="p-1 hover:bg-[var(--wiki-bg-hover)] rounded-[2px] cursor-pointer"
                    aria-label="إغلاق القائمة"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-[11.5px] text-[var(--wiki-text-subtle)] font-semibold mb-1">الموسوعة</div>
                    <ul className="space-y-1">
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateMain();
                            setMenuOpen(false);
                          }}
                          className="wiki-link block text-right w-full py-0.5 cursor-pointer"
                        >
                          الصفحة الرئيسة
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectSection('honours');
                            setMenuOpen(false);
                          }}
                          className="wiki-link block text-right w-full py-0.5 cursor-pointer"
                        >
                          الأحداث الجارية
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectSection('career-stats');
                            setMenuOpen(false);
                          }}
                          className="wiki-link block text-right w-full py-0.5 cursor-pointer"
                        >
                          أحدث التغييرات
                        </button>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-[var(--wiki-border-divider)]">
                    <div className="text-[11.5px] text-[var(--wiki-text-subtle)] font-semibold mb-1">تصفح</div>
                    <ul className="space-y-1">
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            onOpenPreview('نادي القوة الجوية');
                            setMenuOpen(false);
                          }}
                          className="wiki-link block text-right w-full py-0.5 cursor-pointer"
                        >
                          نادي القوة الجوية
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            onOpenPreview('منتخب العراق لكرة القدم');
                            setMenuOpen(false);
                          }}
                          className="wiki-link block text-right w-full py-0.5 cursor-pointer"
                        >
                          منتخب العراق لكرة القدم
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            onOpenPreview('الدوري العراقي الممتاز');
                            setMenuOpen(false);
                          }}
                          className="wiki-link block text-right w-full py-0.5 cursor-pointer"
                        >
                          الدوري العراقي الممتاز
                        </button>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-[var(--wiki-border-divider)]">
                    <div className="text-[11.5px] text-[var(--wiki-text-subtle)] font-semibold mb-1">مشاركة</div>
                    <ul className="space-y-1">
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            onOpenModal('about');
                            setMenuOpen(false);
                          }}
                          className="wiki-link block text-right w-full py-0.5 cursor-pointer"
                        >
                          حول ويكيبيديا
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            onOpenModal('cite');
                            setMenuOpen(false);
                          }}
                          className="wiki-link block text-right w-full py-0.5 cursor-pointer"
                        >
                          استشهد بهذه الصفحة
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onNavigateMain}
            className="flex items-center gap-2.5 text-right cursor-pointer group"
          >
            <WikipediaGlobeIcon className="w-11 h-11 shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="wiki-heading-font text-[22px] font-bold tracking-tight text-[var(--wiki-text-heading)]">
                ويكيبيديا
              </span>
              <span className="text-[11.5px] text-[var(--wiki-text-subtle)]">
                الموسوعة الحرة
              </span>
            </div>
          </button>
        </div>

        {/* Center: Wikipedia Search Box */}
        <div className="flex-1 max-w-[470px] hidden md:block relative" ref={searchRef}>
          <form onSubmit={handleSearchSubmit} className="flex items-stretch">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--wiki-text-subtle)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="ابحث في ويكيبيديا"
                aria-label="ابحث في ويكيبيديا"
                className="w-full h-8 pr-9 pl-3 text-[13.5px] bg-[var(--wiki-bg-page)] text-[var(--wiki-text-base)] border border-[var(--wiki-border-base)] rounded-r-[2px] focus:outline-none focus:border-[#3366cc] focus:ring-1 focus:ring-[#3366cc]"
              />
            </div>
            <button
              type="submit"
              className="h-8 px-3.5 text-[13.5px] font-semibold bg-[var(--wiki-bg-surface)] text-[var(--wiki-text-base)] border border-r-0 border-[var(--wiki-border-base)] rounded-l-[2px] hover:bg-[var(--wiki-bg-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              بحث
            </button>
          </form>

          {searchOpen && (
            <div className="absolute right-0 left-0 top-full mt-0.5 bg-[var(--wiki-bg-page)] border border-[var(--wiki-border-base)] shadow-md rounded-[2px] z-50 max-h-80 overflow-y-auto">
              <div className="px-3 py-1.5 text-[11px] font-semibold text-[var(--wiki-text-subtle)] bg-[var(--wiki-bg-surface)] border-b border-[var(--wiki-border-divider)]">
                أقسام مقالة علي مثنى حسن
              </div>
              {matchingSections.map((item) => (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => {
                    onSelectSection(item.sectionId);
                    setSearchOpen(false);
                  }}
                  className="w-full text-right px-3 py-2 hover:bg-[var(--wiki-bg-active)] border-b border-[var(--wiki-border-divider)] last:border-b-0 cursor-pointer block"
                >
                  <div className="text-[13.5px] font-semibold text-[var(--wiki-text-heading)]">
                    {item.title}
                  </div>
                  <div className="text-[12px] text-[var(--wiki-text-subtle)]">{item.description}</div>
                </button>
              ))}

              {matchingArticles.length > 0 && (
                <>
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-[var(--wiki-text-subtle)] bg-[var(--wiki-bg-surface)] border-y border-[var(--wiki-border-divider)]">
                    مقالات مرتبطة في ويكيبيديا
                  </div>
                  {matchingArticles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => {
                        const matchKey = Object.keys(WIKI_PREVIEWS).find(
                          (k) => WIKI_PREVIEWS[k].id === art.id
                        );
                        if (matchKey) onOpenPreview(matchKey);
                        setSearchOpen(false);
                      }}
                      className="w-full text-right px-3 py-2 hover:bg-[var(--wiki-bg-active)] border-b border-[var(--wiki-border-divider)] last:border-b-0 cursor-pointer block"
                    >
                      <div className="text-[13.5px] font-semibold text-[var(--wiki-link)]">
                        {art.title}
                      </div>
                      <div className="text-[12px] text-[var(--wiki-text-subtle)]">{art.subtitle}</div>
                    </button>
                  ))}
                </>
              )}
            </div>
          )}
        </div>

        {/* Left side (RTL End): User tools */}
        <nav aria-label="أدوات شخصية" className="flex items-center gap-1 sm:gap-2 text-[13.5px] shrink-0">
          <button
            type="button"
            onClick={onToggleAppearance}
            title="تغيير مظهر الصفحة، حجم الخط، العرض واللون"
            className="w-8 h-8 flex items-center justify-center rounded-[2px] text-[var(--wiki-text-base)] hover:bg-[var(--wiki-bg-hover)] lg:hidden cursor-pointer"
            aria-label="المظهر"
          >
            <Glasses className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('donate')}
            className="wiki-link px-2 py-1 rounded-[2px] hover:bg-[var(--wiki-bg-hover)] hidden sm:inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 text-[#d33] hidden md:inline" />
            <span>تبرع</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('login')}
            className="wiki-link px-2 py-1 rounded-[2px] hover:bg-[var(--wiki-bg-hover)] hidden sm:inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <User className="w-3.5 h-3.5 hidden md:inline" />
            <span>إنشاء حساب</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('login')}
            className="wiki-link px-2 py-1 rounded-[2px] hover:bg-[var(--wiki-bg-hover)] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>دخول</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
