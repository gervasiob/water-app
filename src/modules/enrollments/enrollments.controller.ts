import { NextRequest } from 'next/server';
import { Role } from '@prisma/client';
import { assertRole, getAuthContext } from '@/lib/auth';
import { fail, ok } from '@/lib/http';
import { createEnrollmentSchema } from './enrollments.dto';
import { EnrollmentsService } from './enrollments.service';

const enrollmentsService = new EnrollmentsService();

export async function createEnrollment(request: NextRequest) {
  try {
    const { role } = getAuthContext(request);
    assertRole(role, [Role.ADMIN, Role.SECRETARY, Role.USER]);
    const body = createEnrollmentSchema.parse(await request.json());
    const result = await enrollmentsService.createEnrollment(body.userId, body.listId);
    return ok(result, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 400);
  }
}
