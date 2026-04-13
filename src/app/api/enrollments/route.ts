import { NextRequest } from 'next/server';
import { createEnrollment } from '@/modules/enrollments/enrollments.controller';

export async function POST(request: NextRequest) {
  return createEnrollment(request);
}
