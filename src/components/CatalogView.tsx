import React, { useMemo, useState } from 'react';
import { Plus, Search, ShoppingBag, X } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { CorporateProfile, LanguageCode, ProductCategory, ProductItem } from '../types/cms';
import { formatSom, getProductPriceSom } from '../utils/currency';
import { ResilientImage } from './ResilientImage';

interface CatalogViewProps {
  products: ProductItem[];
  corporate: CorporateProfile;
  t: TranslationDict;
  language?: LanguageCode;
  selectedProduct: ProductItem | null;
  onSelectProduct: (product: ProductItem | null) => void;
  onAddToBag: (product: ProductItem) => void;
}

const CATEGORIES: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'sealuxe', label: 'Sealuxe' },
  { id: 'carich', label: 'Carich' },
  { id: 'ilife', label: 'iLife' },
  { id: 'nilrich', label: 'Nilrich' },
  { id: 'kardli', label: 'Kardli' },
  { id: 'chaneri', label: 'Chaneri' },
  { id: 'marvisia', label: 'Marvisia' },
  { id: 'cabevin', label: 'Cabevin' },
];

export const CatalogView: React.FC<CatalogViewProps> = ({
  products,
  corporate,
  t,
  language,
  selectedProduct,
  onSelectProduct,
  onAddToBag,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | ProductCategory>('all');

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.toLowerCase().includes(q)
      );
    });
  }, [products, category, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8">
        {/* Header */}
      <div className="max-w-3xl mb-8">
        <h1
          className="font-editorial font-semibold text-[#11221B] leading-tight mb-3"
          style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
        >
          {t.catalog.title}
        </h1>
        <p className="text-base text-[#11221B]/75 leading-relaxed">{t.catalog.subtitle}</p>
        <p className="text-sm font-medium text-[#0F4C3A] mt-3">{t.catalog.originSummary}</p>
        <p className="text-xs text-[#11221B]/65 mt-1.5">
          {corporate.assortmentCount} · {t.catalog.certificatesLabel}: {corporate.certificates.join(', ')}
        </p>
      </div>

      {/* 6 Countries & 8 Flagship Brands Quick Overview */}
      <div className="mb-8 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {corporate.countryProductLines.map((line) => (
            <div key={line.country} className="p-4 bg-white border border-[#11221B]/10 rounded-xl">
              <div className="text-sm font-semibold text-[#0F4C3A] mb-1">{line.country}</div>
              <p className="text-xs text-[#11221B]/75 leading-relaxed">{line.specialty}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {corporate.brandPortfolio.map((item) => {
            const active = category === item.category;
            return (
              <button
                key={item.brand}
                type="button"
                onClick={() => setCategory(active ? 'all' : item.category)}
                className={`text-left p-3 rounded-xl border transition-colors ${
                  active
                    ? 'bg-[#0F4C3A] text-white border-[#0F4C3A]'
                    : 'bg-[#F2F4F0] text-[#11221B] border-[#11221B]/10 hover:border-[#0F4C3A]'
                }`}
              >
                <div className="text-xs font-semibold truncate">{item.brand}</div>
                <div className={`text-[11px] truncate ${active ? 'text-[#D4A853]' : 'text-[#11221B]/60'}`}>
                  {item.country}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#11221B]/10 mb-8">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F0] rounded-lg border border-[#11221B]/10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                category === cat.id
                  ? 'bg-white text-[#0F4C3A] shadow-sm'
                  : 'text-[#11221B]/70 hover:text-[#11221B]'
              }`}
            >
              {cat.id === 'all' ? t.catalog.allCategories : cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#11221B]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.catalog.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
          />
        </div>
      </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center text-sm text-[#11221B]/65 bg-white border border-[#11221B]/10 rounded-xl">
          {t.catalog.searchPlaceholder}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="bg-white border border-[#11221B]/10 rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div
                  onClick={() => onSelectProduct(product)}
                  className="relative aspect-[4/3] bg-[#F2F4F0] overflow-hidden cursor-pointer"
                >
                  <ResilientImage
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute bottom-3 right-3 bg-[#0F4C3A]/95 text-white px-2.5 py-1 rounded-lg shadow-sm border border-[#D4A853]/40 font-mono tabular-nums text-xs font-semibold">
                    {formatSom(getProductPriceSom(product), language)}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-[#11221B]/60 mb-2">
                    <span className="font-semibold text-[#0F4C3A]">{product.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.unit}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.inStock ? t.catalog.inStock : t.catalog.outOfStock}</span>
                  </div>
                  <h2
                    onClick={() => onSelectProduct(product)}
                    className="text-base font-semibold text-[#11221B] leading-snug mb-2 cursor-pointer hover:text-[#0F4C3A]"
                  >
                    {product.name}
                  </h2>
                  <p className="text-sm text-[#11221B]/70 line-clamp-2 mb-4">{product.description}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#11221B]/10 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono tabular-nums text-lg font-semibold text-[#0F4C3A]">
                    {formatSom(getProductPriceSom(product), language)}
                  </div>
                  <div className="font-mono tabular-nums text-xs text-[#B8862D]">
                    {product.pv} PV
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="px-3 py-2 text-xs font-medium text-[#11221B] bg-[#F2F4F0] hover:bg-[#E5E9E2] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.catalog.detailsBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToBag(product)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.catalog.addToBagBtn}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Product Detail Modal (Ingredients, Usage, Price) */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.name}
        >
          <div className="bg-[#FAFAF7] border border-[#11221B]/15 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5 bg-[#F2F4F0] min-h-[240px]">
              <ResilientImage
                src={selectedProduct.imageUrl}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="text-xs text-[#11221B]/65">
                    <span className="font-semibold text-[#0F4C3A]">{selectedProduct.brand}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{selectedProduct.unit}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{selectedProduct.pv} PV</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(null)}
                    className="p-2 rounded-lg text-[#11221B]/70 hover:bg-[#F2F4F0]"
                    aria-label={t.catalog.close}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h2 className="font-editorial text-2xl font-semibold text-[#11221B] leading-snug mb-3">
                  {selectedProduct.name}
                </h2>
                <p className="text-sm text-[#11221B]/80 leading-relaxed mb-5">
                  {selectedProduct.description}
                </p>

                <div className="space-y-4 border-t border-[#11221B]/10 pt-4 text-sm">
                  <div>
                    <h3 className="text-xs font-semibold text-[#0F4C3A] mb-1">
                      {t.catalog.ingredientsLabel}
                    </h3>
                    <p className="text-[#11221B]/80 leading-relaxed">{selectedProduct.ingredients}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#0F4C3A] mb-1">
                      {t.catalog.usageLabel}
                    </h3>
                    <p className="text-[#11221B]/80 leading-relaxed">{selectedProduct.usage}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#11221B]/10 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F4C3A]">
                    {formatSom(getProductPriceSom(selectedProduct), language)}
                  </div>
                  <div className="text-xs text-[#11221B]/60">
                    {selectedProduct.inStock ? t.catalog.inStock : t.catalog.outOfStock}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(selectedProduct);
                    onSelectProduct(null);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t.catalog.addToBagBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
