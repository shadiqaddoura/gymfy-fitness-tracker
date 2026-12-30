'use client';

import { useRouter } from 'next/navigation';
import { startTransition } from 'react';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/ui/page-header';
import { useDictionary } from '@/i18n/provider';

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useDictionary();
  const router = useRouter();

  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <PageHeader
      plate="red"
      brand={t.brand}
      title={t.error.title}
      intro={t.error.intro}
    >
      <Button variant="onPlate" onClick={retry}>
        {t.error.action}
      </Button>
    </PageHeader>
  );
}
