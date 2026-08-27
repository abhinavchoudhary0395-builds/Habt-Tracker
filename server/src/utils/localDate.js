import { DateTime } from 'luxon';

export const validTimezone = (zone) => typeof zone === 'string' && DateTime.now().setZone(zone).isValid;
export const dateFor = (value, zone) => DateTime.fromISO(value, { zone }).startOf('day');
export const getTodayInTimezone = (zone, now = DateTime.now()) => now.setZone(zone).toISODate();
export const getLocalDateFromInstant = (instant, zone) => DateTime.fromJSDate(new Date(instant), { zone }).toISODate();
export const isFutureLocalDate = (localDate, zone, now) => dateFor(localDate, zone) > dateFor(getTodayInTimezone(zone, now), zone);
export const isBeforeHabitCreation = (localDate, createdAt, zone) => dateFor(localDate, zone) < dateFor(getLocalDateFromInstant(createdAt, zone), zone);

// Dates are strings because streaks are calendar concepts, never durations.
export function calculateCurrentStreak(checkins, timezone, now = DateTime.now()) {
  const dates = new Set(checkins.map((c) => typeof c === 'string' ? c : c.localDate));
  let cursor = dateFor(getTodayInTimezone(timezone, now), timezone);
  if (!dates.has(cursor.toISODate())) { cursor = cursor.minus({ days: 1 }); }
  if (!dates.has(cursor.toISODate())) return 0;
  let streak = 0;
  while (dates.has(cursor.toISODate())) { streak += 1; cursor = cursor.minus({ days: 1 }); }
  return streak;
}
export function calculateLongestStreak(checkins) {
  const sorted = [...new Set(checkins.map((c) => typeof c === 'string' ? c : c.localDate))].sort();
  let best = 0, run = 0, previous = null;
  for (const value of sorted) { const current = DateTime.fromISO(value); run = previous && current.diff(previous, 'days').days === 1 ? run + 1 : 1; best = Math.max(best, run); previous = current; }
  return best;
}
