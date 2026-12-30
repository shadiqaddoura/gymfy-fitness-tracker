import { Card } from '@/components/ui/card';
import { PageBody, PageHeader } from '@/components/ui/page-header';
import {
  PlannedList,
  PreviewNotice,
  SampleBadge,
} from '@/components/ui/placeholder';
import { SectionTitle } from '@/components/ui/typography';
import { addDays, fill, getToday, startOfWeek } from '@/i18n/format';
import { getI18n } from '@/i18n/server';
import { sampleRecentSessions, sampleWeeklySessions } from './sample-data';

export async function ProgressScreen() {
  const { t, format } = await getI18n();
  const copy = t.progress;
  const today = getToday();
  const thisWeek = startOfWeek(today);
  // The sample ends with last week, so it never claims anything about today.
  const weeks = sampleWeeklySessions.map((count, index) => ({
    count,
    start: addDays(thisWeek, (index - sampleWeeklySessions.length) * 7),
  }));

  return (
    <>
      <PageHeader
        plate="yellow"
        brand={t.brand}
        eyebrow={t.nav.progress}
        title={copy.title}
        intro={copy.intro}
      />
      <PageBody>
        <PreviewNotice>{copy.notice}</PreviewNotice>
        <Card aria-labelledby="weeks-title" data-plate="yellow">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SectionTitle id="weeks-title">{copy.weeksTitle}</SectionTitle>
            <SampleBadge label={t.common.sampleData} />
          </div>
          <p className="mt-1 text-sm text-muted">{copy.weeksHint}</p>
          <ol className="mt-6 grid grid-cols-6 items-end gap-2 md:gap-6">
            {weeks.map(({ count, start }) => (
              <li key={start.getTime()} className="min-w-0">
                <span className="sr-only">
                  {fill(copy.weekSummary, {
                    date: format.fullDate(start),
                    count: format.number(count),
                  })}
                </span>
                <div aria-hidden className="text-center">
                  <p className="type-figure mb-2 text-lg md:text-2xl">
                    {format.number(count)}
                  </p>
                  <div className="grid gap-1">
                    {Array.from({ length: count }, (_, index) => (
                      <span
                        key={index}
                        className="h-5 rounded-md border-b-4 border-plate-deep bg-plate md:h-7"
                      />
                    ))}
                  </div>
                  <p className="mt-2 border-t-4 border-steel pt-2 text-xs text-muted md:text-sm">
                    {format.dayMonth(start)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Card>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <section aria-labelledby="recent-title" className="px-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SectionTitle id="recent-title">{copy.recentTitle}</SectionTitle>
              <SampleBadge label={t.common.sampleData} />
            </div>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {sampleRecentSessions.map((session) => (
                <li
                  key={session.daysAgo}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <h3 className="font-semibold">
                      {t.sample.sessions[session.name]}
                    </h3>
                    <p className="text-muted">
                      {format.fullDate(addDays(today, -session.daysAgo))}
                    </p>
                  </div>
                  <p className="shrink-0 font-semibold">
                    {format.minutes(session.minutes)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
          <PlannedList
            title={t.common.plannedTitle}
            items={[copy.planned.lifts, copy.planned.review]}
          />
        </div>
      </PageBody>
    </>
  );
}
