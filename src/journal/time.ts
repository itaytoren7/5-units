import type { DayPart } from './types';

const TIME = /^([01]\d|2[0-3]):([0-5]\d)$/;

export function isTime(value: unknown): value is string {
  return typeof value === 'string' && TIME.test(value);
}

/** Minutes since midnight, or NaN for an invalid time. */
export function toMinutes(time: string): number {
  const match = TIME.exec(time);
  return match ? Number(match[1]) * 60 + Number(match[2]) : Number.NaN;
}

export function fromMinutes(total: number): string {
  const wrapped = ((Math.round(total) % 1440) + 1440) % 1440;
  return `${String(Math.floor(wrapped / 60)).padStart(2, '0')}:${String(wrapped % 60).padStart(2, '0')}`;
}

/** Sleep length in minutes; crosses midnight when the wake-up time is earlier than the time of falling asleep. */
export function sleepMinutes(fellAsleep: string, wokeUp: string): number {
  const from = toMinutes(fellAsleep);
  const to = toMinutes(wokeUp);
  if (Number.isNaN(from) || Number.isNaN(to)) return 0;
  return to >= from ? to - from : 1440 - from + to;
}

/** 0 hours or more than 16 hours: shown as a soft warning, never blocks saving. */
export function isPlausibleSleep(minutes: number): boolean {
  return minutes > 0 && minutes <= 16 * 60;
}

/** Morning 05:00–11:59 (572 starts at 10:00), noon 12:00–16:59 (571 runs 13:00–16:45), evening 17:00–04:59. */
export function dayPart(time: string): DayPart {
  const minutes = toMinutes(time);
  if (minutes >= 5 * 60 && minutes < 12 * 60) return 'morning';
  if (minutes >= 12 * 60 && minutes < 17 * 60) return 'noon';
  return 'evening';
}

/** Bedtime as hours on a single night axis: times after midnight continue the night (00:30 = 24.5). */
export function bedtimeValue(time: string): number {
  const minutes = toMinutes(time);
  return (minutes < 12 * 60 ? minutes + 1440 : minutes) / 60;
}

/** Converts a night-axis value back to a clock time. */
export function bedtimeFromValue(value: number): string {
  return fromMinutes(value * 60);
}

/** Minutes from one local date+time to another (negative when `to` is earlier). Works across midnight. */
export function minutesBetween(fromDate: string, fromTime: string, toDate: string, toTime: string): number {
  const from = localStamp(fromDate, fromTime);
  const to = localStamp(toDate, toTime);
  return Math.round((to - from) / 60_000);
}

function localStamp(date: string, time: string): number {
  const [year, month, day] = date.split('-').map(Number);
  const minutes = toMinutes(time);
  return new Date(year, (month || 1) - 1, day || 1, Math.floor(minutes / 60), minutes % 60).getTime();
}

/** Shifts a clock time by a number of minutes, wrapping around midnight. */
export function shiftTime(time: string, deltaMinutes: number): string {
  return fromMinutes(toMinutes(time) + deltaMinutes);
}

export function nowLocal(now: Date = new Date()): { date: string; time: string } {
  const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  return { date, time };
}

/** 435 → "7:15". */
export function formatHoursMinutes(minutes: number): string {
  const total = Math.max(0, Math.round(minutes));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

/** 7.5 → "7.5", 7 → "7". */
export function formatHours(hours: number): string {
  return Number.isInteger(hours) ? String(hours) : hours.toFixed(1);
}

/** Rounds to the nearest half (hours or half-hours on a night axis). */
export function roundHalf(value: number): number {
  return Math.round(value * 2) / 2;
}
