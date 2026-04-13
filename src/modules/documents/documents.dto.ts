import { z } from 'zod';

export const createDocumentTypeSchema = z.object({
  name: z.string().min(2),
  requiresExpiration: z.boolean(),
  required: z.boolean()
});

export const upsertUserDocumentSchema = z.object({
  userId: z.string().cuid(),
  documentTypeId: z.string().cuid(),
  fileUrl: z.string().url(),
  expirationDate: z.coerce.date().nullable()
});

export type UpsertUserDocumentDto = z.infer<typeof upsertUserDocumentSchema>;
