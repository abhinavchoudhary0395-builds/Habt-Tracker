import CheckIn from '../models/CheckIn.js';
import { calculateCurrentStreak, calculateLongestStreak, getTodayInTimezone } from '../utils/localDate.js';
export async function statsForHabit(habit, timezone) { const checkins = await CheckIn.find({ habitId: habit._id }).select('localDate').lean(); return { completedToday: checkins.some((c) => c.localDate === getTodayInTimezone(timezone)), currentStreak: calculateCurrentStreak(checkins, timezone), longestStreak: calculateLongestStreak(checkins) }; }
export async function habitResponse(habit, timezone) { return { id: habit._id.toString(), name: habit.name, description: habit.description, createdAt: habit.createdAt, updatedAt: habit.updatedAt, ...(await statsForHabit(habit, timezone)) }; }
