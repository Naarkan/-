import React, { useMemo, useState } from 'react';
import { Building2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { ContactInfo, ServiceCenter } from '../types/cms';

interface ContactsViewProps {
  contacts: ContactInfo;
  serviceCenters: ServiceCenter[];
  t: TranslationDict;
}

export const ContactsView: React.FC<ContactsViewProps> = ({ contacts, serviceCenters, t }) => {
  const [selectedCountry, setSelectedCountry] = useState<string>('all');

  const countries = useMemo(() => {
    const unique = Array.from(new Set(serviceCenters.map((sc) => sc.country)));
    return unique;
  }, [serviceCenters]);

  React.useEffect(() => {
    if (selectedCountry !== 'all' && !countries.includes(selectedCountry)) {
      setSelectedCountry('all');
    }
  }, [countries, selectedCountry]);

  const filteredCenters = useMemo(() => {
    if (selectedCountry === 'all') return serviceCenters;
    return serviceCenters.filter((sc) => sc.country === selectedCountry);
  }, [serviceCenters, selectedCountry]);

  const cleanWhatsapp = contacts.whatsappNumber.replace(/[^\d]/g, '');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8">
        <div className="max-w-3xl">
          <h1
            className="font-editorial font-semibold text-[#11221B] leading-tight mb-3"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
          >
            {t.contacts.title}
          </h1>
          <p className="text-base text-[#11221B]/75 leading-relaxed">{t.contacts.subtitle}</p>
        </div>
      </div>

      {/* Direct Contact Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 bg-white border border-[#11221B]/10 rounded-xl">
          <Phone className="w-5 h-5 text-[#0F4C3A] mb-3" />
          <div className="text-xs text-[#11221B]/60 mb-1">{t.contacts.phoneLabel}</div>
          <a
            href={`tel:${contacts.primaryPhone.replace(/\s+/g, '')}`}
            className="font-mono tabular-nums text-base font-semibold text-[#11221B] hover:text-[#0F4C3A]"
          >
            {contacts.primaryPhone}
          </a>
        </div>

        <div className="p-6 bg-white border border-[#11221B]/10 rounded-xl flex flex-col justify-between gap-3">
          <div>
            <MessageCircle className="w-5 h-5 text-[#0F4C3A] mb-3" />
            <div className="text-xs text-[#11221B]/60 mb-1">{t.contacts.whatsappLabel}</div>
            <div className="font-mono tabular-nums text-base font-semibold text-[#11221B]">
              {contacts.whatsappNumber}
            </div>
          </div>
          <a
            href={`https://wa.me/${cleanWhatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#0F4C3A] hover:underline"
          >
            {t.contacts.chatWhatsapp} →
          </a>
        </div>

        <div className="p-6 bg-white border border-[#11221B]/10 rounded-xl">
          <Mail className="w-5 h-5 text-[#0F4C3A] mb-3" />
          <div className="text-xs text-[#11221B]/60 mb-1">{t.contacts.emailLabel}</div>
          <a
            href={`mailto:${contacts.email}`}
            className="text-sm font-semibold text-[#11221B] hover:text-[#0F4C3A] break-all"
          >
            {contacts.email}
          </a>
        </div>

        <div className="p-6 bg-[#14281D] text-white rounded-xl">
          <Building2 className="w-5 h-5 text-[#D4A853] mb-3" />
          <div className="text-xs text-white/70 mb-1">{t.contacts.hqLabel}</div>
          <p className="text-sm text-white/95 leading-relaxed">{contacts.headOfficeAddress}</p>
        </div>
      </section>

      {/* Regional Service Centers */}
      <section className="bg-[#F1FAEC] border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2
            className="font-editorial font-semibold text-[#11221B]"
            style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}
          >
            {t.contacts.centersTitle}
          </h2>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F0] rounded-lg border border-[#11221B]/10">
            <button
              type="button"
              onClick={() => setSelectedCountry('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedCountry === 'all'
                  ? 'bg-white text-[#0F4C3A] shadow-sm'
                  : 'text-[#11221B]/70 hover:text-[#11221B]'
              }`}
            >
              {t.contacts.allCountries}
            </button>
            {countries.map((country) => (
              <button
                key={country}
                type="button"
                onClick={() => setSelectedCountry(country)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedCountry === country
                    ? 'bg-white text-[#0F4C3A] shadow-sm'
                    : 'text-[#11221B]/70 hover:text-[#11221B]'
                }`}
              >
                {country}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCenters.map((center) => (
            <article
              key={center.id}
              className="bg-white border border-[#11221B]/10 rounded-xl p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="text-xs text-[#11221B]/65 mb-2">
                  <span className="font-semibold text-[#0F4C3A]">{center.country}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{center.city}</span>
                </div>
                <h3 className="text-base font-semibold text-[#11221B] mb-3">{center.name}</h3>
                <div className="space-y-2 text-sm text-[#11221B]/80">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#B8862D] shrink-0 mt-0.5" />
                    <span>{center.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#0F4C3A] shrink-0" />
                    <span>{center.hours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#11221B]/10 flex items-center justify-between gap-3">
                <a
                  href={`tel:${center.phone.replace(/\s+/g, '')}`}
                  className="font-mono tabular-nums text-xs font-semibold text-[#11221B] hover:text-[#0F4C3A]"
                >
                  {center.phone}
                </a>
                <a
                  href={`https://wa.me/${center.whatsapp.replace(/[^\d]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
