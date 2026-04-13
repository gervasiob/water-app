import { Decimal, Prisma } from '@prisma/client/runtime/library';
import { prisma } from '@/lib/prisma';

export class FinanceRepository {
  async getActiveFeeConfig() {
    return prisma.feeConfig.findFirst({ where: { active: true }, orderBy: { createdAt: 'desc' } });
  }

  async getUsersWithFees() {
    return prisma.user.findMany({
      select: {
        id: true,
        userFee: {
          select: {
            discountPercentage: true
          }
        }
      }
    });
  }

  async upsertStatement(data: {
    userId: string;
    period: Date;
    amount: Decimal;
    status: Prisma.AccountStatementCreateInput['status'];
  }) {
    return prisma.accountStatement.upsert({
      where: { userId_period: { userId: data.userId, period: data.period } },
      create: data,
      update: { amount: data.amount, status: data.status }
    });
  }
}
