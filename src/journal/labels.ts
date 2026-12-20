import type { Ago, DayPart, ExerciseKind, FoodCategory, MistakeCounts, PhonePlace, SleepPlace } from './types';

export const foodLabels: Record<FoodCategory, string> = {
  'heavy-meal': 'ארוחה כבדה',
  'light-meal': 'ארוחה קלה',
  snack: 'חטיף',
  sweet: 'משהו מתוק',
  caffeine: 'קפה / קפאין',
};
export const FOOD_CATEGORIES = Object.keys(foodLabels) as FoodCategory[];

export const exerciseLabels: Record<ExerciseKind, string> = {
  walk: 'הליכה',
  run: 'ריצה',
  gym: 'חדר כושר',
  football: 'כדורגל',
  other: 'אחר',
};
export const EXERCISE_KINDS = Object.keys(exerciseLabels) as ExerciseKind[];

export const agoLabels: Record<Ago, string> = {
  lt30: 'עד חצי שעה',
  '30to60': 'חצי שעה עד שעה',
  '60to120': 'שעה עד שעתיים',
  gt120: 'יותר משעתיים',
};
export const AGO_VALUES = Object.keys(agoLabels) as Ago[];

export const sleepPlaceLabels: Record<SleepPlace, string> = {
  home: 'בבית',
  mia: 'אצל מיה',
};
export const SLEEP_PLACES = Object.keys(sleepPlaceLabels) as SleepPlace[];

export const phoneLabels: Record<PhonePlace, string> = {
  'other-room': 'בחדר אחר',
  'on-desk': 'על השולחן',
  'in-hand': 'ביד',
};
export const PHONE_PLACES = Object.keys(phoneLabels) as PhonePlace[];

export const mistakeLabels: Record<keyof MistakeCounts, string> = {
  calculation: 'חישוב',
  focus: 'חוסר ריכוז / קריאה לא נכונה',
  knowledge: 'חוסר ידע',
  time: 'חוסר זמן',
};
export const MISTAKE_KINDS = Object.keys(mistakeLabels) as Array<keyof MistakeCounts>;

export const dayPartLabels: Record<DayPart, string> = {
  morning: 'בוקר',
  noon: 'צהריים',
  evening: 'ערב',
};

export const scaleHints = {
  sleepQuality: ['גרועה', 'מצוינת'],
  energy: ['אין כוח', 'מלא אנרגיה'],
  stress: ['רגוע', 'לחוץ מאוד'],
  mood: ['רע', 'מצוין'],
} as const;
