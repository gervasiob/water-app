import { PaymentStatus, Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';

export class PaymentsRepository {
  async createPayment(data: Prisma.PaymentUncheckedCreateInput) {
    return prisma.payment.create({ data });
  }

  async updateByExternalId(externalId: string, status: PaymentStatus) {
    return prisma.payment.update({
      where: { externalId },
      data: { status }
    });
  }
}
