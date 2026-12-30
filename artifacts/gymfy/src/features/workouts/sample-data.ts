import type { PlateWeight } from '@/components/ui/plate';
import type { Dictionary } from '@/i18n/types';

interface SampleExercise {
  key: keyof Dictionary['sample']['exercises'];
  sets: number;
  reps: number;
  kilograms: number;
  /** Plates on each side of a 20 kg bar, heaviest first. */
  plates: PlateWeight[];
}

/** Fictional. Always display alongside a SampleBadge. */
export const sampleSession: {
  name: keyof Dictionary['sample']['sessions'];
  minutes: number;
  exercises: [SampleExercise, ...SampleExercise[]];
} = {
  name: 'fullBody',
  minutes: 52,
  exercises: [
    { key: 'squat', sets: 5, reps: 5, kilograms: 110, plates: [25, 15, 5] },
    { key: 'bench', sets: 4, reps: 8, kilograms: 70, plates: [25] },
    { key: 'row', sets: 4, reps: 8, kilograms: 60, plates: [20] },
    { key: 'press', sets: 3, reps: 10, kilograms: 40, plates: [10] },
  ],
};
