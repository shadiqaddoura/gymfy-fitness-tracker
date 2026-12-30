import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export function Card({ className, ...props }: ComponentProps<'section'>) {
  return (
    <section
      className={cn(
        'min-w-0 rounded-3xl border border-line bg-surface p-5 md:p-7',
        className,
      )}
      {...props}
    />
  );
}
