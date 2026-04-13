import { NextRequest } from 'next/server';
import { createUser, listUsers } from '@/modules/users/users.controller';

export async function GET(request: NextRequest) {
  return listUsers(request);
}

export async function POST(request: NextRequest) {
  return createUser(request);
}
