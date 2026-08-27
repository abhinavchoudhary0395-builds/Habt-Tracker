import { DateTime } from 'luxon';
import { calculateCurrentStreak, calculateLongestStreak, getLocalDateFromInstant, isBeforeHabitCreation, isFutureLocalDate } from '../src/utils/localDate.js';
const at = (iso) => DateTime.fromISO(iso, { zone: 'utc' });
describe('timezone-aware local calendar logic', () => {
  test('Asia/Kolkata turns less than 24 hours into consecutive days', () => { expect(getLocalDateFromInstant('2026-03-10T14:30:00Z', 'Asia/Kolkata')).toBe('2026-03-10'); expect(getLocalDateFromInstant('2026-03-11T10:30:00Z', 'Asia/Kolkata')).toBe('2026-03-11'); expect(calculateLongestStreak(['2026-03-10', '2026-03-11'])).toBe(2); });
  test('same local day remains a single streak date', () => { expect(getLocalDateFromInstant('2026-03-12T17:30:00Z', 'Asia/Kolkata')).toBe('2026-03-12'); expect(calculateLongestStreak(['2026-03-12', '2026-03-12'])).toBe(1); });
  test('current streak may end today', () => expect(calculateCurrentStreak(['2026-08-25','2026-08-26','2026-08-27'], 'Asia/Kolkata', at('2026-08-27T10:00Z'))).toBe(3));
  test('current streak may end yesterday', () => expect(calculateCurrentStreak(['2026-08-24','2026-08-25','2026-08-26'], 'Asia/Kolkata', at('2026-08-27T10:00Z'))).toBe(3));
  test('current streak is broken if yesterday is missing', () => expect(calculateCurrentStreak(['2026-08-25'], 'Asia/Kolkata', at('2026-08-27T10:00Z'))).toBe(0));
  test('longest streak is recalculated after backfill', () => { expect(calculateLongestStreak(['2026-08-20','2026-08-22'])).toBe(1); expect(calculateLongestStreak(['2026-08-20','2026-08-21','2026-08-22'])).toBe(3); });
  test('future and pre-creation dates are rejected by calendar day', () => { expect(isFutureLocalDate('2026-08-28','Asia/Kolkata',at('2026-08-27T12:00Z'))).toBe(true); expect(isBeforeHabitCreation('2026-08-19','2026-08-20T18:45:00Z','Asia/Kolkata')).toBe(true); });
  test('DST boundary uses local dates, not 24-hour arithmetic', () => { expect(getLocalDateFromInstant('2026-03-08T07:30:00Z','America/New_York')).toBe('2026-03-08'); expect(getLocalDateFromInstant('2026-03-09T06:30:00Z','America/New_York')).toBe('2026-03-09'); expect(calculateLongestStreak(['2026-03-08','2026-03-09'])).toBe(2); });
});
