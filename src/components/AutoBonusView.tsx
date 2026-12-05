import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { CorporateProfile, NavTab } from '../types/cms';
import { ResilientImage } from './ResilientImage';

interface AutoBonusViewProps {
  corporate: CorporateProfile;
  t: TranslationDict;
  onNavigate: (tab: NavTab) => void;
}

export const AutoBonusView: React.FC<AutoBonusViewProps> = ({ corporate, t, onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Hero Showcase */}
      <section className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <h1
            className="font-editorial font-semibold text-[#11221B] leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
          >
            {t.autobonus.title}
          </h1>
          <p className="text-base text-[#11221B]/75 leading-relaxed mb-6">
            {t.autobonus.subtitle}
          </p>
          <p className="text-sm text-[#11221B]/80 leading-relaxed mb-8">
            {corporate.autoBonusSummary}
          </p>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors"
            >
              <span>{t.autobonus.ctaBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="h-full min-h-[280px] lg:min-h-[400px] rounded-2xl overflow-hidden border border-[#11221B]/10 bg-[#F2F4F0]">
            <ResilientImage
              src="/src/assets/images/autobonus_executive_car_1796309975917.jpg"
              alt="GreenLeaf Executive Auto Bonus Program"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Official Requirements */}
      <section className="bg-white border border-[#11221B]/10 rounded-2xl p-6 sm:p-8">
        <h2
          className="font-editorial font-semibold text-[#11221B] mb-6"
          style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}
        >
          {t.autobonus.requirementsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {corporate.autoBonusRequirements.map((req, idx) => (
            <div key={idx} className="flex items-start gap-3.5 p-4 bg-[#FAFAF7] rounded-xl border border-[#11221B]/10">
              <CheckCircle2 className="w-5 h-5 text-[#0F4C3A] shrink-0 mt-0.5" />
              <p className="text-sm text-[#11221B]/85 leading-relaxed">{req}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reward Tiers Table */}
      <section className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8">
        <h2
          className="font-editorial font-semibold text-[#11221B] mb-6"
          style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}
        >
          {t.autobonus.tiersTitle}
        </h2>
        <div className="bg-white border border-[#11221B]/10 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#11221B]/10 bg-[#F2F4F0]/70 text-xs font-semibold text-[#11221B]/75">
                <th className="py-3.5 px-5">{t.autobonus.tierCol}</th>
                <th className="py-3.5 px-5">{t.autobonus.vehicleCol}</th>
                <th className="py-3.5 px-5">{t.autobonus.reqCol}</th>
                <th className="py-3.5 px-5">{t.autobonus.extraCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#11221B]/10 text-sm">
              {corporate.autoBonusRewards.map((row) => (
                <tr key={row.tier} className="hover:bg-[#FAFAF7]">
                  <td className="py-4 px-5 font-semibold text-[#0F4C3A]">{row.tier}</td>
                  <td className="py-4 px-5 font-medium text-[#11221B]">{row.vehicleClass}</td>
                  <td className="py-4 px-5 text-[#11221B]/80">{row.requirement}</td>
                  <td className="py-4 px-5 text-[#B8862D] font-medium">{row.extraBonus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
