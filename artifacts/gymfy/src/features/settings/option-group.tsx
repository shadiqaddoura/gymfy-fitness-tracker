import { Check, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface Option<Value extends string> {
  value: Value;
  label: string;
  /** Language of the label, when it differs from the page. */
  lang?: string;
  icon?: LucideIcon;
}

/** Native radio group drawn as large rows. */
export function OptionGroup<Value extends string>({
  name,
  legend,
  hint,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  hint: string;
  options: Option<Value>[];
  value: Value;
  onChange: (value: Value) => void;
}) {
  const hintId = `${name}-hint`;
  return (
    <fieldset aria-describedby={hintId} className="min-w-0">
      <legend className="type-title px-1">{legend}</legend>
      <p id={hintId} className="mt-1 px-1 text-muted">
        {hint}
      </p>
      <div className="mt-4 grid gap-2">
        {options.map(({ value: option, label, lang, icon: Icon }) => {
          const checked = option === value;
          return (
            <label
              key={option}
              className={cn(
                'relative flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border-2 bg-surface px-4 py-3',
                'has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink',
                checked
                  ? 'border-ink'
                  : 'border-line hover:border-line-strong',
              )}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={checked}
                onChange={() => onChange(option)}
                className="absolute inset-0 size-full cursor-pointer opacity-0"
              />
              {Icon ? <Icon aria-hidden className="size-6 shrink-0" /> : null}
              <span lang={lang} className="flex-1 text-lg font-semibold">
                {label}
              </span>
              <span
                aria-hidden
                className={cn(
                  'grid size-7 shrink-0 place-items-center rounded-full border-2',
                  checked
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-line-strong',
                )}
              >
                {checked ? <Check className="size-4" strokeWidth={3.5} /> : null}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
