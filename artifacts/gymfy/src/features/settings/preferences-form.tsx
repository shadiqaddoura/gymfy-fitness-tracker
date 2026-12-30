'use client';

import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { startTransition, useOptimistic, useState, useTransition } from 'react';
import { locales } from '@/i18n/config';
import { useDictionary } from '@/i18n/provider';
import { cn } from '@/lib/cn';
import { savePreferences } from '@/lib/preferences/client';
import {
  themes,
  type Preferences,
  type Theme,
} from '@/lib/preferences/config';
import { OptionGroup } from './option-group';

const themeIcons: Record<Theme, LucideIcon> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

export function PreferencesForm({ preferences }: { preferences: Preferences }) {
  const t = useDictionary();
  const copy = t.settings;
  const router = useRouter();
  const [isSaving, startSaving] = useTransition();
  const [result, setResult] = useState<'saved' | 'error' | null>(null);
  const [current, setCurrent] = useOptimistic(
    preferences,
    (state, changes: Partial<Preferences>) => ({ ...state, ...changes }),
  );

  function update(changes: Partial<Preferences>) {
    startSaving(async () => {
      setCurrent(changes);
      const ok = await savePreferences(changes);
      startTransition(() => {
        setResult(ok ? 'saved' : 'error');
        // The server re-renders lang, dir, strings and theme from the cookies.
        if (ok) router.refresh();
      });
    });
  }

  const status = isSaving
    ? copy.saving
    : result === 'saved'
      ? copy.saved
      : result === 'error'
        ? copy.saveError
        : '';

  return (
    <div>
      <div className="grid items-start gap-9 lg:grid-cols-2 lg:gap-8">
        <OptionGroup
          name="language"
          legend={copy.languageTitle}
          hint={copy.languageHint}
          options={locales.map((locale) => ({
            value: locale,
            label: copy.languages[locale],
            lang: locale,
          }))}
          value={current.locale}
          onChange={(locale) => update({ locale })}
        />
        <OptionGroup
          name="appearance"
          legend={copy.appearanceTitle}
          hint={copy.appearanceHint}
          options={themes.map((theme) => ({
            value: theme,
            label: copy.themes[theme],
            icon: themeIcons[theme],
          }))}
          value={current.theme}
          onChange={(theme) => update({ theme })}
        />
      </div>
      <p
        role="status"
        data-plate="red"
        className={cn(
          'mt-5 min-h-7 px-1 font-medium',
          !isSaving && result === 'error' ? 'text-plate-text' : 'text-muted',
        )}
      >
        {status}
      </p>
    </div>
  );
}
