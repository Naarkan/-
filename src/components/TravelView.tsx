import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { NavTab, PromotionItem } from '../types/cms';
import { ResilientImage } from './ResilientImage';

interface TravelViewProps {
  promotions: PromotionItem[];
  t: TranslationDict;
  onNavigate: (tab: NavTab) => void;
}

export const TravelView: React.FC<TravelViewProps> = ({ promotions, t, onNavigate }) => {
  const [filter, setFilter] = useState<'all' | 'travel' | 'promo'>('all');

  const items = useMemo(() => {
    const activeOnes = promotions.filter((p) => p.active);
    if (filter === 'all') return activeOnes;
    return activeOnes.filter((p) => p.type === filter);
  }, [promotions, filter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1
            className="font-editorial font-semibold text-[#11221B] leading-tight mb-3"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
          >
            {t.travel.title}
          </h1>
          <p className="text-base text-[#11221B]/75 leading-relaxed">{t.travel.subtitle}</p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#F2F4F0] rounded-lg border border-[#11221B]/10 self-start">
          {(['all', 'travel', 'promo'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === key
                  ? 'bg-white text-[#0F4C3A] shadow-sm'
                  : 'text-[#11221B]/70 hover:text-[#11221B]'
              }`}
            >
              {key === 'all'
                ? t.catalog.allCategories
                : key === 'travel'
                  ? t.travel.typeTravel
                  : t.travel.typePromo}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {items.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-[#11221B]/10 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[#F2F4F0]">
              <ResilientImage
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#11221B]/65 mb-3">
                  <span className="font-semibold text-[#0F4C3A]">
                    {item.type === 'travel' ? t.travel.typeTravel : t.travel.typePromo}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#B8862D]" />
                    {item.dateRange}
                  </span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#11221B] leading-snug mb-3">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base text-[#11221B]/80 leading-relaxed mb-5">
                  {item.summary}
                </p>

                <div className="space-y-3 border-t border-[#11221B]/10 pt-4 text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0F4C3A] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#11221B]">{t.travel.destinationLabel}: </span>
                      <span className="text-[#11221B]/80">{item.destination}</span>
                    </div>
                  </div>
                  <div>
                    <span className="font-semibold text-[#11221B]">{t.travel.conditionsLabel}: </span>
                    <span className="text-[#11221B]/80">{item.conditions}</span>
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('register')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors"
                >
                  <span>{t.travel.applyBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
