export interface RoadmapMonth {
  id: number;
  title: string;
  primaryFocus: string;
  secondaryFocus: string;
  keyTopics: string[];
  goals: string[];
  taskCore: string;
  taskSecondary: string;
  taskBoss: string;
}

export interface DayProgress {
  core: boolean;
  secondary: boolean;
  boss: boolean;
}

export interface WeeklyReflection {
  learned: string;
  improved: string;
  fixNext: string;
}

export interface MonthProgress {
  days: Record<number, DayProgress>; // Day 1-30
  reflections: Record<number, WeeklyReflection>; // Week 1-4
}

export interface UserState {
  progress: Record<number, MonthProgress>; // Month ID -> Progress
  currentMonthId: number;
  isDarkMode: boolean;
  apiKey?: string;
}

export enum ViewState {
  OVERVIEW = 'OVERVIEW',
  MONTH_DETAIL = 'MONTH_DETAIL',
}