import { NextRequest } from 'next/server';
import { upsertUserDocument } from '@/modules/documents/documents.controller';

export async function POST(request: NextRequest) {
  return upsertUserDocument(request);
}
