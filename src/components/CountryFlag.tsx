import React from 'react';
import { Globe2 } from 'lucide-react';

export type CountryIso =
  | 'CN'
  | 'RU'
  | 'UZ'
  | 'KZ'
  | 'KG'
  | 'TJ'
  | 'TM'
  | 'MN'
  | 'US'
  | 'MX'
  | 'DE'
  | 'IT'
  | 'CH'
  | 'KR'
  | 'TR'
  | 'CZ'
  | 'AE'
  | 'IR'
  | 'BY'
  | 'GE'
  | 'AM'
  | 'AZ'
  | 'LV'
  | 'LT'
  | 'MY'
  | 'ID'
  | 'KH'
  | 'VN'
  | 'TH'
  | 'PH'
  | 'SG'
  | 'LA'
  | 'PK'
  | 'NG'
  | 'ZA'
  | 'CM'
  | 'GH'
  | 'NA'
  | 'MZ'
  | 'BW'
  | 'CI'
  | 'ZM'
  | 'JP'
  | 'FR'
  | 'SA';

const COUNTRY_NAME_TO_ISO: Record<string, CountryIso> = {
  // CN
  китай: 'CN',
  кытай: 'CN',
  çin: 'CN',
  xitoy: 'CN',
  қытай: 'CN',
  china: 'CN',
  // RU
  россия: 'RU',
  rusya: 'RU',
  rossiya: 'RU',
  ресей: 'RU',
  russia: 'RU',
  // UZ
  узбекистан: 'UZ',
  өзбекстан: 'UZ',
  özbekistan: 'UZ',
  "o'zbekiston": 'UZ',
  uzbekistan: 'UZ',
  // KZ
  казахстан: 'KZ',
  казакстан: 'KZ',
  kazakistan: 'KZ',
  "qozog'iston": 'KZ',
  қазақстан: 'KZ',
  kazakhstan: 'KZ',
  // KG
  кыргызстан: 'KG',
  kırgızistan: 'KG',
  "qirg'iziston": 'KG',
  қырғызстан: 'KG',
  kyrgyzstan: 'KG',
  // TJ
  таджикистан: 'TJ',
  тажикстан: 'TJ',
  tacikistan: 'TJ',
  tojikiston: 'TJ',
  тәжікстан: 'TJ',
  tajikistan: 'TJ',
  // TM
  туркменистан: 'TM',
  түркмөнстан: 'TM',
  türkmenistan: 'TM',
  turkmaniston: 'TM',
  түрікменстан: 'TM',
  turkmenistan: 'TM',
  // MN
  монголия: 'MN',
  moğolistan: 'MN',
  "mo'g'uliston": 'MN',
  моңғолия: 'MN',
  mongolia: 'MN',
  // US
  сша: 'US',
  акш: 'US',
  abd: 'US',
  aqsh: 'US',
  ақш: 'US',
  usa: 'US',
  // MX
  мексика: 'MX',
  meksika: 'MX',
  mexico: 'MX',
  // DE
  германия: 'DE',
  almanya: 'DE',
  germaniya: 'DE',
  germany: 'DE',
  // IT
  италия: 'IT',
  italya: 'IT',
  italiya: 'IT',
  italy: 'IT',
  // CH
  швейцария: 'CH',
  isviçre: 'CH',
  shveytsariya: 'CH',
  switzerland: 'CH',
  // KR
  'южная корея': 'KR',
  'түштүк корея': 'KR',
  'güney kore': 'KR',
  'janubiy koreya': 'KR',
  'оңтүстік корея': 'KR',
  'south korea': 'KR',
  // TR
  турция: 'TR',
  түркия: 'TR',
  türkiye: 'TR',
  turkiya: 'TR',
  turkey: 'TR',
  // CZ
  чехия: 'CZ',
  çekya: 'CZ',
  chexiya: 'CZ',
  'czech republic': 'CZ',
  // AE
  оаэ: 'AE',
  баэ: 'AE',
  bae: 'AE',
  baa: 'AE',
  баә: 'AE',
  uae: 'AE',
  // IR
  иран: 'IR',
  iran: 'IR',
  eron: 'IR',
  // BY
  беларусь: 'BY',
  belarus: 'BY',
  // GE
  грузия: 'GE',
  gürcistan: 'GE',
  gruziya: 'GE',
  georgia: 'GE',
  // AM
  армения: 'AM',
  ermenistan: 'AM',
  armaniston: 'AM',
  armenia: 'AM',
  // AZ
  азербайджан: 'AZ',
  азербайжан: 'AZ',
  azerbaycan: 'AZ',
  ozarbayjon: 'AZ',
  әзербайжан: 'AZ',
  azerbaijan: 'AZ',
  // LV
  латвия: 'LV',
  letonya: 'LV',
  latviya: 'LV',
  latvia: 'LV',
  // LT
  литва: 'LT',
  litvanya: 'LT',
  litva: 'LT',
  lithuania: 'LT',
  // MY
  малайзия: 'MY',
  malezya: 'MY',
  malayziya: 'MY',
  malaysia: 'MY',
  // ID
  индонезия: 'ID',
  endonezya: 'ID',
  indoneziya: 'ID',
  indonesia: 'ID',
  // KH
  камбоджа: 'KH',
  kamboçya: 'KH',
  kambodja: 'KH',
  cambodia: 'KH',
  // VN
  вьетнам: 'VN',
  vietnam: 'VN',
  vyetnam: 'VN',
  // TH
  таиланд: 'TH',
  tayland: 'TH',
  tailand: 'TH',
  thailand: 'TH',
  // PH
  филиппины: 'PH',
  филиппин: 'PH',
  filipinler: 'PH',
  filippin: 'PH',
  philippines: 'PH',
  // SG
  сингапур: 'SG',
  singapur: 'SG',
  singapore: 'SG',
  // LA
  лаос: 'LA',
  laos: 'LA',
  // PK
  пакистан: 'PK',
  пәкістан: 'PK',
  pakistan: 'PK',
  pokiston: 'PK',
  // NG
  нигерия: 'NG',
  nijerya: 'NG',
  nigeriya: 'NG',
  nigeria: 'NG',
  // ZA
  юар: 'ZA',
  тар: 'ZA',
  'güney afrika': 'ZA',
  jar: 'ZA',
  оар: 'ZA',
  'south africa': 'ZA',
  // CM
  камерун: 'CM',
  kamerun: 'CM',
  cameroon: 'CM',
  // GH
  гана: 'GH',
  gana: 'GH',
  ghana: 'GH',
  // NA
  намибия: 'NA',
  namibya: 'NA',
  namibiya: 'NA',
  namibia: 'NA',
  // MZ
  мозамбик: 'MZ',
  mozambik: 'MZ',
  mozambique: 'MZ',
  // BW
  ботсвана: 'BW',
  botsvana: 'BW',
  botswana: 'BW',
  // CI
  "кот-д'ивуар": 'CI',
  'fildişi sahili': 'CI',
  "kot-d'ivuar": 'CI',
  "côte d'ivoire": 'CI',
  // ZM
  замбия: 'ZM',
  zambiya: 'ZM',
  zambia: 'ZM',
  // Extra partner countries
  япония: 'JP',
  japonya: 'JP',
  yaponiya: 'JP',
  жапония: 'JP',
  japan: 'JP',
  франция: 'FR',
  fransa: 'FR',
  fransiya: 'FR',
  france: 'FR',
  'саудовская аравия': 'SA',
  'сауд арабиясы': 'SA',
  'suudi arabistan': 'SA',
  'saudiya arabistoni': 'SA',
  'saudi arabia': 'SA',
};

export function getCountryIsoCode(name: string): CountryIso | null {
  const normalized = name.trim().toLocaleLowerCase('tr-TR');
  if (COUNTRY_NAME_TO_ISO[normalized]) return COUNTRY_NAME_TO_ISO[normalized];
  const lower = name.trim().toLowerCase();
  return COUNTRY_NAME_TO_ISO[lower] ?? null;
}

interface CountryFlagProps {
  countryName: string;
  className?: string;
}

const STAR_PATH = 'M 0,-4 L 1.18,-1.24 L 4,-1.24 L 1.72,0.52 L 2.58,3.4 L 0,1.62 L -2.58,3.4 L -1.72,0.52 L -4,-1.24 L -1.18,-1.24 Z';

export const CountryFlag: React.FC<CountryFlagProps> = ({ countryName, className = '' }) => {
  const iso = getCountryIsoCode(countryName);

  if (!iso) {
    return (
      <div
        className={`w-full aspect-[3/2] bg-[#EAF6E5] border border-[#0F4C3A]/15 rounded-md flex items-center justify-center ${className}`}
        aria-label={countryName}
      >
        <Globe2 className="w-6 h-6 text-[#0F4C3A]/65" />
      </div>
    );
  }

  return (
    <div
      className={`w-full aspect-[3/2] rounded-md overflow-hidden border border-[#11221B]/15 shadow-xs bg-white ${className}`}
    >
      <svg
        viewBox="0 0 60 40"
        className="w-full h-full block"
        role="img"
        aria-label={countryName}
        preserveAspectRatio="xMidYMid slice"
      >
        {iso === 'CN' && (
          <>
            <rect width="60" height="40" fill="#DE2910" />
            <g transform="translate(10, 10) scale(1.1)" fill="#FFDE00">
              <path d={STAR_PATH} />
            </g>
            <g fill="#FFDE00">
              <g transform="translate(19, 4.5) scale(0.38) rotate(20)">
                <path d={STAR_PATH} />
              </g>
              <g transform="translate(22, 8.5) scale(0.38) rotate(45)">
                <path d={STAR_PATH} />
              </g>
              <g transform="translate(22, 13.5) scale(0.38) rotate(0)">
                <path d={STAR_PATH} />
              </g>
              <g transform="translate(19, 17.5) scale(0.38) rotate(20)">
                <path d={STAR_PATH} />
              </g>
            </g>
          </>
        )}

        {iso === 'RU' && (
          <>
            <rect width="60" height="13.34" y="0" fill="#FFFFFF" />
            <rect width="60" height="13.34" y="13.33" fill="#0039A6" />
            <rect width="60" height="13.34" y="26.67" fill="#D52B1E" />
          </>
        )}

        {iso === 'UZ' && (
          <>
            <rect width="60" height="12.5" y="0" fill="#0099B5" />
            <rect width="60" height="1.5" y="12.5" fill="#CE1126" />
            <rect width="60" height="12" y="14" fill="#FFFFFF" />
            <rect width="60" height="1.5" y="26" fill="#CE1126" />
            <rect width="60" height="12.5" y="27.5" fill="#1EB53A" />
            <circle cx="9.5" cy="6.25" r="3.6" fill="#FFFFFF" />
            <circle cx="10.8" cy="6.25" r="3.1" fill="#0099B5" />
            <g fill="#FFFFFF">
              <circle cx="16" cy="4.2" r="0.65" />
              <circle cx="19" cy="4.2" r="0.65" />
              <circle cx="22" cy="4.2" r="0.65" />
              <circle cx="16" cy="6.6" r="0.65" />
              <circle cx="19" cy="6.6" r="0.65" />
              <circle cx="22" cy="6.6" r="0.65" />
              <circle cx="19" cy="9" r="0.65" />
              <circle cx="22" cy="9" r="0.65" />
            </g>
          </>
        )}

        {iso === 'KZ' && (
          <>
            <rect width="60" height="40" fill="#00AFCA" />
            <rect x="3" y="4" width="3" height="32" fill="#FEC50C" rx="0.5" />
            <circle cx="32" cy="18" r="6" fill="#FEC50C" />
            <g stroke="#FEC50C" strokeWidth="1.2">
              <line x1="32" y1="8.5" x2="32" y2="27.5" />
              <line x1="22.5" y1="18" x2="41.5" y2="18" />
              <line x1="25.3" y1="11.3" x2="38.7" y2="24.7" />
              <line x1="38.7" y1="11.3" x2="25.3" y2="24.7" />
            </g>
            <path d="M 23,28 Q 32,24 41,28 Q 32,29.5 23,28 Z" fill="#FEC50C" />
          </>
        )}

        {iso === 'KG' && (
          <>
            <rect width="60" height="40" fill="#E8112D" />
            <circle cx="30" cy="20" r="8.5" fill="#FFEF00" />
            <circle cx="30" cy="20" r="5.5" fill="#E8112D" />
            <g stroke="#FFEF00" strokeWidth="1.2" fill="none">
              <path d="M 25.5,17 Q 30,20.5 34.5,17" />
              <path d="M 25.5,23 Q 30,19.5 34.5,23" />
              <path d="M 27,15.5 Q 30,20 27,24.5" />
              <path d="M 33,15.5 Q 30,20 33,24.5" />
            </g>
          </>
        )}

        {iso === 'TJ' && (
          <>
            <rect width="60" height="11.5" y="0" fill="#CC0000" />
            <rect width="60" height="17" y="11.5" fill="#FFFFFF" />
            <rect width="60" height="11.5" y="28.5" fill="#006600" />
            <path d="M 25,22 L 26.5,17.5 L 28.5,20.5 L 30,16.5 L 31.5,20.5 L 33.5,17.5 L 35,22 Z" fill="#F8C300" />
            <g fill="#F8C300">
              <circle cx="24" cy="16.5" r="0.8" />
              <circle cx="26" cy="14.7" r="0.8" />
              <circle cx="28" cy="13.7" r="0.8" />
              <circle cx="30" cy="13.3" r="0.8" />
              <circle cx="32" cy="13.7" r="0.8" />
              <circle cx="34" cy="14.7" r="0.8" />
              <circle cx="36" cy="16.5" r="0.8" />
            </g>
          </>
        )}

        {iso === 'TM' && (
          <>
            <rect width="60" height="40" fill="#00843D" />
            <rect x="8" y="0" width="7" height="40" fill="#D22630" />
            <g fill="#F2A900">
              <polygon points="11.5,3 14,6.5 11.5,10 9,6.5" />
              <polygon points="11.5,11 14,14.5 11.5,18 9,14.5" />
              <polygon points="11.5,19 14,22.5 11.5,26 9,22.5" />
              <polygon points="11.5,27 14,30.5 11.5,34 9,30.5" />
            </g>
            <circle cx="24" cy="11" r="4.2" fill="#FFFFFF" />
            <circle cx="22.8" cy="11.8" r="3.6" fill="#00843D" />
            <g fill="#FFFFFF">
              <circle cx="19" cy="8.5" r="0.8" />
              <circle cx="18" cy="11" r="0.8" />
              <circle cx="20.5" cy="13" r="0.8" />
              <circle cx="21" cy="7.2" r="0.8" />
              <circle cx="17.5" cy="13.5" r="0.8" />
            </g>
          </>
        )}

        {iso === 'MN' && (
          <>
            <rect width="20" height="40" x="0" fill="#C4272F" />
            <rect width="20" height="40" x="20" fill="#015197" />
            <rect width="20" height="40" x="40" fill="#C4272F" />
            <g fill="#F9CF02">
              <circle cx="10" cy="12" r="2.2" />
              <rect x="7" y="15.5" width="6" height="10" rx="1" />
              <rect x="6" y="15.5" width="1.5" height="10" />
              <rect x="12.5" y="15.5" width="1.5" height="10" />
            </g>
          </>
        )}

        {iso === 'US' && (
          <>
            <rect width="60" height="40" fill="#FFFFFF" />
            {[0, 2, 4, 6, 8, 10, 12].map((i) => (
              <rect key={i} width="60" height={40 / 13} y={(i * 40) / 13} fill="#B22234" />
            ))}
            <rect width="26" height={(40 * 7) / 13} fill="#3C3B6E" />
            <g fill="#FFFFFF">
              {[4, 9.5, 15, 20.5].map((x) =>
                [3.5, 8.5, 13.5, 18].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.85" />)
              )}
            </g>
          </>
        )}

        {iso === 'MX' && (
          <>
            <rect width="20" height="40" x="0" fill="#006847" />
            <rect width="20" height="40" x="20" fill="#FFFFFF" />
            <rect width="20" height="40" x="40" fill="#CE1126" />
            <circle cx="30" cy="20" r="4.5" fill="#7A5230" />
            <path d="M 25.5,22 Q 30,26 34.5,22" fill="none" stroke="#006847" strokeWidth="1.5" />
          </>
        )}

        {iso === 'DE' && (
          <>
            <rect width="60" height="13.34" y="0" fill="#000000" />
            <rect width="60" height="13.34" y="13.33" fill="#DD0000" />
            <rect width="60" height="13.34" y="26.67" fill="#FFCE00" />
          </>
        )}

        {iso === 'IT' && (
          <>
            <rect width="20" height="40" x="0" fill="#009246" />
            <rect width="20" height="40" x="20" fill="#FFFFFF" />
            <rect width="20" height="40" x="40" fill="#CE2B37" />
          </>
        )}

        {iso === 'CH' && (
          <>
            <rect width="60" height="40" fill="#D52B1E" />
            <rect x="26" y="8" width="8" height="24" fill="#FFFFFF" />
            <rect x="18" y="16" width="24" height="8" fill="#FFFFFF" />
          </>
        )}

        {iso === 'KR' && (
          <>
            <rect width="60" height="40" fill="#FFFFFF" />
            <circle cx="30" cy="20" r="8" fill="#0047A0" />
            <path d="M 22,20 A 8,8 0 0,1 38,20 A 4,4 0 0,1 30,20 A 4,4 0 0,0 22,20 Z" fill="#CD2E3A" />
            <g stroke="#000000" strokeWidth="1.8">
              <line x1="11" y1="11" x2="17" y2="7" />
              <line x1="12.5" y1="13" x2="18.5" y2="9" />
              <line x1="43" y1="7" x2="49" y2="11" />
              <line x1="41.5" y1="9" x2="47.5" y2="13" />
              <line x1="11" y1="29" x2="17" y2="33" />
              <line x1="12.5" y1="27" x2="18.5" y2="31" />
              <line x1="43" y1="33" x2="49" y2="29" />
              <line x1="41.5" y1="31" x2="47.5" y2="27" />
            </g>
          </>
        )}

        {iso === 'TR' && (
          <>
            <rect width="60" height="40" fill="#E30A17" />
            <circle cx="24" cy="20" r="8.5" fill="#FFFFFF" />
            <circle cx="26.3" cy="20" r="6.8" fill="#E30A17" />
            <g transform="translate(36.5, 20) scale(0.95) rotate(-18)" fill="#FFFFFF">
              <path d={STAR_PATH} />
            </g>
          </>
        )}

        {iso === 'CZ' && (
          <>
            <rect width="60" height="20" y="0" fill="#FFFFFF" />
            <rect width="60" height="20" y="20" fill="#D7141A" />
            <polygon points="0,0 30,20 0,40" fill="#11457E" />
          </>
        )}

        {iso === 'AE' && (
          <>
            <rect width="45" height="13.34" x="15" y="0" fill="#00732F" />
            <rect width="45" height="13.34" x="15" y="13.33" fill="#FFFFFF" />
            <rect width="45" height="13.34" x="15" y="26.67" fill="#000000" />
            <rect width="15" height="40" x="0" y="0" fill="#FF0000" />
          </>
        )}

        {iso === 'IR' && (
          <>
            <rect width="60" height="13.34" y="0" fill="#239F40" />
            <rect width="60" height="13.34" y="13.33" fill="#FFFFFF" />
            <rect width="60" height="13.34" y="26.67" fill="#DA0000" />
            <circle cx="30" cy="20" r="3.6" fill="none" stroke="#DA0000" strokeWidth="1.5" />
            <line x1="30" y1="15.5" x2="30" y2="24.5" stroke="#DA0000" strokeWidth="1.4" />
          </>
        )}

        {iso === 'BY' && (
          <>
            <rect width="60" height="26.5" y="0" fill="#D22730" />
            <rect width="60" height="13.5" y="26.5" fill="#007A33" />
            <rect width="8" height="40" x="0" y="0" fill="#FFFFFF" />
            <g fill="#D22730">
              <polygon points="4,3 7,7 4,11 1,7" />
              <polygon points="4,13 7,17 4,21 1,17" />
              <polygon points="4,23 7,27 4,31 1,27" />
              <polygon points="4,32 7,36 4,39 1,36" />
            </g>
          </>
        )}

        {iso === 'GE' && (
          <>
            <rect width="60" height="40" fill="#FFFFFF" />
            <rect x="26" y="0" width="8" height="40" fill="#FF0000" />
            <rect x="0" y="16" width="60" height="8" fill="#FF0000" />
            {[
              [13, 8],
              [47, 8],
              [13, 32],
              [47, 32],
            ].map(([cx, cy]) => (
              <g key={`${cx}-${cy}`} fill="#FF0000">
                <rect x={cx - 1.2} y={cy - 4} width="2.4" height="8" />
                <rect x={cx - 4} y={cy - 1.2} width="8" height="2.4" />
              </g>
            ))}
          </>
        )}

        {iso === 'AM' && (
          <>
            <rect width="60" height="13.34" y="0" fill="#D90012" />
            <rect width="60" height="13.34" y="13.33" fill="#0033A0" />
            <rect width="60" height="13.34" y="26.67" fill="#F2A800" />
          </>
        )}

        {iso === 'AZ' && (
          <>
            <rect width="60" height="13.34" y="0" fill="#00B5E2" />
            <rect width="60" height="13.34" y="13.33" fill="#EF3340" />
            <rect width="60" height="13.34" y="26.67" fill="#509E2F" />
            <circle cx="28" cy="20" r="4.5" fill="#FFFFFF" />
            <circle cx="29.5" cy="20" r="3.6" fill="#EF3340" />
            <g transform="translate(34, 20) scale(0.55)" fill="#FFFFFF">
              <path d={STAR_PATH} />
            </g>
          </>
        )}

        {iso === 'LV' && (
          <>
            <rect width="60" height="16" y="0" fill="#9E3039" />
            <rect width="60" height="8" y="16" fill="#FFFFFF" />
            <rect width="60" height="16" y="24" fill="#9E3039" />
          </>
        )}

        {iso === 'LT' && (
          <>
            <rect width="60" height="13.34" y="0" fill="#FDB913" />
            <rect width="60" height="13.34" y="13.33" fill="#006A44" />
            <rect width="60" height="13.34" y="26.67" fill="#C1272D" />
          </>
        )}

        {iso === 'MY' && (
          <>
            <rect width="60" height="40" fill="#FFFFFF" />
            {[0, 2, 4, 6, 8, 10, 12].map((i) => (
              <rect key={i} width="60" height={40 / 14} y={(i * 40) / 14} fill="#CC0001" />
            ))}
            <rect width="28" height="22.8" fill="#010066" />
            <circle cx="11.5" cy="11.4" r="6" fill="#FFCC00" />
            <circle cx="13.4" cy="11.4" r="5" fill="#010066" />
            <g transform="translate(19.5, 11.4) scale(0.85)" fill="#FFCC00">
              <path d={STAR_PATH} />
            </g>
          </>
        )}

        {iso === 'ID' && (
          <>
            <rect width="60" height="20" y="0" fill="#CE1126" />
            <rect width="60" height="20" y="20" fill="#FFFFFF" />
          </>
        )}

        {iso === 'KH' && (
          <>
            <rect width="60" height="10" y="0" fill="#032EA1" />
            <rect width="60" height="20" y="10" fill="#E00025" />
            <rect width="60" height="10" y="30" fill="#032EA1" />
            <g fill="#FFFFFF">
              <rect x="21" y="23" width="18" height="4" />
              <polygon points="23,23 25,16 27,23" />
              <polygon points="28,23 30,13 32,23" />
              <polygon points="33,23 35,16 37,23" />
            </g>
          </>
        )}

        {iso === 'VN' && (
          <>
            <rect width="60" height="40" fill="#DA251D" />
            <g transform="translate(30, 20) scale(2.4)" fill="#FFFF00">
              <path d={STAR_PATH} />
            </g>
          </>
        )}

        {iso === 'TH' && (
          <>
            <rect width="60" height="6.66" y="0" fill="#A51931" />
            <rect width="60" height="6.66" y="6.66" fill="#F4F5F8" />
            <rect width="60" height="13.34" y="13.33" fill="#2D2A4A" />
            <rect width="60" height="6.66" y="26.67" fill="#F4F5F8" />
            <rect width="60" height="6.67" y="33.33" fill="#A51931" />
          </>
        )}

        {iso === 'PH' && (
          <>
            <rect width="60" height="20" y="0" fill="#0038A8" />
            <rect width="60" height="20" y="20" fill="#CE1126" />
            <polygon points="0,0 30,20 0,40" fill="#FFFFFF" />
            <circle cx="11" cy="20" r="4" fill="#FCD116" />
            <circle cx="4" cy="7.5" r="1.3" fill="#FCD116" />
            <circle cx="4" cy="32.5" r="1.3" fill="#FCD116" />
            <circle cx="22.5" cy="20" r="1.3" fill="#FCD116" />
          </>
        )}

        {iso === 'SG' && (
          <>
            <rect width="60" height="20" y="0" fill="#EF3340" />
            <rect width="60" height="20" y="20" fill="#FFFFFF" />
            <circle cx="13" cy="10" r="5.5" fill="#FFFFFF" />
            <circle cx="15" cy="10" r="4.8" fill="#EF3340" />
            <g fill="#FFFFFF">
              <circle cx="18.5" cy="6.5" r="0.9" />
              <circle cx="21.5" cy="8.5" r="0.9" />
              <circle cx="20.5" cy="12" r="0.9" />
              <circle cx="16.5" cy="12" r="0.9" />
              <circle cx="15.5" cy="8.5" r="0.9" />
            </g>
          </>
        )}

        {iso === 'LA' && (
          <>
            <rect width="60" height="10" y="0" fill="#CE1126" />
            <rect width="60" height="20" y="10" fill="#002868" />
            <rect width="60" height="10" y="30" fill="#CE1126" />
            <circle cx="30" cy="20" r="6.5" fill="#FFFFFF" />
          </>
        )}

        {iso === 'PK' && (
          <>
            <rect width="15" height="40" x="0" fill="#FFFFFF" />
            <rect width="45" height="40" x="15" fill="#01411C" />
            <circle cx="37" cy="20" r="8" fill="#FFFFFF" />
            <circle cx="39.5" cy="18.5" r="7" fill="#01411C" />
            <g transform="translate(42, 16) scale(0.85) rotate(18)" fill="#FFFFFF">
              <path d={STAR_PATH} />
            </g>
          </>
        )}

        {iso === 'NG' && (
          <>
            <rect width="20" height="40" x="0" fill="#008751" />
            <rect width="20" height="40" x="20" fill="#FFFFFF" />
            <rect width="20" height="40" x="40" fill="#008751" />
          </>
        )}

        {iso === 'ZA' && (
          <>
            <rect width="60" height="16" y="0" fill="#E03C31" />
            <rect width="60" height="16" y="24" fill="#001489" />
            <polygon points="0,0 26,20 0,40" fill="#007749" />
            <polygon points="0,12 10,20 0,28" fill="#000000" stroke="#FFB81C" strokeWidth="2.2" />
            <rect x="22" y="15" width="38" height="10" fill="#007749" />
            <line x1="0" y1="0" x2="25" y2="17" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="0" y1="40" x2="25" y2="23" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="25" y1="15.5" x2="60" y2="15.5" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="25" y1="24.5" x2="60" y2="24.5" stroke="#FFFFFF" strokeWidth="2" />
          </>
        )}

        {iso === 'CM' && (
          <>
            <rect width="20" height="40" x="0" fill="#007A5E" />
            <rect width="20" height="40" x="20" fill="#CE1126" />
            <rect width="20" height="40" x="40" fill="#FCD116" />
            <g transform="translate(30, 20) scale(1.1)" fill="#FCD116">
              <path d={STAR_PATH} />
            </g>
          </>
        )}

        {iso === 'GH' && (
          <>
            <rect width="60" height="13.34" y="0" fill="#CF0921" />
            <rect width="60" height="13.34" y="13.33" fill="#FCD20F" />
            <rect width="60" height="13.34" y="26.67" fill="#006B3D" />
            <g transform="translate(30, 20) scale(1.3)" fill="#000000">
              <path d={STAR_PATH} />
            </g>
          </>
        )}

        {iso === 'NA' && (
          <>
            <polygon points="0,0 60,0 0,40" fill="#003580" />
            <polygon points="60,0 60,40 0,40" fill="#009543" />
            <line x1="0" y1="40" x2="60" y2="0" stroke="#FFFFFF" strokeWidth="11" />
            <line x1="0" y1="40" x2="60" y2="0" stroke="#D21034" strokeWidth="7.5" />
            <circle cx="13" cy="11" r="4.5" fill="#FFCE00" />
          </>
        )}

        {iso === 'MZ' && (
          <>
            <rect width="60" height="12" y="0" fill="#007168" />
            <rect width="60" height="2" y="12" fill="#FFFFFF" />
            <rect width="60" height="12" y="14" fill="#000000" />
            <rect width="60" height="2" y="26" fill="#FFFFFF" />
            <rect width="60" height="12" y="28" fill="#FCE100" />
            <polygon points="0,0 26,20 0,40" fill="#D21034" />
            <g transform="translate(9.5, 20) scale(1.1)" fill="#FCE100">
              <path d={STAR_PATH} />
            </g>
          </>
        )}

        {iso === 'BW' && (
          <>
            <rect width="60" height="14" y="0" fill="#6DA9D2" />
            <rect width="60" height="2" y="14" fill="#FFFFFF" />
            <rect width="60" height="8" y="16" fill="#000000" />
            <rect width="60" height="2" y="24" fill="#FFFFFF" />
            <rect width="60" height="14" y="26" fill="#6DA9D2" />
          </>
        )}

        {iso === 'CI' && (
          <>
            <rect width="20" height="40" x="0" fill="#F77F00" />
            <rect width="20" height="40" x="20" fill="#FFFFFF" />
            <rect width="20" height="40" x="40" fill="#009E60" />
          </>
        )}

        {iso === 'ZM' && (
          <>
            <rect width="60" height="40" fill="#198A00" />
            <rect width="6" height="22" x="42" y="18" fill="#DE2010" />
            <rect width="6" height="22" x="48" y="18" fill="#000000" />
            <rect width="6" height="22" x="54" y="18" fill="#EF7D00" />
            <path d="M 43,12 Q 51,7 58,12 Q 51,14 43,12 Z" fill="#EF7D00" />
          </>
        )}

        {iso === 'JP' && (
          <>
            <rect width="60" height="40" fill="#FFFFFF" />
            <circle cx="30" cy="20" r="10.5" fill="#BC002D" />
          </>
        )}

        {iso === 'FR' && (
          <>
            <rect width="20" height="40" x="0" fill="#0055A4" />
            <rect width="20" height="40" x="20" fill="#FFFFFF" />
            <rect width="20" height="40" x="40" fill="#EF4135" />
          </>
        )}

        {iso === 'SA' && (
          <>
            <rect width="60" height="40" fill="#006C35" />
            <rect x="16" y="13" width="28" height="4.5" rx="1.5" fill="#FFFFFF" />
            <rect x="14" y="23" width="32" height="2.2" rx="1" fill="#FFFFFF" />
          </>
        )}
      </svg>
    </div>
  );
};
