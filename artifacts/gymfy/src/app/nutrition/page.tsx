import { NutritionScreen } from '@/features/nutrition/nutrition-screen';
import { getPageMetadata } from '@/i18n/server';

export function generateMetadata() {
  return getPageMetadata('nutrition');
}

export default function Page() {
  return <NutritionScreen />;
}
