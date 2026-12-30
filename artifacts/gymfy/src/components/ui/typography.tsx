import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function SectionTitle({
  id,
  as: Tag = 'h2',
  className,
  children,
}: {
  id?: string;
  as?: 'h2' | 'h3';
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id} className={cn('type-title', className)}>
      {children}
    </Tag>
  );
}

/** Label and value pair; place inside a <dl>. */
export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="type-figure text-2xl">{value}</dd>
    </div>
  );
}
