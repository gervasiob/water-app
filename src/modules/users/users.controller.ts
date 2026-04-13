import { NextRequest } from 'next/server';
import { Role } from '@prisma/client';
import { assertRole, getAuthContext } from '@/lib/auth';
import { fail, ok } from '@/lib/http';
import { createUserSchema, updateUserSchema } from './users.dto';
import { UsersService } from './users.service';

const usersService = new UsersService();

const readRoles: Role[] = [Role.SECRETARY, Role.ADMIN, Role.TREASURER];
const writeRoles: Role[] = [Role.SECRETARY, Role.ADMIN];

export async function createUser(request: NextRequest) {
  try {
    const { role } = getAuthContext(request);
    assertRole(role, writeRoles);

    const body = createUserSchema.parse(await request.json());
    const user = await usersService.create(body);
    return ok(user, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 400);
  }
}

export async function listUsers(request: NextRequest) {
  try {
    const { role } = getAuthContext(request);
    assertRole(role, readRoles);

    const users = await usersService.list();
    return ok(users);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 403);
  }
}

export async function getUserById(request: NextRequest, id: string) {
  try {
    const { role } = getAuthContext(request);
    assertRole(role, readRoles);

    const user = await usersService.getById(id);
    return ok(user);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 404);
  }
}

export async function updateUser(request: NextRequest, id: string) {
  try {
    const { role } = getAuthContext(request);
    assertRole(role, writeRoles);

    const body = updateUserSchema.parse(await request.json());
    const user = await usersService.update(id, body);
    return ok(user);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 400);
  }
}

export async function deleteUser(request: NextRequest, id: string) {
  try {
    const { role } = getAuthContext(request);
    assertRole(role, [Role.ADMIN]);

    await usersService.delete(id);
    return ok({ success: true });
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 400);
  }
}

export async function loginUser(request: NextRequest) {
  try {
    const body = (await request.json()) as { email: string; password: string };
    const result = await usersService.login(body.email, body.password);
    return ok(result);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 401);
  }
}
