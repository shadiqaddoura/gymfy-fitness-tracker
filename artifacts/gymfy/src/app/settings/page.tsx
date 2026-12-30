import { SettingsScreen } from '@/features/settings/settings-screen';
import { getPageMetadata } from '@/i18n/server';

export function generateMetadata() {
  return getPageMetadata('settings');
}

export default function Page() {
  return <SettingsScreen />;
}
