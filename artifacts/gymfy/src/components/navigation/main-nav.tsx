'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brand } from '@/components/ui/brand';
import { useDictionary } from '@/i18n/provider';
import { cn } from '@/lib/cn';
import { navItems } from './nav-items';

/** One landmark: a bottom bar on phones, a side column from md upwards. */
export function MainNav() {
  const t = useDictionary();
  const pathname = usePathname();

  return (
    <nav
      aria-label={t.nav.label}
      className={cn(
        'fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface pb-[var(--safe-bottom)]',
        'md:sticky md:inset-x-auto md:bottom-auto md:top-0 md:h-dvh md:w-56 md:shrink-0 md:overflow-y-auto',
        'md:border-e md:border-t-0 md:px-4 md:py-7 lg:w-64',
      )}
    >
      <Brand className="mb-8 hidden px-2 md:inline-flex" />
      <ul className="mx-auto grid h-[var(--nav-height)] max-w-lg grid-cols-5 px-1 md:mx-0 md:flex md:h-auto md:flex-col md:gap-1 md:px-0">
        {navItems.map(({ key, href, icon: Icon, plate }) => {
          const active = pathname === href;
          return (
            <li key={key} data-plate={plate} className="min-w-0">
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group flex h-full min-h-12 flex-col items-center justify-center gap-1 rounded-2xl',
                  'focus-visible:-outline-offset-4 active:scale-95 transition-transform',
                  'md:flex-row md:justify-start md:gap-3 md:p-2',
                  active ? 'text-ink' : 'text-muted hover:text-ink',
                  active && 'md:bg-raised',
                )}
              >
                <span
                  className={cn(
                    'grid h-8 w-12 place-items-center rounded-full md:size-10',
                    active
                      ? 'bg-plate text-on-plate'
                      : 'group-hover:bg-raised',
                  )}
                >
                  <Icon aria-hidden className="size-5" strokeWidth={2.25} />
                </span>
                <span
                  className={cn(
                    'max-w-full truncate text-[0.6875rem] leading-4 md:text-base md:leading-6',
                    active ? 'font-semibold' : 'font-medium',
                  )}
                >
                  {t.nav[key]}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
