import React, { useMemo, useState } from 'react';
import { ArrowRight, Award, Building2, Car, ExternalLink, Globe2, GraduationCap, Plane, Search, Share2, ShieldCheck, TrendingUp } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { CmsData, LanguageCode, NavTab, ProductItem } from '../types/cms';
import { formatSom, getProductPriceSom } from '../utils/currency';
import { toYouTubeEmbedUrl, toYouTubeWatchUrl } from '../utils/youtube';
import { CountryFlag } from './CountryFlag';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  cms: CmsData;
  t: TranslationDict;
  language?: LanguageCode;
  onNavigate: (tab: NavTab) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ cms, t, language, onNavigate, onSelectProduct }) => {
  const { corporate, products, news } = cms;
  const featuredProducts = products.slice(0, 3);
  const [countryQuery, setCountryQuery] = useState('');

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase();
    const list = corporate.officialCountries ?? [];
    if (!q) return list;
    return list.filter((c) => c.toLowerCase().includes(q));
  }, [corporate.officialCountries, countryQuery]);

  const ecosystemLinks: { id: NavTab; title: string; desc: string; icon: React.ReactNode }[] = [
    {
      id: 'marketing',
      title: t.marketing.title,
      desc: t.home.ecoMarketingDesc,
      icon: <TrendingUp className="w-5 h-5 text-[#0F4C3A]" />,
    },
    {
      id: 'travel',
      title: t.travel.title,
      desc: t.home.ecoTravelDesc,
      icon: <Plane className="w-5 h-5 text-[#0F4C3A]" />,
    },
    {
      id: 'autobonus',
      title: t.autobonus.title,
      desc: t.home.ecoAutobonusDesc,
      icon: <Car className="w-5 h-5 text-[#0F4C3A]" />,
    },
    {
      id: 'academy',
      title: t.academy.title,
      desc: t.home.ecoAcademyDesc,
      icon: <GraduationCap className="w-5 h-5 text-[#0F4C3A]" />,
    },
    {
      id: 'socials',
      title: t.socials.title,
      desc: t.home.ecoSocialsDesc,
      icon: <Share2 className="w-5 h-5 text-[#0F4C3A]" />,
    },
    {
      id: 'contacts',
      title: t.contacts.title,
      desc: t.home.ecoContactsDesc,
      icon: <Building2 className="w-5 h-5 text-[#0F4C3A]" />,
    },
  ];

  return (
    <div>
      {/* Hero Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 lg:pt-10 lg:pb-10">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-white/80 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-xs font-medium tracking-wide text-[#B8862D] mb-4">
              {t.hero.kicker}
            </p>
            <h1
              className="font-editorial font-semibold text-[#11221B] leading-[1.08] tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', textWrap: 'balance' }}
            >
              {t.hero.title}
            </h1>
            <p className="text-base sm:text-lg text-[#11221B]/75 leading-relaxed max-w-xl mb-8">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.primaryBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0F4C3A] bg-[#F2F4F0] hover:bg-[#E5E9E2] border border-[#0F4C3A]/20 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.hero.secondaryBtn}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center">
            <div className="w-full rounded-2xl overflow-hidden border border-[#11221B]/10 bg-white">
              <div className="aspect-video w-full bg-white overflow-hidden">
                <ResilientImage
                  src="/assets/aistudio/_____________da18f08c.jpeg"
                  alt="Greenleaf Family — Born for Beauty"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#14281D] text-white px-6 py-4 sm:px-7 sm:py-5 border-t border-[#11221B]/10">
                <p className="text-xs text-[#D4A853] font-medium mb-1">
                  {corporate.officialName}
                </p>
                <p className="text-sm sm:text-base font-medium text-white/95">
                  {corporate.tenet}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Verified KPI Strip below Hero */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-b border-[#11221B]/10 py-6">
          <div className="px-2">
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#0F4C3A]">
              {corporate.foundedYear}
            </div>
            <div className="text-xs sm:text-sm text-[#11221B]/70 mt-1">{t.hero.statFounded}</div>
          </div>
          <div className="px-2">
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#0F4C3A]">
              {corporate.campusArea}
            </div>
            <div className="text-xs sm:text-sm text-[#11221B]/70 mt-1">{t.hero.statCampus}</div>
          </div>
          <div className="px-2">
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#0F4C3A]">
              {corporate.investment}
            </div>
            <div className="text-xs sm:text-sm text-[#11221B]/70 mt-1">{t.hero.statInvestment}</div>
          </div>
          <div className="px-2">
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#0F4C3A]">
              {corporate.licenseDate}
            </div>
            <div className="text-xs sm:text-sm text-[#11221B]/70 mt-1">{t.hero.statLicense}</div>
          </div>
        </div>
        </div>
      </section>

      {/* Corporate Mission, History & R&D */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-[#14281D] text-white rounded-3xl py-12 px-6 sm:px-10 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-[#D4A853] mb-3">
                {t.home.missionLabel}
              </p>
              <h2
                className="font-editorial font-semibold text-white leading-tight mb-6"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                «{corporate.mission}»
              </h2>
              <div className="space-y-3 text-sm text-white/80">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#D4A853] shrink-0 mt-0.5" />
                  <span>{t.home.rdTitle}: {corporate.rdPartners}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-[#D4A853] shrink-0 mt-0.5" />
                  <span>{t.home.modelTitle}: {corporate.businessModel}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Globe2 className="w-5 h-5 text-[#D4A853] shrink-0 mt-0.5" />
                  <span>{corporate.headquarters}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">{t.home.historyTitle}</h3>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  {corporate.historySummary}
                </p>
                <p className="text-sm text-white/80 leading-relaxed">
                  {corporate.plantationsAndLabs}
                </p>
                <p className="text-sm text-white/80 leading-relaxed">
                  {corporate.mlmPreparationYears}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/15 pt-5">
                <div>
                  <div className="text-xs font-medium text-[#D4A853] mb-1.5">{t.home.certificatesLabel}</div>
                  <div className="text-sm font-semibold text-white">
                    {corporate.certificates.join(' · ')}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#D4A853] mb-1.5">{t.home.assortmentLabel}</div>
                  <div className="text-sm font-semibold text-white">
                    {corporate.assortmentCount}
                  </div>
                </div>
              </div>

              <div className="border-t border-white/15 pt-5 space-y-3">
                <div>
                  <h4 className="text-xs font-medium text-[#D4A853] mb-2">
                    {t.home.partnerCountriesTitle}
                  </h4>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-white/90">
                    {corporate.partnerCustomerCountries.map((country, idx) => (
                      <span key={country} className="inline-flex items-center gap-2">
                        {idx > 0 && <span className="text-[#D4A853]" aria-hidden="true">·</span>}
                        <span>{country}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-medium text-[#D4A853] mb-2">
                    {t.home.regionsTitle} — {t.home.officialCountSuffix.replace('{count}', String(corporate.officialCountries?.length ?? 42))}
                  </h4>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-white/85">
                    {corporate.internationalRegions.map((region, idx) => (
                      <span key={region} className="inline-flex items-center gap-2">
                        {idx > 0 && <span className="text-[#D4A853]" aria-hidden="true">·</span>}
                        <span>{region}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Video Presentation */}
      {corporate.featuredVideoUrl && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium text-[#B8862D]">
                {t.home.videoKicker}
              </p>
              <h2
                className="font-editorial font-semibold text-[#11221B] leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', textWrap: 'balance' }}
              >
                {t.home.videoTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#11221B]/75 leading-relaxed">
                {t.home.videoDesc}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={toYouTubeWatchUrl(corporate.featuredVideoUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors"
                >
                  <span>{t.home.watchYoutube}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('academy');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-3 text-xs font-medium text-[#0F4C3A] bg-[#F2F4F0] hover:bg-[#E5E9E2] rounded-lg transition-colors"
                >
                  {t.nav.academy}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#14281D] border border-[#11221B]/10">
                <iframe
                  src={toYouTubeEmbedUrl(corporate.featuredVideoUrl)}
                  title="GreenLeaf Video Presentation"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Official Coverage: 42 Countries (Printed Colored Typography + Crisp Vector Flags) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#11221B]/10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-gradient-to-r from-[#2E981B] via-[#3FB524] to-[#55CA2E] text-white shadow-xs">
                <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
                  <circle cx="18" cy="18" r="17" fill="#FFFFFF" />
                  <path d="M18 4 C21 9 21 13 18 17 C15 13 15 9 18 4 Z" fill="#3FB524" />
                  <path d="M18 32 C21 27 21 23 18 19 C15 23 15 27 18 32 Z" fill="#3FB524" />
                  <path d="M4 18 C9 15 13 15 17 18 C13 21 9 21 4 18 Z" fill="#2E981B" />
                  <path d="M32 18 C27 15 23 15 19 18 C23 21 27 21 32 18 Z" fill="#2E981B" />
                  <path d="M8 8 C12.5 9.5 15 12 16.5 16.5 C12 15 9.5 12.5 8 8 Z" fill="#4BA7C6" />
                  <path d="M28 8 C23.5 9.5 21 12 19.5 16.5 C24 15 26.5 12.5 28 8 Z" fill="#4BA7C6" />
                  <path d="M8 28 C12.5 26.5 15 24 16.5 19.5 C12 21 9.5 23.5 8 28 Z" fill="#4BA7C6" />
                  <path d="M28 28 C23.5 26.5 21 24 19.5 19.5 C24 21 26.5 23.5 28 28 Z" fill="#4BA7C6" />
                </svg>
                <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight">
                  Greenleaf
                </span>
                <span className="text-white/75" aria-hidden="true">·</span>
                <span className="text-xs sm:text-sm font-medium text-white/95">
                  {t.home.coverageKicker}
                </span>
              </div>

              <h2
                className="font-editorial font-bold text-[#9B1C24] leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.6rem)', textWrap: 'balance' }}
              >
                {t.home.coverageTitle.replace('{count}', String(corporate.officialCountries?.length ?? 42))}
              </h2>
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search className="w-4 h-4 text-[#0F4C3A]/60 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={countryQuery}
                onChange={(e) => setCountryQuery(e.target.value)}
                placeholder={t.home.countrySearchPlaceholder}
                className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm bg-[#F3FAF0] border border-[#0F4C3A]/20 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
              />
            </div>
          </div>

          {filteredCountries.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-5">
              {filteredCountries.map((country) => {
                const originalIdx = (corporate.officialCountries ?? []).indexOf(country);
                return (
                  <div
                    key={country}
                    className="group p-2.5 bg-[#FAFCF9] hover:bg-[#F1FAEC] border border-[#11221B]/10 hover:border-[#2E981B]/40 rounded-xl transition-colors flex flex-col items-center text-center gap-2"
                  >
                    <CountryFlag
                      countryName={country}
                      className="transition-transform duration-200 group-hover:-translate-y-0.5"
                    />
                    <div className="w-full flex items-center justify-center gap-1.5 leading-tight">
                      <span className="font-mono tabular-nums text-[11px] font-semibold text-[#B8862D] shrink-0">
                        {String((originalIdx >= 0 ? originalIdx : 0) + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs sm:text-[13px] font-semibold text-[#0F4C3A] truncate">
                        {country}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center text-sm text-[#11221B]/70">
              <button
                type="button"
                onClick={() => setCountryQuery('')}
                className="px-4 py-2 text-xs font-semibold text-[#0F4C3A] bg-[#F1FAEC] hover:bg-[#E2F5D8] border border-[#0F4C3A]/20 rounded-lg transition-colors"
              >
                {countryQuery} ×
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 6 Countries & GreenLeaf Family Brand Portfolio */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-10">
          <div className="mb-8">
            <p className="text-xs font-medium text-[#B8862D] mb-2">
              {t.home.familyKicker}
            </p>
            <h2
              className="font-editorial font-semibold text-[#11221B] leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {t.home.familyTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#11221B]/75 mt-2 max-w-3xl">
              {t.home.familySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {corporate.countryProductLines.map((line, idx) => (
              <div key={line.country} className="p-5 bg-[#F3FAF0] border border-[#11221B]/10 rounded-xl">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-base font-semibold text-[#0F4C3A]">{line.country}</span>
                <span className="font-mono tabular-nums text-xs text-[#B8862D]">0{idx + 1}</span>
              </div>
              <p className="text-sm text-[#11221B]/80 leading-relaxed">{line.specialty}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {corporate.brandPortfolio.map((b) => (
            <button
              key={b.brand}
              type="button"
              onClick={() => {
                onNavigate('catalog');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left p-4 bg-[#F2F4F0] hover:bg-[#E5E9E2] border border-[#11221B]/10 rounded-xl transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[#11221B]/65 mb-1">
                <span className="font-semibold text-[#0F4C3A]">{b.brand}</span>
                <span>{b.country}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#11221B]/85 leading-snug">{b.focus}</p>
            </button>
          ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2
              className="font-editorial font-semibold text-[#11221B] leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              {t.home.featuredProductsTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#11221B]/70 mt-2 max-w-2xl">
              {t.home.featuredProductsSub}
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#0F4C3A] mt-2">
              {t.catalog.originSummary}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F4C3A] hover:text-[#B8862D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.home.viewAllCatalog}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="group cursor-pointer bg-white border border-[#11221B]/10 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-[#F2F4F0] overflow-hidden">
                <ResilientImage
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute bottom-3 right-3 bg-[#0F4C3A]/95 text-white px-2.5 py-1 rounded-lg shadow-sm border border-[#D4A853]/40 font-mono tabular-nums text-xs font-semibold">
                  {formatSom(getProductPriceSom(product), language)}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#11221B]/60 mb-2">
                    <span className="font-medium text-[#0F4C3A]">{product.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.unit}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{product.pv} PV</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#11221B] leading-snug mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#11221B]/70 line-clamp-2">{product.description}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-[#11221B]/10 flex items-center justify-between">
                  <span className="font-mono tabular-nums text-lg font-semibold text-[#0F4C3A]">
                    {formatSom(getProductPriceSom(product), language)}
                  </span>
                  <span className="text-xs font-medium text-[#B8862D] group-hover:underline">
                    {t.catalog.detailsBtn}
                  </span>
                </div>
              </div>
            </article>
          ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Directory + Latest News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="bg-[#F1FAEC] border border-white/80 shadow-sm rounded-3xl p-6 sm:p-10 space-y-14">
          <div>
            <h2
              className="font-editorial font-semibold text-[#11221B] mb-8"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
            >
              {t.home.quickLinksTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ecosystemLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left p-5 bg-white border border-[#11221B]/10 rounded-xl hover:border-[#0F4C3A] transition-colors flex items-start gap-4"
                >
                  <div className="p-2.5 rounded-lg bg-[#F2F4F0] shrink-0">{item.icon}</div>
                  <div>
                    <div className="text-base font-semibold text-[#11221B]">{item.title}</div>
                    <div className="text-xs text-[#11221B]/65 mt-1">{item.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* News */}
          {news.length > 0 && (
            <div>
              <div className="mb-8">
                <h2
                  className="font-editorial font-semibold text-[#11221B]"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
                >
                  {t.home.newsTitle}
                </h2>
                <p className="text-sm text-[#11221B]/70 mt-1">{t.home.newsSub}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {news.map((item) => (
                  <article
                    key={item.id}
                    className="bg-white border border-[#11221B]/10 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#E5E9E2]">
                      <ResilientImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7 p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#11221B]/60 mb-2">
                          <span>{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{item.date}</span>
                        </div>
                        <h3 className="text-base font-semibold text-[#11221B] leading-snug mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#11221B]/75 leading-relaxed">{item.summary}</p>
                      </div>
                      <p className="text-xs text-[#11221B]/60 mt-4 pt-3 border-t border-[#11221B]/10">
                        {item.body}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
