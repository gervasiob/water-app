import { z } from 'zod';

export const createPaymentPreferenceSchema = z.object({
  userId: z.string().cuid(),
  amount: z.number().positive()
});

export const paymentWebhookSchema = z.object({
  externalId: z.string().min(1),
  status: z.enum(['APPROVED', 'REJECTED', 'CANCELLED']),
  amount: z.number().positive(),
  userId: z.string().cuid()
});
