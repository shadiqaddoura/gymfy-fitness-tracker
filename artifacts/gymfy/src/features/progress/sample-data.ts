import type { Dictionary } from '@/i18n/types';

/** Fictional. Always display alongside a SampleBadge. */
export const sampleWeeklySessions = [2, 3, 3, 1, 4, 5];

export const sampleRecentSessions: {
  name: keyof Dictionary['sample']['sessions'];
  daysAgo: number;
  minutes: number;
}[] = [
  { name: 'lowerBody', daysAgo: 8, minutes: 47 },
  { name: 'upperBody', daysAgo: 10, minutes: 55 },
  { name: 'fullBody', daysAgo: 13, minutes: 52 },
];
