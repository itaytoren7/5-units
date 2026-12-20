import { describe, expect, it } from 'vitest';
import { examSessions } from '@/data/syllabus';
import { EXAM_DAYS } from './exams';
import { dayPart } from './time';

describe('journal exam days', () => {
  it('match the winter 2027 dates of the site', () => {
    const winter = examSessions.find((session) => session.id === 'winter-2027');
    expect(winter).toBeDefined();
    for (const day of EXAM_DAYS) expect(winter!.dates[day.code]).toBe(day.date);
  });
  it('have a part of the day that matches their start time', () => {
    for (const day of EXAM_DAYS) expect(dayPart(day.start)).toBe(day.dayPart);
    expect(EXAM_DAYS.map((day) => [day.code, day.start, day.end])).toEqual([
      ['35582', '10:00', '12:30'],
      ['35581', '13:00', '16:45'],
    ]);
  });
});
