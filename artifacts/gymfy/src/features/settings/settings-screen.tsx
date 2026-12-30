import { PageBody, PageHeader } from '@/components/ui/page-header';
import { getI18n } from '@/i18n/server';
import { getPreferences } from '@/lib/preferences/server';
import { PreferencesForm } from './preferences-form';

export async function SettingsScreen() {
  const [{ t }, preferences] = await Promise.all([getI18n(), getPreferences()]);

  return (
    <>
      <PageHeader
        plate="chalk"
        brand={t.brand}
        eyebrow={t.nav.settings}
        title={t.settings.title}
        intro={t.settings.intro}
      />
      <PageBody>
        <PreferencesForm preferences={preferences} />
      </PageBody>
    </>
  );
}
