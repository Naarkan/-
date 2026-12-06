import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { LANGUAGES, TranslationDict } from '../data/translations';
import { ContactInfo, LanguageCode, PartnerApplication } from '../types/cms';

interface RegisterViewProps {
  t: TranslationDict;
  defaultLanguage: LanguageCode;
  contacts: ContactInfo;
  onApplicationSubmitted: (app: PartnerApplication) => void;
}

export const RegisterView: React.FC<RegisterViewProps> = ({
  t,
  defaultLanguage,
  contacts,
  onApplicationSubmitted,
}) => {
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState(t.register.defaultCountry);
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<LanguageCode>(defaultLanguage);
  const [roleType, setRoleType] = useState<'buyer' | 'partner'>('partner');
  const [sponsorCode, setSponsorCode] = useState('');
  const [goal, setGoal] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedApp, setSubmittedApp] = useState<PartnerApplication | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !country.trim() || !phone.trim()) {
      setErrorMsg(t.register.validationError);
      return;
    }

    const roleLabelText = roleType === 'buyer' ? t.register.roleBuyer : t.register.rolePartner;
    const composedGoal = goal.trim() ? `[${roleLabelText}] ${goal.trim()}` : roleLabelText;

    setSubmitting(true);
    try {
      const response = await fetch('/api/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          country,
          city,
          phone,
          email,
          preferredLanguage,
          sponsorCode,
          goal: composedGoal,
        }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      const created = (await response.json()) as PartnerApplication;
      setSubmittedApp(created);
      onApplicationSubmitted(created);
    } catch {
      setErrorMsg(t.register.validationError);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedApp(null);
    setFullName('');
    setCity('');
    setPhone('');
    setEmail('');
    setSponsorCode('');
    setGoal('');
    setErrorMsg('');
  };

  const cleanWhatsapp = contacts.whatsappNumber.replace(/[^\d]/g, '');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Info Column */}
        <div className="lg:col-span-5 bg-white border border-white/80 shadow-sm rounded-2xl p-6 sm:p-8 space-y-6">
          <p className="text-xs font-medium text-[#B8862D]">{t.register.individualKicker}</p>
          <h1
            className="font-editorial font-semibold text-[#11221B] leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.85rem)', textWrap: 'balance' }}
          >
            {t.register.title}
          </h1>
          <p className="text-base text-[#11221B]/75 leading-relaxed">{t.register.subtitle}</p>

          <div className="bg-[#14281D] text-white rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#D4A853]">{t.register.benefitsTitle}</h2>
            <ul className="space-y-3 text-sm text-white/85">
              <li>{t.register.benefit1}</li>
              <li>{t.register.benefit2}</li>
              <li>{t.register.benefit3}</li>
              <li>{t.register.benefit4}</li>
            </ul>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7 bg-white border border-[#11221B]/10 rounded-2xl p-6 sm:p-8">
          {submittedApp ? (
            <div className="space-y-6 py-4">
              <div className="flex items-start gap-3 text-[#0F4C3A]">
                <CheckCircle2 className="w-7 h-7 shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#11221B]">
                    {t.register.successTitle}
                  </h2>
                  <p className="text-sm text-[#11221B]/75 mt-1 leading-relaxed">
                    {t.register.successBody}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F2F4F0] border border-[#11221B]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-xs text-[#11221B]/60">{t.register.refCode}</div>
                  <div className="font-mono tabular-nums font-semibold text-[#0F4C3A] text-base">
                    {submittedApp.id}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#11221B]/60">{t.register.fullName}</div>
                  <div className="font-semibold text-[#11221B]">{submittedApp.fullName}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                    `GreenLeaf Partner Registration ${submittedApp.id}: ${submittedApp.fullName} (${submittedApp.country}, ${submittedApp.city})`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.register.whatsappFollowup}</span>
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-3 text-xs font-medium text-[#11221B] bg-[#F2F4F0] hover:bg-[#E5E9E2] rounded-lg transition-colors"
                >
                  {t.register.newApplication}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {errorMsg && (
                <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800">
                  {errorMsg}
                </div>
              )}

              <div>
                <div className="block text-xs font-semibold text-[#11221B] mb-1.5">
                  {t.register.roleLabel}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 p-1 bg-[#F2F4F0] rounded-lg border border-[#11221B]/10">
                  <button
                    type="button"
                    onClick={() => setRoleType('buyer')}
                    className={`px-3 py-2 text-xs font-medium rounded-md transition-colors text-center ${
                      roleType === 'buyer'
                        ? 'bg-white text-[#0F4C3A] shadow-xs'
                        : 'text-[#11221B]/70 hover:text-[#11221B]'
                    }`}
                  >
                    {t.register.roleBuyer}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoleType('partner')}
                    className={`px-3 py-2 text-xs font-medium rounded-md transition-colors text-center ${
                      roleType === 'partner'
                        ? 'bg-white text-[#0F4C3A] shadow-xs'
                        : 'text-[#11221B]/70 hover:text-[#11221B]'
                    }`}
                  >
                    {t.register.rolePartner}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="reg-name" className="block text-xs font-semibold text-[#11221B] mb-1.5">
                  {t.register.fullName} *
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="reg-country" className="block text-xs font-semibold text-[#11221B] mb-1.5">
                    {t.register.country} *
                  </label>
                  <input
                    id="reg-country"
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                  />
                </div>
                <div>
                  <label htmlFor="reg-city" className="block text-xs font-semibold text-[#11221B] mb-1.5">
                    {t.register.city}
                  </label>
                  <input
                    id="reg-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="reg-phone" className="block text-xs font-semibold text-[#11221B] mb-1.5">
                    {t.register.phone} *
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+996 ..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                  />
                </div>
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-semibold text-[#11221B] mb-1.5">
                    {t.register.email}
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="reg-lang" className="block text-xs font-semibold text-[#11221B] mb-1.5">
                    {t.register.preferredLang}
                  </label>
                  <select
                    id="reg-lang"
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value as LanguageCode)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                  >
                    {LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.nativeName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="reg-sponsor" className="block text-xs font-semibold text-[#11221B] mb-1.5">
                    {t.register.sponsorCode}
                  </label>
                  <input
                    id="reg-sponsor"
                    type="text"
                    value={sponsorCode}
                    onChange={(e) => setSponsorCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-goal" className="block text-xs font-semibold text-[#11221B] mb-1.5">
                  {t.register.goal}
                </label>
                <textarea
                  id="reg-goal"
                  rows={3}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] disabled:opacity-60 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? t.register.submitting : t.register.submitBtn}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
