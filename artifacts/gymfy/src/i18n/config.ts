export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const directions: Record<Locale, 'ltr' | 'rtl'> = {
  en: 'ltr',
  ar: 'rtl',
};

/** BCP 47 tags for Intl. en-GB gives the day-month order used in Jordan. */
export const intlLocales: Record<Locale, string> = {
  en: 'en-GB',
  ar: 'ar-JO',
};

export const timeZone = 'Asia/Amman';

export function isLocale(value: unknown): value is Locale {
  return locales.some((locale) => locale === value);
}
