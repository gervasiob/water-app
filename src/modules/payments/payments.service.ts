import { PaymentStatus } from '@prisma/client';
import { PaymentsRepository } from './payments.repository';

export class PaymentsService {
  constructor(private readonly paymentsRepository: PaymentsRepository = new PaymentsRepository()) {}

  async createPaymentPreference(userId: string, amount: number) {
    const externalId = `pref_${crypto.randomUUID()}`;

    const payment = await this.paymentsRepository.createPayment({
      userId,
      amount,
      status: PaymentStatus.PENDING,
      externalId
    });

    return {
      preferenceId: externalId,
      paymentId: payment.id,
      checkoutUrl: `https://sandbox.mercadopago.com/checkout/v1/redirect?pref_id=${externalId}`
    };
  }

  async processWebhook(payload: { externalId: string; status: 'APPROVED' | 'REJECTED' | 'CANCELLED' }) {
    const statusMap: Record<string, PaymentStatus> = {
      APPROVED: PaymentStatus.APPROVED,
      REJECTED: PaymentStatus.REJECTED,
      CANCELLED: PaymentStatus.CANCELLED
    };

    return this.paymentsRepository.updateByExternalId(payload.externalId, statusMap[payload.status]);
  }
}
