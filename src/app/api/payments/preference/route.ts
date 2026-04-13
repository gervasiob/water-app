import { NextRequest } from 'next/server';
import { createPaymentPreference } from '@/modules/payments/payments.controller';

export async function POST(request: NextRequest) {
  return createPaymentPreference(request);
}
