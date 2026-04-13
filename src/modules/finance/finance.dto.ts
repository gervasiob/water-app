import { z } from 'zod';

export const generateStatementsSchema = z.object({
  period: z.coerce.date()
});
