import { NextRequest } from 'next/server';
import { generateStatements } from '@/modules/finance/finance.controller';

export async function POST(request: NextRequest) {
  return generateStatements(request);
}
