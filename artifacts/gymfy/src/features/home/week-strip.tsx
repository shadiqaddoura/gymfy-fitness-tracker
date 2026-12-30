import { SectionTitle } from '@/components/ui/typography';
import { addDays, getToday, startOfWeek } from '@/i18n/format';
import { getI18n } from '@/i18n/server';
import { cn } from '@/lib/cn';

/** The current calendar week in Amman. Real dates, no activity data. */
export async function WeekStrip() {
  const { t, format } = await getI18n();
  const today = getToday();
  const start = startOfWeek(today);

  return (
    <section aria-labelledby="week-title">
      <SectionTitle id="week-title" className="px-1">
        {t.home.weekTitle}
      </SectionTitle>
      <ol data-plate="red" className="mt-3 grid grid-cols-7 gap-1 md:gap-3">
        {Array.from({ length: 7 }, (_, index) => {
          const day = addDays(start, index);
          const isToday = day.getTime() === today.getTime();
          return (
            <li
              key={index}
              aria-current={isToday ? 'date' : undefined}
              className={cn(
                'min-w-0 rounded-2xl py-2.5 text-center md:py-3',
                isToday ? 'bg-plate text-on-plate' : 'bg-raised text-ink',
              )}
            >
              <span className="sr-only">
                {format.fullDate(day)}
                {isToday ? ` (${t.home.today})` : null}
              </span>
              <span aria-hidden className="block text-xs">
                {format.weekdayNarrow(day)}
              </span>
              <span
                aria-hidden
                className="type-figure block text-lg md:text-2xl"
              >
                {format.dayNumber(day)}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
