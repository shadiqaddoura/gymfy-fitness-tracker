import { cookies, headers } from 'next/headers';
import { cache } from 'react';
import { defaultLocale, isLocale, type Locale } from '@/i18n/config';
import {
  defaultTheme,
  isTheme,
  preferenceCookies,
  type Preferences,
} from './config';

/** Reads saved preferences; a first visit follows the browser's language. */
export const getPreferences = cache(async (): Promise<Preferences> => {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const locale = cookieStore.get(preferenceCookies.locale)?.value;
  const theme = cookieStore.get(preferenceCookies.theme)?.value;
  return {
    locale: isLocale(locale)
      ? locale
      : localeFromHeader(headerStore.get('accept-language')),
    theme: isTheme(theme) ? theme : defaultTheme,
  };
});

function localeFromHeader(header: string | null): Locale {
  const first = header?.split(',')[0]?.trim().slice(0, 2).toLowerCase();
  return isLocale(first) ? first : defaultLocale;
}
