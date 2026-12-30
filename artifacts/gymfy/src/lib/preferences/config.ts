import type { Locale } from '@/i18n/config';

export const themes = ['light', 'dark', 'system'] as const;
export type Theme = (typeof themes)[number];

export const defaultTheme: Theme = 'system';

export interface Preferences {
  locale: Locale;
  theme: Theme;
}

export const preferenceCookies: Record<keyof Preferences, string> = {
  locale: 'gymfy_locale',
  theme: 'gymfy_theme',
};

export const preferenceMaxAge = 60 * 60 * 24 * 365;

export const preferencesEndpoint = '/preferences';

export function isTheme(value: unknown): value is Theme {
  return themes.some((theme) => theme === value);
}
