import type { LanguageCode, ProductItem } from '../types/cms.ts';

export const USD_TO_KGS_RATE = 87;

export function usdToSom(usd: number): number {
  return Math.round(usd * USD_TO_KGS_RATE);
}

export function getProductPriceSom(
  product: Pick<ProductItem, 'priceUsd' | 'priceKgs'>
): number {
  if (
    typeof product.priceKgs === 'number' &&
    Number.isFinite(product.priceKgs) &&
    product.priceKgs >= 0
  ) {
    return Math.round(product.priceKgs);
  }
  return usdToSom(product.priceUsd);
}

export function getSomUnitLabel(language?: LanguageCode): string {
  if (language === 'uz' || language === 'tr') return 'som';
  if (language === 'en') return 'KGS';
  return 'сом';
}

export function formatSom(amountSom: number, language?: LanguageCode): string {
  const rounded = Math.round(amountSom);
  const formatted = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} ${getSomUnitLabel(language)}`;
}
