import { Role } from '@prisma/client';
import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(2),
  lastName: z.string().min(2),
  dni: z.string().min(5),
  email: z.string().email(),
  phone: z.string().min(5).optional(),
  profilePhoto: z.string().url().optional(),
  password: z.string().min(8),
  role: z.nativeEnum(Role).optional(),
  customFields: z.record(z.unknown()).optional()
});

export const updateUserSchema = createUserSchema.partial().omit({ password: true });

export type CreateUserDto = z.infer<typeof createUserSchema>;
export type UpdateUserDto = z.infer<typeof updateUserSchema>;
