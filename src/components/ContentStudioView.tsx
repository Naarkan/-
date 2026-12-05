import React, { useEffect, useState } from 'react';
import { Check, Plus, RotateCcw, Save, Trash2, Upload } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import {
  CmsData,
  LessonTopic,
  NewsItem,
  PartnerApplication,
  ProductCategory,
  ProductItem,
  PromotionItem,
  ServiceCenter,
  TrainingLesson,
} from '../types/cms';
import { ResilientImage } from './ResilientImage';
import { getProductPriceSom, USD_TO_KGS_RATE } from '../utils/currency';

interface ContentStudioViewProps {
  cms: CmsData;
  partners: PartnerApplication[];
  t: TranslationDict;
  onSaveCms: (updated: CmsData) => Promise<boolean>;
  onResetCms: () => Promise<void>;
  onUpdatePartnerStatus: (id: string, status: PartnerApplication['status']) => Promise<void>;
}

type StudioTab =
  | 'corporate'
  | 'products'
  | 'promos'
  | 'news'
  | 'academy'
  | 'contacts'
  | 'partners';

export const ContentStudioView: React.FC<ContentStudioViewProps> = ({
  cms,
  partners,
  t,
  onSaveCms,
  onResetCms,
  onUpdatePartnerStatus,
}) => {
  const [draft, setDraft] = useState<CmsData>(cms);
  const [activeTab, setActiveTab] = useState<StudioTab>('products');
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(cms);
  }, [cms]);

  const handleSave = async () => {
    setSaving(true);
    const ok = await onSaveCms(draft);
    setSaving(false);
    if (ok) {
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    }
  };

  const handleReset = async () => {
    await onResetCms();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const readFileAsDataUrl = (file: File, onLoaded: (dataUrl: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const addProduct = () => {
    const newItem: ProductItem = {
      id: `prod-${Date.now()}`,
      name: 'Новый товар GreenLeaf',
      brand: 'Sealuxe',
      category: 'sealuxe',
      priceUsd: 25,
      priceKgs: 2200,
      pv: 16,
      unit: '100 мл',
      description: 'Описание нового продукта и его преимуществ.',
      ingredients: 'Натуральные растительные экстракты и активные компоненты.',
      usage: 'Способ применения.',
      imageUrl: '/src/assets/images/product_sealuxe_skincare_1796309973434.jpg',
      inStock: true,
    };
    setDraft((prev) => ({ ...prev, products: [newItem, ...prev.products] }));
  };

  const addPromo = () => {
    const newPromo: PromotionItem = {
      id: `promo-${Date.now()}`,
      title: 'Новая акция / путешествие GreenLeaf',
      type: 'promo',
      destination: 'Международное направление',
      dateRange: '2026',
      conditions: 'Условия участия в промоушене.',
      summary: 'Краткое описание акции для партнёров.',
      imageUrl: '/src/assets/images/travel_suzhou_resort_1796309975510.jpg',
      active: true,
    };
    setDraft((prev) => ({ ...prev, promotions: [newPromo, ...prev.promotions] }));
  };

  const addNews = () => {
    const newNews: NewsItem = {
      id: `news-${Date.now()}`,
      title: 'Новая корпоративная новость',
      date: new Date().toISOString().slice(0, 10),
      category: 'Новости',
      summary: 'Краткий анонс новости.',
      body: 'Подробный текст публикации для партнёров и клиентов.',
      imageUrl: '/src/assets/images/hero_greenleaf_eco_1796309974223.jpg',
    };
    setDraft((prev) => ({ ...prev, news: [newNews, ...prev.news] }));
  };

  const addLesson = () => {
    const newLesson: TrainingLesson = {
      id: `lesson-${Date.now()}`,
      title: 'Новый видеоурок академии',
      topic: 'marketing',
      duration: '20 мин',
      instructor: 'Naarkan Nazarova',
      videoUrl: '',
      summary: 'Описание темы урока и практических шагов.',
      keyTakeaways: ['Ключевой вывод 1', 'Ключевой вывод 2'],
    };
    setDraft((prev) => ({ ...prev, lessons: [newLesson, ...prev.lessons] }));
  };

  const tabs: { id: StudioTab; label: string }[] = [
    { id: 'products', label: t.studio.tabProducts },
    { id: 'promos', label: t.studio.tabPromos },
    { id: 'news', label: t.studio.tabNews },
    { id: 'academy', label: t.studio.tabAcademy },
    { id: 'corporate', label: t.studio.tabCorporate },
    { id: 'contacts', label: t.studio.tabContacts },
    { id: 'partners', label: `${t.studio.tabPartners} (${partners.length})` },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#11221B]/10">
          <div>
            <h1
              className="font-editorial font-semibold text-[#11221B]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              {t.studio.title}
            </h1>
            <p className="text-sm text-[#11221B]/75 mt-1 max-w-2xl">{t.studio.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A]">
                <Check className="w-4 h-4" />
                {t.studio.saved}
              </span>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#11221B] bg-[#F2F4F0] hover:bg-[#E5E9E2] rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.studio.resetDefaults}</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? t.studio.saving : t.studio.saveAll}</span>
            </button>
          </div>
        </div>

        {/* Studio Sub-tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F0] rounded-lg border border-[#11221B]/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-white text-[#0F4C3A] shadow-sm'
                  : 'text-[#11221B]/70 hover:text-[#11221B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Editor */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <button
            type="button"
            onClick={addProduct}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg"
          >
            <Plus className="w-4 h-4" />
            <span>{t.studio.addNew}</span>
          </button>

          <div className="space-y-6">
            {draft.products.map((prod, idx) => (
              <div
                key={prod.id}
                className="bg-white border border-[#11221B]/10 rounded-xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-3 space-y-3">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#F2F4F0] border border-[#11221B]/10">
                    <ResilientImage src={prod.imageUrl} alt={prod.name} className="w-full h-full object-cover" />
                  </div>
                  <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-[#0F4C3A] bg-[#F2F4F0] hover:bg-[#E5E9E2] rounded-lg cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{t.studio.uploadPhoto}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          readFileAsDataUrl(file, (url) => {
                            setDraft((prev) => ({
                              ...prev,
                              products: prev.products.map((p, i) => (i === idx ? { ...p, imageUrl: url } : p)),
                            }));
                          });
                        }
                      }}
                    />
                  </label>
                  <input
                    type="text"
                    value={prod.imageUrl}
                    placeholder={t.studio.photoUrl}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        products: prev.products.map((p, i) => (i === idx ? { ...p, imageUrl: e.target.value } : p)),
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                  />
                </div>

                <div className="lg:col-span-9 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold text-[#11221B]/70 mb-1">{t.studio.fieldName}</label>
                      <input
                        type="text"
                        value={prod.name}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            products: prev.products.map((p, i) => (i === idx ? { ...p, name: e.target.value } : p)),
                          }))
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#11221B]/70 mb-1">{t.studio.fieldBrand}</label>
                      <input
                        type="text"
                        value={prod.brand}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            products: prev.products.map((p, i) => (i === idx ? { ...p, brand: e.target.value } : p)),
                          }))
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#11221B]/70 mb-1">{t.studio.fieldCategory}</label>
                      <select
                        value={prod.category}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            products: prev.products.map((p, i) =>
                              i === idx ? { ...p, category: e.target.value as ProductCategory } : p
                            ),
                          }))
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                      >
                        <option value="sealuxe">{t.studio.brandOptSealuxe}</option>
                        <option value="carich">{t.studio.brandOptCarich}</option>
                        <option value="ilife">{t.studio.brandOptIlife}</option>
                        <option value="nilrich">{t.studio.brandOptNilrich}</option>
                        <option value="kardli">{t.studio.brandOptKardli}</option>
                        <option value="chaneri">{t.studio.brandOptChaneri}</option>
                        <option value="marvisia">{t.studio.brandOptMarvisia}</option>
                        <option value="cabevin">{t.studio.brandOptCabevin}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#11221B]/70 mb-1">{t.studio.fieldPriceUsd}</label>
                      <input
                        type="number"
                        step="10"
                        min="0"
                        value={getProductPriceSom(prod)}
                        onChange={(e) => {
                          const somValue = Math.max(0, Number(e.target.value) || 0);
                          setDraft((prev) => ({
                            ...prev,
                            products: prev.products.map((p, i) =>
                              i === idx
                                ? {
                                    ...p,
                                    priceKgs: somValue,
                                    priceUsd: Number((somValue / USD_TO_KGS_RATE).toFixed(2)),
                                  }
                                : p
                            ),
                          }));
                        }}
                        className="w-full px-3 py-2 text-sm font-mono bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#11221B]/70 mb-1">{t.studio.fieldPv}</label>
                      <input
                        type="number"
                        value={prod.pv}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            products: prev.products.map((p, i) =>
                              i === idx ? { ...p, pv: Number(e.target.value) } : p
                            ),
                          }))
                        }
                        className="w-full px-3 py-2 text-sm font-mono bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#11221B]/70 mb-1">{t.studio.fieldUnit}</label>
                      <input
                        type="text"
                        value={prod.unit}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            products: prev.products.map((p, i) => (i === idx ? { ...p, unit: e.target.value } : p)),
                          }))
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#11221B]/70 mb-1">{t.studio.fieldDescription}</label>
                      <textarea
                        rows={3}
                        value={prod.description}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            products: prev.products.map((p, i) =>
                              i === idx ? { ...p, description: e.target.value } : p
                            ),
                          }))
                        }
                        className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#11221B]/70 mb-1">{t.studio.fieldIngredients}</label>
                      <textarea
                        rows={3}
                        value={prod.ingredients}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            products: prev.products.map((p, i) =>
                              i === idx ? { ...p, ingredients: e.target.value } : p
                            ),
                          }))
                        }
                        className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#11221B]/70 mb-1">{t.studio.fieldUsage}</label>
                      <textarea
                        rows={3}
                        value={prod.usage}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            products: prev.products.map((p, i) => (i === idx ? { ...p, usage: e.target.value } : p)),
                          }))
                        }
                        className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          products: prev.products.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.studio.deleteItem}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Promotions & Travel Editor */}
      {activeTab === 'promos' && (
        <div className="space-y-6">
          <button
            type="button"
            onClick={addPromo}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg"
          >
            <Plus className="w-4 h-4" />
            <span>{t.studio.addNew}</span>
          </button>

          {draft.promotions.map((promo, idx) => (
            <div key={promo.id} className="bg-white border border-[#11221B]/10 rounded-xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-3 space-y-3">
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#F2F4F0]">
                  <ResilientImage src={promo.imageUrl} alt={promo.title} className="w-full h-full object-cover" />
                </div>
                <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-[#0F4C3A] bg-[#F2F4F0] hover:bg-[#E5E9E2] rounded-lg cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{t.studio.uploadPhoto}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        readFileAsDataUrl(file, (url) => {
                          setDraft((prev) => ({
                            ...prev,
                            promotions: prev.promotions.map((p, i) => (i === idx ? { ...p, imageUrl: url } : p)),
                          }));
                        });
                      }
                    }}
                  />
                </label>
              </div>
              <div className="lg:col-span-9 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={promo.title}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        promotions: prev.promotions.map((p, i) => (i === idx ? { ...p, title: e.target.value } : p)),
                      }))
                    }
                    className="sm:col-span-2 px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                  />
                  <select
                    value={promo.type}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        promotions: prev.promotions.map((p, i) =>
                          i === idx ? { ...p, type: e.target.value as 'travel' | 'promo' } : p
                        ),
                      }))
                    }
                    className="px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                  >
                    <option value="travel">{t.studio.promoTypeTravel}</option>
                    <option value="promo">{t.studio.promoTypePromo}</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={promo.destination}
                    placeholder={t.studio.placeholderDestination}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        promotions: prev.promotions.map((p, i) =>
                          i === idx ? { ...p, destination: e.target.value } : p
                        ),
                      }))
                    }
                    className="px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                  />
                  <input
                    type="text"
                    value={promo.dateRange}
                    placeholder={t.studio.placeholderPeriod}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        promotions: prev.promotions.map((p, i) => (i === idx ? { ...p, dateRange: e.target.value } : p)),
                      }))
                    }
                    className="px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                  />
                </div>
                <textarea
                  rows={2}
                  value={promo.conditions}
                  placeholder={t.studio.placeholderConditions}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      promotions: prev.promotions.map((p, i) => (i === idx ? { ...p, conditions: e.target.value } : p)),
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        promotions: prev.promotions.filter((_, i) => i !== idx),
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.studio.deleteItem}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* News Editor */}
      {activeTab === 'news' && (
        <div className="space-y-6">
          <button
            type="button"
            onClick={addNews}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg"
          >
            <Plus className="w-4 h-4" />
            <span>{t.studio.addNew}</span>
          </button>

          {draft.news.map((item, idx) => (
            <div key={item.id} className="bg-white border border-[#11221B]/10 rounded-xl p-6 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      news: prev.news.map((n, i) => (i === idx ? { ...n, title: e.target.value } : n)),
                    }))
                  }
                  className="sm:col-span-2 px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                />
                <input
                  type="date"
                  value={item.date}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      news: prev.news.map((n, i) => (i === idx ? { ...n, date: e.target.value } : n)),
                    }))
                  }
                  className="px-3 py-2 text-sm font-mono bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                />
              </div>
              <textarea
                rows={2}
                value={item.summary}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    news: prev.news.map((n, i) => (i === idx ? { ...n, summary: e.target.value } : n)),
                  }))
                }
                className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
              />
              <textarea
                rows={3}
                value={item.body}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    news: prev.news.map((n, i) => (i === idx ? { ...n, body: e.target.value } : n)),
                  }))
                }
                className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({ ...prev, news: prev.news.filter((_, i) => i !== idx) }))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.studio.deleteItem}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Academy Editor */}
      {activeTab === 'academy' && (
        <div className="space-y-6">
          <button
            type="button"
            onClick={addLesson}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg"
          >
            <Plus className="w-4 h-4" />
            <span>{t.studio.addNew}</span>
          </button>

          {draft.lessons.map((lesson, idx) => (
            <div key={lesson.id} className="bg-white border border-[#11221B]/10 rounded-xl p-6 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={lesson.title}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      lessons: prev.lessons.map((l, i) => (i === idx ? { ...l, title: e.target.value } : l)),
                    }))
                  }
                  className="sm:col-span-2 px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                />
                <select
                  value={lesson.topic}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      lessons: prev.lessons.map((l, i) =>
                        i === idx ? { ...l, topic: e.target.value as LessonTopic } : l
                      ),
                    }))
                  }
                  className="px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                >
                  <option value="marketing">{t.academy.topicMarketing}</option>
                  <option value="product">{t.academy.topicProduct}</option>
                  <option value="sales">{t.academy.topicSales}</option>
                  <option value="psychology">{t.academy.topicPsychology}</option>
                  <option value="leadership">{t.academy.topicLeadership}</option>
                </select>
                <input
                  type="text"
                  value={lesson.duration}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      lessons: prev.lessons.map((l, i) => (i === idx ? { ...l, duration: e.target.value } : l)),
                    }))
                  }
                  className="px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                />
              </div>
              <input
                type="url"
                value={lesson.videoUrl}
                placeholder={t.studio.placeholderVideoUrl}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    lessons: prev.lessons.map((l, i) => (i === idx ? { ...l, videoUrl: e.target.value } : l)),
                  }))
                }
                className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
              />
              <textarea
                rows={2}
                value={lesson.summary}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    lessons: prev.lessons.map((l, i) => (i === idx ? { ...l, summary: e.target.value } : l)),
                  }))
                }
                className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      lessons: prev.lessons.filter((_, i) => i !== idx),
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.studio.deleteItem}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Corporate Info Editor */}
      {activeTab === 'corporate' && (
        <div className="bg-white border border-[#11221B]/10 rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#11221B]/70 mb-1">{t.studio.corpMission}</label>
              <input
                type="text"
                value={draft.corporate.mission}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    corporate: { ...prev.corporate, mission: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#11221B]/70 mb-1">{t.studio.corpTenet}</label>
              <input
                type="text"
                value={draft.corporate.tenet}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    corporate: { ...prev.corporate, tenet: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#11221B]/70 mb-1">{t.studio.corpHistory}</label>
            <textarea
              rows={4}
              value={draft.corporate.historySummary}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  corporate: { ...prev.corporate, historySummary: e.target.value },
                }))
              }
              className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#11221B]/70 mb-1">{t.studio.corpVideoUrl}</label>
            <input
              type="url"
              value={draft.corporate.featuredVideoUrl ?? ''}
              placeholder="https://youtu.be/..."
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  corporate: { ...prev.corporate, featuredVideoUrl: e.target.value },
                }))
              }
              className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#11221B]/70 mb-1">{t.studio.corpAutoBonus}</label>
            <textarea
              rows={3}
              value={draft.corporate.autoBonusSummary}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  corporate: { ...prev.corporate, autoBonusSummary: e.target.value },
                }))
              }
              className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Contacts & Socials Editor */}
      {activeTab === 'contacts' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#11221B]/10 rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#11221B]/70 mb-1">{t.contacts.phoneLabel}</label>
              <input
                type="text"
                value={draft.contacts.primaryPhone}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    contacts: { ...prev.contacts, primaryPhone: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#11221B]/70 mb-1">{t.contacts.whatsappLabel}</label>
              <input
                type="text"
                value={draft.contacts.whatsappNumber}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    contacts: { ...prev.contacts, whatsappNumber: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#11221B]/70 mb-1">{t.contacts.emailLabel}</label>
              <input
                type="email"
                value={draft.contacts.email}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    contacts: { ...prev.contacts, email: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#11221B]/70 mb-1">{t.studio.contactAuthor}</label>
              <input
                type="text"
                value={draft.contacts.projectAuthor}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    contacts: { ...prev.contacts, projectAuthor: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
              />
            </div>
          </div>

          <div className="bg-white border border-[#11221B]/10 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#11221B]">{t.studio.socialsHeading}</h2>
            {draft.socials.map((soc, idx) => (
              <div key={soc.id} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                <div className="text-sm font-semibold text-[#0F4C3A]">{soc.label}</div>
                <input
                  type="text"
                  value={soc.handle}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      socials: prev.socials.map((s, i) => (i === idx ? { ...s, handle: e.target.value } : s)),
                    }))
                  }
                  className="px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                />
                <input
                  type="url"
                  value={soc.url}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      socials: prev.socials.map((s, i) => (i === idx ? { ...s, url: e.target.value } : s)),
                    }))
                  }
                  className="px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg"
                />
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#11221B]/10 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#11221B]">{t.studio.centersHeading}</h2>
              <button
                type="button"
                onClick={() => {
                  const newCenter: ServiceCenter = {
                    id: `sc-${Date.now()}`,
                    country: t.register.defaultCountry,
                    city: t.studio.placeholderCity,
                    name: t.studio.placeholderCenterName,
                    address: t.studio.placeholderAddress,
                    phone: '+996 555 000 000',
                    whatsapp: '996555000000',
                    hours: '10:00 – 19:00',
                  };
                  setDraft((prev) => ({
                    ...prev,
                    serviceCenters: [newCenter, ...prev.serviceCenters],
                  }));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F4C3A] rounded-lg"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.studio.addNew}</span>
              </button>
            </div>
            {draft.serviceCenters.map((sc, idx) => (
              <div key={sc.id} className="p-4 rounded-lg bg-[#FAFAF7] border border-[#11221B]/10 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={sc.country}
                    placeholder={t.studio.placeholderCountry}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        serviceCenters: prev.serviceCenters.map((c, i) =>
                          i === idx ? { ...c, country: e.target.value } : c
                        ),
                      }))
                    }
                    className="px-3 py-2 text-xs bg-white border border-[#11221B]/15 rounded-lg"
                  />
                  <input
                    type="text"
                    value={sc.city}
                    placeholder={t.studio.placeholderCity}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        serviceCenters: prev.serviceCenters.map((c, i) =>
                          i === idx ? { ...c, city: e.target.value } : c
                        ),
                      }))
                    }
                    className="px-3 py-2 text-xs bg-white border border-[#11221B]/15 rounded-lg"
                  />
                  <input
                    type="text"
                    value={sc.phone}
                    placeholder={t.studio.placeholderPhone}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        serviceCenters: prev.serviceCenters.map((c, i) =>
                          i === idx ? { ...c, phone: e.target.value } : c
                        ),
                      }))
                    }
                    className="px-3 py-2 text-xs bg-white border border-[#11221B]/15 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={sc.name}
                    placeholder={t.studio.placeholderCenterName}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        serviceCenters: prev.serviceCenters.map((c, i) =>
                          i === idx ? { ...c, name: e.target.value } : c
                        ),
                      }))
                    }
                    className="px-3 py-2 text-xs bg-white border border-[#11221B]/15 rounded-lg"
                  />
                  <input
                    type="text"
                    value={sc.address}
                    placeholder={t.studio.placeholderAddress}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        serviceCenters: prev.serviceCenters.map((c, i) =>
                          i === idx ? { ...c, address: e.target.value } : c
                        ),
                      }))
                    }
                    className="px-3 py-2 text-xs bg-white border border-[#11221B]/15 rounded-lg"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        serviceCenters: prev.serviceCenters.filter((_, i) => i !== idx),
                      }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.studio.deleteItem}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submitted Partner Applications */}
      {activeTab === 'partners' && (
        <div className="bg-white border border-[#11221B]/10 rounded-xl overflow-x-auto">
          {partners.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#11221B]/65">
              {t.studio.noPartnersYet}
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#11221B]/10 bg-[#F2F4F0]/70 text-xs font-semibold text-[#11221B]/75">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">{t.register.fullName}</th>
                  <th className="py-3 px-4">{t.register.country}</th>
                  <th className="py-3 px-4">{t.register.phone}</th>
                  <th className="py-3 px-4">{t.studio.statusCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#11221B]/10">
                {partners.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#0F4C3A]">{p.id}</td>
                    <td className="py-3 px-4 font-medium text-[#11221B]">{p.fullName}</td>
                    <td className="py-3 px-4 text-[#11221B]/80">
                      {p.country} {p.city ? `· ${p.city}` : ''}
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums text-xs">{p.phone}</td>
                    <td className="py-3 px-4">
                      <select
                        value={p.status}
                        onChange={(e) =>
                          onUpdatePartnerStatus(p.id, e.target.value as PartnerApplication['status'])
                        }
                        className="px-2.5 py-1.5 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-md"
                      >
                        <option value="new">{t.studio.statusNew}</option>
                        <option value="contacted">{t.studio.statusContacted}</option>
                        <option value="onboarded">{t.studio.statusOnboarded}</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};
