import { UnavailableAction } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Meter } from '@/components/ui/meter';
import { PageBody, PageHeader } from '@/components/ui/page-header';
import {
  PlannedList,
  PreviewNotice,
  SampleBadge,
} from '@/components/ui/placeholder';
import { SectionTitle, Stat } from '@/components/ui/typography';
import { fill } from '@/i18n/format';
import { getI18n } from '@/i18n/server';
import { sampleDay } from './sample-data';

export async function NutritionScreen() {
  const { t, format } = await getI18n();
  const copy = t.nutrition;
  const kcal = (value: number) =>
    fill(t.units.kcal, { value: format.number(value) });

  return (
    <>
      <PageHeader
        plate="green"
        brand={t.brand}
        eyebrow={t.nav.nutrition}
        title={copy.title}
        intro={copy.intro}
      />
      <PageBody>
        <PreviewNotice>{copy.notice}</PreviewNotice>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-8">
          <Card aria-labelledby="day-title" data-plate="green">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SectionTitle id="day-title">{copy.dayTitle}</SectionTitle>
              <SampleBadge label={t.common.sampleData} />
            </div>
            <p className="mt-6 text-sm text-muted">{copy.energy}</p>
            <p className="mb-4 flex flex-wrap items-baseline gap-x-2">
              <span className="type-figure text-4xl text-plate-text md:text-5xl">
                {format.number(sampleDay.kcal)}
              </span>
              <span className="text-muted">
                {fill(copy.ofTarget, { target: kcal(sampleDay.targetKcal) })}
              </span>
            </p>
            <Meter value={sampleDay.kcal} max={sampleDay.targetKcal} />
            <dl className="mt-6 flex flex-wrap justify-between gap-x-4 gap-y-3">
              <Stat
                label={copy.protein}
                value={format.grams(sampleDay.protein)}
              />
              <Stat label={copy.carbs} value={format.grams(sampleDay.carbs)} />
              <Stat label={copy.fat} value={format.grams(sampleDay.fat)} />
            </dl>
          </Card>

          <section aria-labelledby="meals-title" className="px-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SectionTitle id="meals-title">{copy.mealsTitle}</SectionTitle>
              <SampleBadge label={t.common.sampleData} />
            </div>
            <ol
              data-plate="green"
              className="mb-6 ms-1.5 mt-5 border-s-2 border-line"
            >
              {sampleDay.meals.map((meal) => (
                <li key={meal.key} className="relative pb-6 ps-6 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute -start-[0.5625rem] top-1 size-4 rounded-full border-4 border-canvas bg-plate"
                  />
                  <p className="text-sm text-muted">
                    {format.time(meal.hour, meal.minute)}
                  </p>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-semibold">
                      {t.sample.meals[meal.key].name}
                    </h3>
                    <p className="shrink-0 font-semibold tabular-nums">
                      {kcal(meal.kcal)}
                    </p>
                  </div>
                  <p className="text-muted">{t.sample.meals[meal.key].items}</p>
                </li>
              ))}
            </ol>
            <UnavailableAction
              label={fill(t.common.unavailableAction, {
                action: copy.logAction,
              })}
            />
          </section>
        </div>
        <PlannedList
          title={t.common.plannedTitle}
          items={[copy.planned.log, copy.planned.local]}
        />
      </PageBody>
    </>
  );
}
