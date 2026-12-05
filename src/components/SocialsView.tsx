import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, MessageCircle, Send, Share2, Video, Youtube } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { SocialChannel, SocialPlatform } from '../types/cms';

interface SocialsViewProps {
  socials: SocialChannel[];
  t: TranslationDict;
}

const PLATFORM_ICON: Record<SocialPlatform, React.ReactNode> = {
  instagram: <Instagram className="w-5 h-5 text-[#0F4C3A]" />,
  tiktok: <Video className="w-5 h-5 text-[#0F4C3A]" />,
  facebook: <Share2 className="w-5 h-5 text-[#0F4C3A]" />,
  telegram: <Send className="w-5 h-5 text-[#0F4C3A]" />,
  youtube: <Youtube className="w-5 h-5 text-[#0F4C3A]" />,
  whatsapp: <MessageCircle className="w-5 h-5 text-[#0F4C3A]" />,
};

export const SocialsView: React.FC<SocialsViewProps> = ({ socials, t }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (item: SocialChannel) => {
    try {
      await navigator.clipboard.writeText(item.handle);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8">
        <div className="max-w-3xl">
          <h1
            className="font-editorial font-semibold text-[#11221B] leading-tight mb-3"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
          >
            {t.socials.title}
          </h1>
          <p className="text-base text-[#11221B]/75 leading-relaxed">{t.socials.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {socials.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-[#11221B]/10 rounded-xl p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="p-2.5 rounded-lg bg-[#F2F4F0]">{PLATFORM_ICON[item.platform]}</div>
                <span className="text-xs font-mono text-[#B8862D] truncate max-w-[180px]">
                  {item.handle}
                </span>
              </div>
              <h2 className="text-lg font-semibold text-[#11221B] mb-2">{item.label}</h2>
              <p className="text-sm text-[#11221B]/75 leading-relaxed">{item.description}</p>
            </div>

            <div className="pt-4 border-t border-[#11221B]/10 flex items-center justify-between gap-2">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.socials.visitChannel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => handleCopy(item)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#11221B] bg-[#F2F4F0] hover:bg-[#E5E9E2] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0F4C3A]" />
                    <span>{t.socials.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.socials.copyHandle}</span>
                  </>
                )}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
