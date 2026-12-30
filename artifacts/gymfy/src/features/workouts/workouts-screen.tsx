import { UnavailableAction } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { PageBody, PageHeader } from '@/components/ui/page-header';
import {
  PlannedList,
  PreviewNotice,
  SampleBadge,
} from '@/components/ui/placeholder';
import { LoadedBar } from '@/components/ui/plate';
import { SectionTitle } from '@/components/ui/typography';
import { fill } from '@/i18n/format';
import { getI18n } from '@/i18n/server';
import { sampleSession } from './sample-data';

export async function WorkoutsScreen() {
  const { t, format } = await getI18n();
  const copy = t.workouts;

  return (
    <>
      <PageHeader
        plate="blue"
        brand={t.brand}
        eyebrow={t.nav.workouts}
        title={copy.title}
        intro={copy.intro}
      />
      <PageBody>
        <PreviewNotice>{copy.notice}</PreviewNotice>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <Card aria-labelledby="session-title">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm text-muted">{copy.sessionLabel}</p>
                <SectionTitle id="session-title">
                  {t.sample.sessions[sampleSession.name]}
                </SectionTitle>
              </div>
              <SampleBadge label={t.common.sampleData} />
            </div>
            <ol className="mt-4 divide-y divide-line">
              {sampleSession.exercises.map((exercise) => (
                <li
                  key={exercise.key}
                  className="flex items-center justify-between gap-3 py-4"
                >
                  <div className="min-w-0">
                    <h3 className="font-semibold leading-snug">
                      {t.sample.exercises[exercise.key]}
                    </h3>
                    <p className="type-figure mt-1 text-2xl md:text-3xl">
                      {format.kilograms(exercise.kilograms)}
                    </p>
                    <p className="text-sm text-muted">
                      {fill(copy.setsAndReps, {
                        sets: format.number(exercise.sets),
                        reps: format.number(exercise.reps),
                      })}
                    </p>
                  </div>
                  <LoadedBar
                    plates={exercise.plates}
                    label={fill(copy.platesPerSide, {
                      plates: format.list(
                        exercise.plates.map(format.kilograms),
                      ),
                    })}
                    className="w-28 shrink-0 md:h-20 md:w-48"
                  />
                </li>
              ))}
            </ol>
            <p className="mb-5 text-end text-sm text-muted">{copy.perSide}</p>
            <UnavailableAction
              label={fill(t.common.unavailableAction, {
                action: copy.logAction,
              })}
            />
          </Card>
          <PlannedList
            title={t.common.plannedTitle}
            items={[copy.planned.log, copy.planned.repeat]}
          />
        </div>
      </PageBody>
    </>
  );
}
