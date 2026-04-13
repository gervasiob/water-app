import { z } from 'zod';

export const createEnrollmentSchema = z.object({
  userId: z.string().cuid(),
  listId: z.string().cuid()
});
