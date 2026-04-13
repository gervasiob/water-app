import { NextRequest } from 'next/server';
import { loginUser } from '@/modules/users/users.controller';

export async function POST(request: NextRequest) {
  return loginUser(request);
}
