import { ProgressScreen } from '@/features/progress/progress-screen';
import { getPageMetadata } from '@/i18n/server';

export function generateMetadata() {
  return getPageMetadata('progress');
}

export default function Page() {
  return <ProgressScreen />;
}
