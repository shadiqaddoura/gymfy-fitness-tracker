'use client';

import Link from 'next/link';
import { useDictionary } from '@/i18n/provider';
import { cn } from '@/lib/cn';

/** Wordmark with a plate whose slot opens into a G. */
export function Brand({ className }: { className?: string }) {
  const t = useDictionary();
  return (
    <Link
      href="/"
      dir="ltr"
      aria-label={t.common.brandHome}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-xl font-display text-xl font-extrabold tracking-[-0.05em]',
        className,
      )}
    >
      <svg viewBox="0 0 32 32" aria-hidden className="size-7">
        <path
          d="M25.2 8.3A12 12 0 1 0 28 16H17"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
      </svg>
      <span aria-hidden>{t.brand}</span>
    </Link>
  );
}
