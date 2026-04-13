import { NextRequest } from 'next/server';
import { paymentWebhook } from '@/modules/payments/payments.controller';

export async function POST(request: NextRequest) {
  return paymentWebhook(request);
}
