import type { DayPart, ExamCode } from './types';

export interface ExamDay {
  code: ExamCode;
  date: string;
  start: string;
  end: string;
  dayPart: Extract<DayPart, 'morning' | 'noon'>;
}

/**
 * The two winter 2027 exam days, from the Ministry of Education timetable.
 * Fixed here (the site has dates but no hours); a test checks the dates against `examSessions`.
 */
export const EXAM_DAYS: readonly ExamDay[] = [
  { code: '35582', date: '2027-01-11', start: '10:00', end: '12:30', dayPart: 'morning' },
  { code: '35581', date: '2027-01-12', start: '13:00', end: '16:45', dayPart: 'noon' },
] as const;

export function examDay(code: ExamCode): ExamDay {
  return EXAM_DAYS.find((day) => day.code === code) ?? EXAM_DAYS[0];
}
