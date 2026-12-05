import React, { useMemo, useState } from 'react';
import { Calculator, Layers, Repeat, Users } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { CmsData, LanguageCode } from '../types/cms';
import { formatSom, usdToSom } from '../utils/currency';

interface MarketingViewProps {
  cms: CmsData;
  t: TranslationDict;
  language?: LanguageCode;
}

export const MarketingView: React.FC<MarketingViewProps> = ({ cms, t, language }) => {
  const [incomeFilter, setIncomeFilter] = useState<'all' | 'active' | 'passive' | 'hybrid'>('all');
  const [personalPv, setPersonalPv] = useState<number>(60);
  const [minorBranchPv, setMinorBranchPv] = useState<number>(3200);
  const [activePartners, setActivePartners] = useState<number>(45);

  const filteredLevels = useMemo(() => {
    if (incomeFilter === 'all') return cms.marketingLevels;
    return cms.marketingLevels.filter((lvl) => lvl.incomeType === incomeFilter);
  }, [cms.marketingLevels, incomeFilter]);

  // Illustrative hybrid estimation combining binary minor branch + depth passive + personal cashback
  const estimatedMonthlyUsd = useMemo(() => {
    const personalCashback = personalPv * 0.12;
    const binaryBonus = minorBranchPv * 0.1;
    const depthPassive = activePartners * 3.8;
    return personalCashback + binaryBonus + depthPassive;
  }, [personalPv, minorBranchPv, activePartners]);

  const formatTypeLabel = (type: 'active' | 'passive' | 'hybrid') => {
    if (type === 'active') return t.marketing.typeActive;
    if (type === 'passive') return t.marketing.typePassive;
    return t.marketing.typeHybrid;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* Header */}
      <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8">
        <div className="max-w-3xl">
          <h1
            className="font-editorial font-semibold text-[#11221B] leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
          >
            {t.marketing.title}
          </h1>
          <p className="text-base sm:text-lg text-[#11221B]/75 leading-relaxed">
            {t.marketing.subtitle}
          </p>
        </div>
      </div>

      {/* 3 Pillars */}
      <section className="bg-[#F1FAEC] border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-[#11221B] mb-5">{t.marketing.pillarsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white border border-[#11221B]/10 rounded-xl">
            <Users className="w-5 h-5 text-[#0F4C3A] mb-3" />
            <h3 className="text-base font-semibold text-[#11221B] mb-2">{t.marketing.activeIncome}</h3>
            <p className="text-sm text-[#11221B]/75 leading-relaxed">
              {t.marketing.activeIncomeDesc}
            </p>
          </div>
          <div className="p-6 bg-white border border-[#11221B]/10 rounded-xl">
            <Layers className="w-5 h-5 text-[#0F4C3A] mb-3" />
            <h3 className="text-base font-semibold text-[#11221B] mb-2">{t.marketing.passiveIncome}</h3>
            <p className="text-sm text-[#11221B]/75 leading-relaxed">
              {t.marketing.passiveIncomeDesc}
            </p>
          </div>
          <div className="p-6 bg-white border border-[#11221B]/10 rounded-xl">
            <Repeat className="w-5 h-5 text-[#0F4C3A] mb-3" />
            <h3 className="text-base font-semibold text-[#11221B] mb-2">{t.marketing.hybridModel}</h3>
            <p className="text-sm text-[#11221B]/75 leading-relaxed">
              {t.marketing.hybridModelDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Starter Package ($400 -> $1,500 Voucher) & Key Advantages */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-white border border-[#11221B]/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#B8862D] mb-2">
              {t.marketing.starterKicker}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#11221B] leading-snug mb-3">
              {t.marketing.starterEntryLabel} {formatSom(usdToSom(cms.corporate.starterPackage.entryPriceUsd), language)} · {t.marketing.starterVoucherLabel} {formatSom(usdToSom(cms.corporate.starterPackage.voucherBonusUsd), language)}
            </h2>
            <p className="text-sm text-[#11221B]/80 leading-relaxed">
              {cms.corporate.starterPackage.summary}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#11221B]/10">
            <div>
              <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F4C3A]">
                {cms.corporate.starterPackage.productDiscountPercent}%
              </div>
              <div className="text-xs text-[#11221B]/65 mt-0.5">{t.marketing.starterDiscountLabel}</div>
            </div>
            <div>
              <div className="font-mono tabular-nums text-2xl font-semibold text-[#B8862D]">
                {cms.corporate.starterPackage.cashbackPercent}%
              </div>
              <div className="text-xs text-[#11221B]/65 mt-0.5">{t.marketing.starterCashbackLabel}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#11221B]/10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="font-editorial text-2xl font-semibold text-[#11221B]">
              {t.marketing.highlightsTitle}
            </h2>
            <span className="font-mono tabular-nums text-xs font-semibold text-[#0F4C3A]">
              {t.marketing.highlightsMeta}
            </span>
          </div>
          <ul className="space-y-3 text-sm text-[#11221B]/85">
            {cms.corporate.marketingHighlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#B8862D] mt-0.5">
                  0{idx + 1}.
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interactive Income Calculator */}
      <section className="bg-[#14281D] text-white rounded-2xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 text-[#D4A853]">
              <Calculator className="w-5 h-5" />
              <span className="text-xs font-medium tracking-wide">{t.marketing.calcTitle}</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">{t.marketing.calcSub}</p>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-personal">{t.marketing.calcPersonalPv}</label>
                  <span className="font-mono tabular-nums text-[#D4A853] font-semibold">{personalPv} PV</span>
                </div>
                <input
                  id="calc-personal"
                  type="range"
                  min={20}
                  max={500}
                  step={10}
                  value={personalPv}
                  onChange={(e) => setPersonalPv(Number(e.target.value))}
                  className="w-full accent-[#D4A853] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-minor">{t.marketing.calcMinorBranchPv}</label>
                  <span className="font-mono tabular-nums text-[#D4A853] font-semibold">
                    {minorBranchPv.toLocaleString('en-US')} PV
                  </span>
                </div>
                <input
                  id="calc-minor"
                  type="range"
                  min={200}
                  max={30000}
                  step={200}
                  value={minorBranchPv}
                  onChange={(e) => setMinorBranchPv(Number(e.target.value))}
                  className="w-full accent-[#D4A853] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-partners">{t.marketing.calcActivePartners}</label>
                  <span className="font-mono tabular-nums text-[#D4A853] font-semibold">{activePartners}</span>
                </div>
                <input
                  id="calc-partners"
                  type="range"
                  min={5}
                  max={500}
                  step={5}
                  value={activePartners}
                  onChange={(e) => setActivePartners(Number(e.target.value))}
                  className="w-full accent-[#D4A853] cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-xl p-6 space-y-5">
            <div>
              <div className="text-xs text-white/70 mb-1">{t.marketing.calcEstimatedIncome}</div>
              <div className="font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-[#D4A853]">
                {formatSom(usdToSom(estimatedMonthlyUsd), language)}
              </div>
            </div>
            <div className="pt-4 border-t border-white/10">
              <div className="text-xs text-white/70 mb-1">{t.marketing.calcEstimatedAnnual}</div>
              <div className="font-mono tabular-nums text-2xl font-semibold text-white">
                {formatSom(usdToSom(estimatedMonthlyUsd * 12), language)}
              </div>
            </div>
            <p className="text-xs text-white/65 leading-relaxed pt-2 border-t border-white/10">
              {t.marketing.calcDisclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* 12 Levels Table */}
      <section className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2
            className="font-editorial font-semibold text-[#11221B]"
            style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}
          >
            {t.marketing.levelsTitle}
          </h2>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F0] rounded-lg border border-[#11221B]/10">
            {(['all', 'active', 'hybrid', 'passive'] as const).map((filterKey) => (
              <button
                key={filterKey}
                type="button"
                onClick={() => setIncomeFilter(filterKey)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  incomeFilter === filterKey
                    ? 'bg-white text-[#0F4C3A] shadow-sm'
                    : 'text-[#11221B]/70 hover:text-[#11221B]'
                }`}
              >
                {filterKey === 'all' ? t.catalog.allCategories : formatTypeLabel(filterKey)}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#11221B]/10 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#11221B]/10 bg-[#F2F4F0]/70 text-xs font-semibold text-[#11221B]/75">
                <th className="py-3.5 px-4">{t.marketing.colLevel}</th>
                <th className="py-3.5 px-4">{t.marketing.colQualification}</th>
                <th className="py-3.5 px-4">{t.marketing.colDepthRate}</th>
                <th className="py-3.5 px-4">{t.marketing.colIncomeType}</th>
                <th className="py-3.5 px-4">{t.marketing.colNotes}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#11221B]/10 text-sm">
              {filteredLevels.map((lvl) => (
                <tr key={lvl.level} className="hover:bg-[#FAFAF7] transition-colors">
                  <td className="py-3.5 px-4 font-medium text-[#11221B]">
                    <span className="font-mono tabular-nums text-[#0F4C3A] font-semibold mr-2">
                      {String(lvl.level).padStart(2, '0')}
                    </span>
                    {lvl.title.replace(/^[^—]+—\s*/, '')}
                  </td>
                  <td className="py-3.5 px-4 text-[#11221B]/80">{lvl.qualification}</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums font-semibold text-[#B8862D]">
                    {lvl.depthRate}
                  </td>
                  <td className="py-3.5 px-4 text-[#0F4C3A] font-medium">
                    {formatTypeLabel(lvl.incomeType)}
                  </td>
                  <td className="py-3.5 px-4 text-[#11221B]/70">{lvl.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Qualifications */}
      <section className="bg-[#F1FAEC] border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8">
        <h2
          className="font-editorial font-semibold text-[#11221B] mb-6"
          style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}
        >
          {t.marketing.qualificationsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {cms.qualifications.map((tier, idx) => (
            <div
              key={tier.id}
              className="p-6 bg-white border border-[#11221B]/10 rounded-xl flex flex-col justify-between gap-3"
            >
              <div>
                <div className="text-xs font-mono tabular-nums text-[#B8862D] mb-1">
                  {String(idx + 1).padStart(2, '0')}.
                </div>
                <h3 className="text-lg font-semibold text-[#0F4C3A] mb-2">{tier.rank}</h3>
                <p className="text-sm text-[#11221B]/85 font-medium mb-1">{tier.requirement}</p>
              </div>
              <p className="text-sm text-[#11221B]/70 pt-3 border-t border-[#11221B]/10">
                {tier.privileges}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
