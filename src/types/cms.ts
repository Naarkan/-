export type LanguageCode = 'ru' | 'ky' | 'tr' | 'uz' | 'kk' | 'en';

export type NavTab =
  | 'home'
  | 'marketing'
  | 'catalog'
  | 'travel'
  | 'autobonus'
  | 'socials'
  | 'academy'
  | 'contacts'
  | 'register'
  | 'studio';

export type ProductCategory =
  | 'sealuxe'
  | 'carich'
  | 'ilife'
  | 'nilrich'
  | 'kardli'
  | 'chaneri'
  | 'marvisia'
  | 'cabevin';

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  priceUsd: number;
  priceKgs?: number;
  pv: number;
  unit: string;
  description: string;
  ingredients: string;
  usage: string;
  imageUrl: string;
  inStock: boolean;
}

export interface PromotionItem {
  id: string;
  title: string;
  type: 'travel' | 'promo';
  destination: string;
  dateRange: string;
  conditions: string;
  summary: string;
  imageUrl: string;
  active: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  body: string;
  imageUrl: string;
}

export type LessonTopic = 'marketing' | 'product' | 'sales' | 'psychology' | 'leadership';

export interface TrainingLesson {
  id: string;
  title: string;
  topic: LessonTopic;
  duration: string;
  instructor: string;
  videoUrl: string;
  summary: string;
  keyTakeaways: string[];
}

export interface ServiceCenter {
  id: string;
  country: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
}

export type SocialPlatform =
  | 'instagram'
  | 'tiktok'
  | 'facebook'
  | 'telegram'
  | 'youtube'
  | 'whatsapp';

export interface SocialChannel {
  id: string;
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
  description: string;
}

export interface MarketingLevel {
  level: number;
  title: string;
  qualification: string;
  depthRate: string;
  incomeType: 'active' | 'passive' | 'hybrid';
  notes: string;
}

export interface QualificationTier {
  id: string;
  rank: string;
  requirement: string;
  privileges: string;
}

export interface CountryProductLine {
  country: string;
  specialty: string;
}

export interface BrandPortfolioItem {
  brand: string;
  country: string;
  category: ProductCategory;
  focus: string;
}

export interface StarterPackageInfo {
  entryPriceUsd: number;
  voucherBonusUsd: number;
  productDiscountPercent: number;
  cashbackPercent: number;
  summary: string;
}

export interface CorporateProfile {
  officialName: string;
  foundedYear: string;
  licenseDate: string;
  headquarters: string;
  campusArea: string;
  investment: string;
  mission: string;
  tenet: string;
  businessModel: string;
  historySummary: string;
  rdPartners: string;
  plantationsAndLabs: string;
  certificates: string[];
  assortmentCount: string;
  mlmPreparationYears: string;
  partnerCustomerCountries: string[];
  countryProductLines: CountryProductLine[];
  brandPortfolio: BrandPortfolioItem[];
  starterPackage: StarterPackageInfo;
  marketingHighlights: string[];
  officialCountries: string[];
  featuredVideoUrl?: string;
  internationalRegions: string[];
  autoBonusSummary: string;
  autoBonusRequirements: string[];
  autoBonusRewards: {
    tier: string;
    vehicleClass: string;
    requirement: string;
    extraBonus: string;
  }[];
}

export interface ContactInfo {
  primaryPhone: string;
  whatsappNumber: string;
  email: string;
  headOfficeAddress: string;
  projectAuthor: string;
}

export interface CmsData {
  corporate: CorporateProfile;
  products: ProductItem[];
  promotions: PromotionItem[];
  news: NewsItem[];
  lessons: TrainingLesson[];
  serviceCenters: ServiceCenter[];
  socials: SocialChannel[];
  marketingLevels: MarketingLevel[];
  qualifications: QualificationTier[];
  contacts: ContactInfo;
}

export interface PartnerApplication {
  id: string;
  fullName: string;
  country: string;
  city: string;
  phone: string;
  email: string;
  preferredLanguage: LanguageCode;
  sponsorCode: string;
  goal: string;
  status: 'new' | 'contacted' | 'onboarded';
  createdAt: string;
}
