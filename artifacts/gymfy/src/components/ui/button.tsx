import { ArrowRight, Clock } from 'lucide-react';
import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-center font-semibold leading-snug transition-transform active:scale-[0.97]';

const variants = {
  /** For use on a coloured plate panel. */
  onPlate: 'bg-on-plate text-plate-deep hover:-translate-y-0.5',
  /** For use on cards. */
  solid: 'bg-plate text-on-plate hover:-translate-y-0.5',
};

type Variant = keyof typeof variants;

export function Button({
  variant = 'solid',
  className,
  ...props
}: ComponentProps<'button'> & { variant?: Variant }) {
  return (
    <button
      type="button"
      className={cn(base, variants[variant], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  href,
  variant = 'solid',
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
      <ArrowRight
        aria-hidden
        className="size-5 shrink-0 rtl:-scale-x-100"
        strokeWidth={2.5}
      />
    </Link>
  );
}

/** An action that is planned but not built. Always disabled, and says so. */
export function UnavailableAction({ label }: { label: string }) {
  return (
    <button
      type="button"
      disabled
      className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border-2 border-dashed border-line-strong px-6 py-2.5 font-semibold leading-snug text-muted"
    >
      <Clock aria-hidden className="size-5 shrink-0" />
      {label}
    </button>
  );
}
