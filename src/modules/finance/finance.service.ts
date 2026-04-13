import { Decimal } from '@prisma/client/runtime/library';
import { StatementStatus } from '@prisma/client';
import { FinanceRepository } from './finance.repository';

export class FinanceService {
  constructor(private readonly financeRepository: FinanceRepository = new FinanceRepository()) {}

  async generateMonthlyStatements(period: Date) {
    const feeConfig = await this.financeRepository.getActiveFeeConfig();
    if (!feeConfig) {
      throw new Error('No active fee config');
    }

    const users = await this.financeRepository.getUsersWithFees();

    const results = await Promise.all(
      users.map(async (user) => {
        const discount = user.userFee?.discountPercentage ?? 0;
        const base = Number(feeConfig.baseMonthlyAmount);
        const finalAmount = new Decimal(base * (1 - discount / 100));

        return this.financeRepository.upsertStatement({
          userId: user.id,
          period,
          amount: finalAmount,
          status: StatementStatus.PENDING
        });
      })
    );

    return results;
  }
}
