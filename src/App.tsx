/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { AcademyView } from './components/AcademyView';
import { AutoBonusView } from './components/AutoBonusView';
import { BagDrawer, BagEntry } from './components/BagDrawer';
import { CatalogView } from './components/CatalogView';
import { ChatbotWidget } from './components/ChatbotWidget';
import { ContactsView } from './components/ContactsView';
import { ContentStudioView } from './components/ContentStudioView';
import { HomeView } from './components/HomeView';
import { MarketingView } from './components/MarketingView';
import { Navbar } from './components/Navbar';
import { RegisterView } from './components/RegisterView';
import { SocialsView } from './components/SocialsView';
import { TravelView } from './components/TravelView';
import { localizeCmsData } from './data/cmsLocalization';
import { DEFAULT_CMS_DATA } from './data/defaultCms';
import { TRANSLATIONS } from './data/translations';
import { CmsData, LanguageCode, NavTab, PartnerApplication, ProductItem } from './types/cms';

const STORAGE_LANG_KEY = 'greenleaf_lang';
const STORAGE_COMPLETED_KEY = 'greenleaf_completed_lessons';

export default function App() {
  const [cms, setCms] = useState<CmsData>(DEFAULT_CMS_DATA);
  const [partners, setPartners] = useState<PartnerApplication[]>([]);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem(STORAGE_LANG_KEY) as LanguageCode | null;
    return saved && saved in TRANSLATIONS ? saved : 'ru';
  });

  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagEntry[]>([]);
  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_COMPLETED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_LANG_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    let active = true;
    async function loadInitial() {
      try {
        const [cmsRes, partnersRes] = await Promise.all([
          fetch('/api/cms'),
          fetch('/api/partners'),
        ]);
        if (cmsRes.ok && active) {
          const data = (await cmsRes.json()) as CmsData;
          setCms(data);
        }
        if (partnersRes.ok && active) {
          const pData = (await partnersRes.json()) as PartnerApplication[];
          setPartners(pData);
        }
      } catch {
        // Fallback to DEFAULT_CMS_DATA already initialized
      }
    }
    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  const t = TRANSLATIONS[language];
  const localizedCms = useMemo(() => localizeCmsData(cms, language), [cms, language]);
  const localizedSelectedProduct = useMemo(
    () =>
      selectedProduct
        ? localizedCms.products.find((p) => p.id === selectedProduct.id) ?? selectedProduct
        : null,
    [localizedCms.products, selectedProduct]
  );
  const localizedBagItems = useMemo(
    () =>
      bagItems.map((entry) => ({
        ...entry,
        product: localizedCms.products.find((p) => p.id === entry.product.id) ?? entry.product,
      })),
    [bagItems, localizedCms.products]
  );

  const handleAddToBag = (product: ProductItem) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setBagOpen(true);
  };

  const handleUpdateBagQty = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveBagItem = (productId: string) => {
    setBagItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const handleToggleLesson = (lessonId: string) => {
    setCompletedLessons((prev) => {
      const next = prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleSaveCms = async (updated: CmsData): Promise<boolean> => {
    try {
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) return false;
      const saved = (await res.json()) as CmsData;
      setCms(saved);
      return true;
    } catch {
      return false;
    }
  };

  const handleResetCms = async () => {
    try {
      const res = await fetch('/api/cms/reset', { method: 'POST' });
      if (res.ok) {
        const resetData = (await res.json()) as CmsData;
        setCms(resetData);
      }
    } catch {
      setCms(DEFAULT_CMS_DATA);
    }
  };

  const handleUpdatePartnerStatus = async (
    id: string,
    status: PartnerApplication['status']
  ) => {
    try {
      const res = await fetch(`/api/partners/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const updated = (await res.json()) as PartnerApplication;
        setPartners((prev) => prev.map((item) => (item.id === id ? updated : item)));
      }
    } catch {
      // Ignore transient failure
    }
  };

  const bagCount = bagItems.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#55CA2E] via-[#3FB524] to-[#2E981B] text-[#11221B]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        language={language}
        onChangeLanguage={setLanguage}
        t={t}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            cms={localizedCms}
            t={t}
            language={language}
            onNavigate={setActiveTab}
            onSelectProduct={(prod) => {
              setSelectedProduct(prod);
              setActiveTab('catalog');
            }}
          />
        )}

        {activeTab === 'marketing' && (
          <MarketingView cms={localizedCms} t={t} language={language} />
        )}

        {activeTab === 'catalog' && (
          <CatalogView
            products={localizedCms.products}
            corporate={localizedCms.corporate}
            t={t}
            language={language}
            selectedProduct={localizedSelectedProduct}
            onSelectProduct={setSelectedProduct}
            onAddToBag={handleAddToBag}
          />
        )}

        {activeTab === 'travel' && (
          <TravelView
            promotions={localizedCms.promotions}
            t={t}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'autobonus' && (
          <AutoBonusView
            corporate={localizedCms.corporate}
            t={t}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'socials' && (
          <SocialsView socials={localizedCms.socials} t={t} />
        )}

        {activeTab === 'academy' && (
          <AcademyView
            lessons={localizedCms.lessons}
            t={t}
            completedIds={completedLessons}
            onToggleComplete={handleToggleLesson}
          />
        )}

        {activeTab === 'contacts' && (
          <ContactsView
            contacts={localizedCms.contacts}
            serviceCenters={localizedCms.serviceCenters}
            t={t}
          />
        )}

        {activeTab === 'register' && (
          <RegisterView
            t={t}
            defaultLanguage={language}
            contacts={localizedCms.contacts}
            onApplicationSubmitted={(created) =>
              setPartners((prev) => [created, ...prev])
            }
          />
        )}

        {activeTab === 'studio' && (
          <ContentStudioView
            cms={cms}
            partners={partners}
            t={t}
            onSaveCms={handleSaveCms}
            onResetCms={handleResetCms}
            onUpdatePartnerStatus={handleUpdatePartnerStatus}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#14281D] text-white border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
            <div className="md:col-span-5 space-y-3">
              <div className="font-editorial text-2xl font-semibold text-white">GreenLeaf-Naarkan</div>
              <p className="text-sm text-white/75 leading-relaxed max-w-md">{t.footer.rights}</p>
              <p className="text-xs text-white/60">{t.footer.verifiedNote}</p>
            </div>

            <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80 content-start">
              <button type="button" onClick={() => setActiveTab('home')} className="hover:text-[#D4A853]">
                {t.nav.home}
              </button>
              <button type="button" onClick={() => setActiveTab('catalog')} className="hover:text-[#D4A853]">
                {t.nav.catalog}
              </button>
              <button type="button" onClick={() => setActiveTab('marketing')} className="hover:text-[#D4A853]">
                {t.nav.marketing}
              </button>
              <button type="button" onClick={() => setActiveTab('travel')} className="hover:text-[#D4A853]">
                {t.nav.travel}
              </button>
              <button type="button" onClick={() => setActiveTab('autobonus')} className="hover:text-[#D4A853]">
                {t.nav.autobonus}
              </button>
              <button type="button" onClick={() => setActiveTab('academy')} className="hover:text-[#D4A853]">
                {t.nav.academy}
              </button>
              <button type="button" onClick={() => setActiveTab('socials')} className="hover:text-[#D4A853]">
                {t.nav.socials}
              </button>
              <button type="button" onClick={() => setActiveTab('contacts')} className="hover:text-[#D4A853]">
                {t.nav.contacts}
              </button>
              <button type="button" onClick={() => setActiveTab('register')} className="hover:text-[#D4A853]">
                {t.nav.partnerCta}
              </button>
            </div>

            <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('studio');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-medium text-[#D4A853] hover:underline"
              >
                {t.footer.manageSite} →
              </button>
              <div className="text-xs text-white/75">
                {t.footer.authorLabel}: <span className="font-semibold text-white">{cms.contacts.projectAuthor}</span>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
            <span>© {new Date().getFullYear()} {t.footer.copyrightSuffix}</span>
            <span>{localizedCms.contacts.primaryPhone} · {localizedCms.contacts.email}</span>
          </div>
        </div>
      </footer>

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={localizedBagItems}
        onUpdateQty={handleUpdateBagQty}
        onRemove={handleRemoveBagItem}
        whatsappNumber={localizedCms.contacts.whatsappNumber}
        t={t}
        language={language}
      />

      <ChatbotWidget t={t} language={language} hidden={bagOpen} />
    </div>
  );
}
