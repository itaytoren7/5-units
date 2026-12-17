import { describe, expect, it } from 'vitest';
import { bedtimeValue, dayPart, formatHoursMinutes, isPlausibleSleep, minutesBetween, shiftTime, sleepMinutes } from './time';

describe('journal time', () => {
  it('measures sleep across midnight', () => {
    expect(sleepMinutes('23:30', '06:45')).toBe(435);
    expect(formatHoursMinutes(435)).toBe('7:15');
  });
  it('measures sleep that starts after midnight', () => {
    expect(sleepMinutes('00:40', '07:10')).toBe(390);
  });
  it('returns 0 for equal times and marks it as implausible', () => {
    expect(sleepMinutes('22:00', '22:00')).toBe(0);
    expect(isPlausibleSleep(0)).toBe(false);
    expect(isPlausibleSleep(17 * 60)).toBe(false);
    expect(isPlausibleSleep(435)).toBe(true);
  });
  it('splits the day into morning, noon and evening', () => {
    expect(dayPart('05:00')).toBe('morning');
    expect(dayPart('10:00')).toBe('morning');
    expect(dayPart('11:59')).toBe('morning');
    expect(dayPart('12:00')).toBe('noon');
    expect(dayPart('13:00')).toBe('noon');
    expect(dayPart('16:59')).toBe('noon');
    expect(dayPart('17:00')).toBe('evening');
    expect(dayPart('02:00')).toBe('evening');
    expect(dayPart('04:59')).toBe('evening');
  });
  it('shifts clock times, also back across midnight', () => {
    expect(shiftTime('10:00', -60)).toBe('09:00');
    expect(shiftTime('07:00', -420)).toBe('00:00');
    expect(shiftTime('06:30', -450)).toBe('23:00');
  });
  it('treats times after midnight as the continuation of the night', () => {
    expect(bedtimeValue('00:30')).toBeGreaterThan(bedtimeValue('23:30'));
    expect(bedtimeValue('00:30')).toBe(24.5);
  });
  it('counts minutes across midnight', () => {
    expect(minutesBetween('2026-12-17', '23:30', '2026-12-18', '00:15')).toBe(45);
    expect(minutesBetween('2026-12-17', '16:05', '2026-12-17', '17:20')).toBe(75);
  });
});
