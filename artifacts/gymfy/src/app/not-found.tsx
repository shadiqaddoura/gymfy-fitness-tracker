import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ui/button';
import { PageHeader } from '@/components/ui/page-header';
import { getI18n } from '@/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.notFound.metaTitle, description: t.notFound.intro };
}

export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <PageHeader
      plate="red"
      brand={t.brand}
      eyebrow={t.notFound.metaTitle}
      title={t.notFound.title}
      intro={t.notFound.intro}
    >
      <ButtonLink href="/" variant="onPlate">
        {t.notFound.action}
      </ButtonLink>
    </PageHeader>
  );
}
