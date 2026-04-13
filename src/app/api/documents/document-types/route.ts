import { NextRequest } from 'next/server';
import { createDocumentType } from '@/modules/documents/documents.controller';

export async function POST(request: NextRequest) {
  return createDocumentType(request);
}
