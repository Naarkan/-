import React, { useState } from 'react';
import { Globe, Menu, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { LANGUAGES, TranslationDict } from '../data/translations';
import { LanguageCode, NavTab } from '../types/cms';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  t: TranslationDict;
  bagCount: number;
  onOpenBag: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  language,
  onChangeLanguage,
  t,
  bagCount,
  onOpenBag,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryNav: { id: NavTab; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'catalog', label: t.nav.catalog },
    { id: 'marketing', label: t.nav.marketing },
    { id: 'academy', label: t.nav.academy },
    { id: 'contacts', label: t.nav.contacts },
  ];

  const secondaryNav: { id: NavTab; label: string }[] = [
    { id: 'travel', label: t.nav.travel },
    { id: 'autobonus', label: t.nav.autobonus },
    { id: 'socials', label: t.nav.socials },
  ];

  const handleNav = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#11221B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="text-xl sm:text-2xl font-editorial font-semibold tracking-tight text-[#0F4C3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C3A]"
          >
            GreenLeaf-Naarkan
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {primaryNav.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                    isActive
                      ? 'text-[#0F4C3A] border-[#B8862D]'
                      : 'text-[#11221B]/75 border-transparent hover:text-[#0F4C3A] hover:border-[#0F4C3A]/30'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('register')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C3A]"
            >
              {t.nav.partnerCta}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#11221B]/15 text-[#11221B] hover:bg-[#F2F4F0] transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Utility Toolbar (Scrolls naturally, keeps header strictly 3-zone) */}
      <div className="bg-[#F1FAEC] border-b border-[#11221B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5">
            {secondaryNav.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#0F4C3A] underline underline-offset-4 decoration-[#B8862D] decoration-2'
                      : 'text-[#11221B]/70 hover:text-[#0F4C3A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Language selector">
              <Globe className="w-3.5 h-3.5 text-[#0F4C3A]" aria-hidden="true" />
              <div className="flex items-center gap-1 bg-white/80 border border-[#11221B]/10 rounded-md p-0.5">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onChangeLanguage(lang.code)}
                    title={lang.nativeName}
                    className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      language === lang.code
                        ? 'bg-[#0F4C3A] text-white'
                        : 'text-[#11221B]/70 hover:text-[#11221B]'
                    }`}
                  >
                    {lang.short}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#11221B] bg-white border border-[#11221B]/15 rounded-md hover:border-[#0F4C3A] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#0F4C3A]" />
              <span>{t.nav.bag}</span>
              <span className="font-mono tabular-nums text-[#B8862D] font-semibold">({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('studio')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'studio'
                  ? 'bg-[#B8862D] text-white border-[#B8862D]'
                  : 'bg-white text-[#11221B] border-[#11221B]/15 hover:border-[#B8862D]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{t.nav.studio}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#FAFAF7] border-t border-[#11221B]/10 overflow-y-auto p-6">
          <div className="flex flex-col gap-2">
            {[...primaryNav, ...secondaryNav, { id: 'studio' as NavTab, label: t.nav.studio }].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-4 py-3.5 rounded-lg text-base font-medium transition-colors ${
                  activeTab === item.id
                    ? 'bg-[#0F4C3A] text-white'
                    : 'text-[#11221B] hover:bg-[#F2F4F0]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => handleNav('register')}
              className="mt-3 w-full px-4 py-3.5 rounded-lg text-base font-semibold bg-[#B8862D] text-white text-center"
            >
              {t.nav.partnerCta}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
