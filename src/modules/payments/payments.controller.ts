import { NextRequest } from 'next/server';
import { Role } from '@prisma/client';
import { assertRole, getAuthContext } from '@/lib/auth';
import { fail, ok } from '@/lib/http';
import { createPaymentPreferenceSchema, paymentWebhookSchema } from './payments.dto';
import { PaymentsService } from './payments.service';

const paymentsService = new PaymentsService();

export async function createPaymentPreference(request: NextRequest) {
  try {
    const { role } = getAuthContext(request);
    assertRole(role, [Role.ADMIN, Role.TREASURER, Role.SECRETARY]);

    const body = createPaymentPreferenceSchema.parse(await request.json());
    const result = await paymentsService.createPaymentPreference(body.userId, body.amount);
    return ok(result, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 400);
  }
}

export async function paymentWebhook(request: NextRequest) {
  try {
    const secret = request.headers.get('x-webhook-secret');
    if (!secret || secret !== process.env.MP_WEBHOOK_SECRET) {
      return fail('Unauthorized webhook', 401);
    }

    const body = paymentWebhookSchema.parse(await request.json());

    const result = await paymentsService.processWebhook({
      externalId: body.externalId,
      status: body.status
    });

    return ok(result);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 400);
  }
}
