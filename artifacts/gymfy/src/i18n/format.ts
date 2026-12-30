import { intlLocales, timeZone, type Locale } from './config';

const DAY_MS = 86_400_000;

/** Fills {placeholders} in a dictionary string. */
export function fill(
  template: string,
  values: Record<string, string>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    values[key] ?? match,
  );
}

/** Midday of the current calendar day in Amman, safe for day arithmetic. */
export function getToday(): Date {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(new Date());
  const read = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);
  return new Date(Date.UTC(read('year'), read('month') - 1, read('day'), 9));
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_MS);
}

/** Weeks start on Saturday in Jordan. */
export function startOfWeek(date: Date): Date {
  return addDays(date, -((date.getUTCDay() + 1) % 7));
}

export function createFormatters(locale: Locale) {
  const tag = intlLocales[locale];
  const date = (options: Intl.DateTimeFormatOptions) => {
    const formatter = new Intl.DateTimeFormat(tag, { timeZone, ...options });
    return (value: Date) => formatter.format(value);
  };
  const unit = (name: string, unitDisplay: 'short' | 'long') => {
    const formatter = new Intl.NumberFormat(tag, {
      style: 'unit',
      unit: name,
      unitDisplay,
    });
    return (value: number) => formatter.format(value);
  };
  const number = new Intl.NumberFormat(tag);
  const list = new Intl.ListFormat(tag, { type: 'conjunction' });
  const clock = date({ hour: 'numeric', minute: '2-digit' });

  return {
    number: (value: number) => number.format(value),
    list: (values: string[]) => list.format(values),
    kilograms: unit('kilogram', 'short'),
    grams: unit('gram', 'short'),
    minutes: unit('minute', 'long'),
    fullDate: date({ weekday: 'long', day: 'numeric', month: 'long' }),
    dayMonth: date({ day: 'numeric', month: 'numeric' }),
    dayNumber: date({ day: 'numeric' }),
    weekdayNarrow: date({ weekday: 'narrow' }),
    /** Formats a wall-clock time in Amman (UTC+3 all year). */
    time: (hour: number, minute: number) =>
      clock(new Date(Date.UTC(2025, 0, 1, hour - 3, minute))),
  };
}

export type Formatters = ReturnType<typeof createFormatters>;
