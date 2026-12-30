import { WorkoutsScreen } from '@/features/workouts/workouts-screen';
import { getPageMetadata } from '@/i18n/server';

export function generateMetadata() {
  return getPageMetadata('workouts');
}

export default function Page() {
  return <WorkoutsScreen />;
}
