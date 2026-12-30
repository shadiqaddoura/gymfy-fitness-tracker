import { ButtonLink } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Meter } from '@/components/ui/meter';
import { PageBody, PageHeader } from '@/components/ui/page-header';
import { PreviewNotice, SampleBadge } from '@/components/ui/placeholder';
import { LoadedBar } from '@/components/ui/plate';
import { SectionTitle, Stat } from '@/components/ui/typography';
import { sampleDay } from '@/features/nutrition/sample-data';
import { sampleSession } from '@/features/workouts/sample-data';
import { fill, getToday } from '@/i18n/format';
import { getI18n } from '@/i18n/server';
import { ScrollCue } from './scroll-cue';
import { WeekStrip } from './week-strip';

export async function HomeScreen() {
  const { t, format } = await getI18n();
  const copy = t.home;
  const firstLift = sampleSession.exercises[0];

  return (
    <>
      <PageHeader
        plate="red"
        brand={t.brand}
        eyebrow={format.fullDate(getToday())}
        title={copy.title}
        intro={copy.intro}
      />
      <ScrollCue
        label={copy.scrollCue}
        targetId="overview-title"
        untilId="home-nutrition-title"
      />
      <PageBody>
        <WeekStrip />

        <section aria-labelledby="overview-title">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
            <SectionTitle id="overview-title" className="scroll-mt-4">{copy.overviewTitle}</SectionTitle>
            <SampleBadge label={t.common.sampleData} />
          </div>
          <PreviewNotice>{copy.notice}</PreviewNotice>

          <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-6">
            <Card
              aria-labelledby="home-workout-title"
              data-plate="blue"
              className="flex flex-col"
            >
              <p className="font-semibold text-plate-text">
                {copy.workoutTitle}
              </p>
              <SectionTitle id="home-workout-title" as="h3">
                {t.sample.sessions[sampleSession.name]}
              </SectionTitle>
              <div className="my-6 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm text-muted">{copy.firstLift}</p>
                  <p className="font-semibold leading-snug">
                    {t.sample.exercises[firstLift.key]}
                  </p>
                  <p className="type-figure mt-1 text-3xl md:text-5xl">
                    {format.kilograms(firstLift.kilograms)}
                  </p>
                </div>
                <LoadedBar
                  plates={firstLift.plates}
                  label={fill(t.workouts.platesPerSide, {
                    plates: format.list(
                      firstLift.plates.map(format.kilograms),
                    ),
                  })}
                  className="h-24 w-32 shrink-0 md:h-32 md:w-56"
                />
              </div>
              <div className="mt-auto flex flex-wrap items-end justify-between gap-5">
                <dl className="flex gap-8">
                  <Stat
                    label={copy.exercises}
                    value={format.number(sampleSession.exercises.length)}
                  />
                  <Stat
                    label={copy.duration}
                    value={format.minutes(sampleSession.minutes)}
                  />
                </dl>
                <ButtonLink href="/workouts" className="w-full sm:w-auto">
                  {copy.openWorkouts}
                </ButtonLink>
              </div>
            </Card>

            <Card
              aria-labelledby="home-nutrition-title"
              data-plate="green"
              className="flex flex-col"
            >
              <SectionTitle
                id="home-nutrition-title"
                as="h3"
                className="text-plate-text"
              >
                {copy.nutritionTitle}
              </SectionTitle>
              <p className="type-figure mt-5 text-4xl md:text-5xl">
                {format.number(sampleDay.kcal)}
              </p>
              <p className="mb-5 text-muted">
                {fill(copy.ofTarget, {
                  target: fill(t.units.kcal, {
                    value: format.number(sampleDay.targetKcal),
                  }),
                })}
              </p>
              <Meter value={sampleDay.kcal} max={sampleDay.targetKcal} />
              <div className="mt-auto pt-6">
                <ButtonLink href="/nutrition" className="w-full">
                  {copy.openNutrition}
                </ButtonLink>
              </div>
            </Card>
          </div>
        </section>
      </PageBody>
    </>
  );
}
