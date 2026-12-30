import {
  ChartNoAxesColumn,
  Dumbbell,
  House,
  SlidersHorizontal,
  Utensils,
  type LucideIcon,
} from 'lucide-react';
import type { PlateColor } from '@/components/ui/plate';

interface NavItem {
  key: 'home' | 'workouts' | 'nutrition' | 'progress' | 'settings';
  href: string;
  icon: LucideIcon;
  plate: PlateColor;
}

export const navItems: NavItem[] = [
  { key: 'home', href: '/', icon: House, plate: 'red' },
  { key: 'workouts', href: '/workouts', icon: Dumbbell, plate: 'blue' },
  { key: 'nutrition', href: '/nutrition', icon: Utensils, plate: 'green' },
  {
    key: 'progress',
    href: '/progress',
    icon: ChartNoAxesColumn,
    plate: 'yellow',
  },
  {
    key: 'settings',
    href: '/settings',
    icon: SlidersHorizontal,
    plate: 'chalk',
  },
];
