import { NextRequest } from 'next/server';
import { Role } from '@prisma/client';
import { assertRole, getAuthContext } from '@/lib/auth';
import { fail, ok } from '@/lib/http';
import { createDocumentTypeSchema, upsertUserDocumentSchema } from './documents.dto';
import { DocumentsService } from './documents.service';

const documentsService = new DocumentsService();

export async function createDocumentType(request: NextRequest) {
  try {
    const { role } = getAuthContext(request);
    assertRole(role, [Role.SECRETARY, Role.ADMIN]);
    const body = createDocumentTypeSchema.parse(await request.json());
    const result = await documentsService.createDocumentType(
      body.name,
      body.requiresExpiration,
      body.required
    );
    return ok(result, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 400);
  }
}

export async function upsertUserDocument(request: NextRequest) {
  try {
    const { role } = getAuthContext(request);
    assertRole(role, [Role.SECRETARY, Role.ADMIN, Role.USER]);
    const body = upsertUserDocumentSchema.parse(await request.json());
    const result = await documentsService.upsertUserDocument(body);
    return ok(result, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 400);
  }
}
