import type { Metadata } from 'next';
import { HomeScreen } from '@/features/home/home-screen';
import { getI18n } from '@/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: { absolute: t.home.metaTitle },
    description: t.home.metaDescription,
  };
}

export default function Page() {
  return <HomeScreen />;
}
