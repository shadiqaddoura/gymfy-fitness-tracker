import type { Metadata, Viewport } from 'next';
import { Alexandria, Readex_Pro } from 'next/font/google';
import type { ReactNode } from 'react';
import { MainNav } from '@/components/navigation/main-nav';
import { mainContentId, SkipLink } from '@/components/navigation/skip-link';
import { directions } from '@/i18n/config';
import { DictionaryProvider } from '@/i18n/provider';
import { getI18n } from '@/i18n/server';
import { cn } from '@/lib/cn';
import { getPreferences } from '@/lib/preferences/server';
import './globals.css';

// Both families draw Latin and Arabic, so the two languages share one voice.
const alexandria = Alexandria({
  subsets: ['latin', 'arabic'],
  variable: '--font-alexandria',
  display: 'swap',
});

const readex = Readex_Pro({
  subsets: ['latin', 'arabic'],
  variable: '--font-readex',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: { default: t.brand, template: t.meta.titleTemplate },
    description: t.meta.description,
    applicationName: t.brand,
  };
}

// Match --canvas in globals.css.
const canvasLight = '#eff1f7';
const canvasDark = '#10121b';

export async function generateViewport(): Promise<Viewport> {
  const { theme } = await getPreferences();
  return {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
    themeColor:
      theme === 'system'
        ? [
            { media: '(prefers-color-scheme: light)', color: canvasLight },
            { media: '(prefers-color-scheme: dark)', color: canvasDark },
          ]
        : theme === 'dark'
          ? canvasDark
          : canvasLight,
  };
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [{ locale, t }, { theme }] = await Promise.all([
    getI18n(),
    getPreferences(),
  ]);

  return (
    <html
      lang={locale}
      dir={directions[locale]}
      data-theme={theme}
      className={cn(alexandria.variable, readex.variable)}
    >
      <body>
        <DictionaryProvider dictionary={t}>
          <SkipLink label={t.common.skipToContent} />
          <div className="min-h-dvh md:flex">
            <MainNav />
            <main
              id={mainContentId}
              tabIndex={-1}
              className="min-w-0 flex-1 pb-[calc(var(--nav-height)+var(--safe-bottom)+2rem)] md:p-6 lg:p-8"
            >
              <div className="mx-auto max-w-6xl">{children}</div>
            </main>
          </div>
        </DictionaryProvider>
      </body>
    </html>
  );
}
