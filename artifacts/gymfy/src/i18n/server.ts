import type { Metadata } from 'next';
import { cache } from 'react';
import { getPreferences } from '@/lib/preferences/server';
import { createFormatters } from './format';
import { getDictionary } from './get-dictionary';

/** Everything a server component needs to render in the visitor's language. */
export const getI18n = cache(async () => {
  const { locale } = await getPreferences();
  return {
    locale,
    t: getDictionary(locale),
    format: createFormatters(locale),
  };
});

type PageKey = 'workouts' | 'nutrition' | 'progress' | 'settings';

export async function getPageMetadata(page: PageKey): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t[page].metaTitle, description: t[page].metaDescription };
}
