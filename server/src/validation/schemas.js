import { z } from 'zod';
import { validTimezone } from '../utils/localDate.js';
export const registerSchema = z.object({ email: z.string().email(), password: z.string().min(8).max(128), timezone: z.string().refine(validTimezone, 'Timezone must be a valid IANA timezone') });
export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });
export const habitSchema = z.object({ name: z.string().trim().min(1).max(100), description: z.string().trim().max(500).optional().default('') });
export const checkInSchema = z.object({ localDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'localDate must be YYYY-MM-DD').optional() });
