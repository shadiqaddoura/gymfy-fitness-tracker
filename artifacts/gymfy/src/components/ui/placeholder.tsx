import { FlaskConical, Info } from 'lucide-react';
import { SectionTitle } from './typography';

/** Marks fictional content. Required next to any sample figure. */
export function SampleBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-dashed border-line-strong px-2.5 py-0.5 text-xs font-medium text-muted">
      <FlaskConical aria-hidden className="size-3.5" />
      {label}
    </span>
  );
}

/** Explains what does and does not work on the page yet. */
export function PreviewNotice({ children }: { children: string }) {
  return (
    <p className="flex gap-3 px-1 text-sm text-muted md:text-base">
      <Info aria-hidden className="mt-0.5 size-5 shrink-0" />
      <span className="max-w-prose">{children}</span>
    </p>
  );
}

/** Planned capabilities. Plain text on purpose: nothing here is clickable. */
export function PlannedList({
  title,
  items,
}: {
  title: string;
  items: { title: string; body: string }[];
}) {
  return (
    <section aria-labelledby="planned-title" className="px-1">
      <SectionTitle id="planned-title">{title}</SectionTitle>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.title} className="py-4">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
