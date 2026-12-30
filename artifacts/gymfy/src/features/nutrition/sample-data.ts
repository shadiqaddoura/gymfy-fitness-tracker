import type { Dictionary } from '@/i18n/types';

interface SampleMeal {
  key: keyof Dictionary['sample']['meals'];
  hour: number;
  minute: number;
  kcal: number;
}

/** Fictional, with fixed totals. Always display alongside a SampleBadge. */
export const sampleDay: {
  kcal: number;
  targetKcal: number;
  protein: number;
  carbs: number;
  fat: number;
  meals: SampleMeal[];
} = {
  kcal: 1650,
  targetKcal: 2300,
  protein: 112,
  carbs: 168,
  fat: 59,
  meals: [
    { key: 'breakfast', hour: 7, minute: 40, kcal: 430 },
    { key: 'lunch', hour: 14, minute: 15, kcal: 640 },
    { key: 'snack', hour: 17, minute: 30, kcal: 210 },
    { key: 'dinner', hour: 20, minute: 45, kcal: 370 },
  ],
};
