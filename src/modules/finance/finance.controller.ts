import { NextRequest } from 'next/server';
import { Role } from '@prisma/client';
import { assertRole, getAuthContext } from '@/lib/auth';
import { fail, ok } from '@/lib/http';
import { generateStatementsSchema } from './finance.dto';
import { FinanceService } from './finance.service';

const financeService = new FinanceService();

export async function generateStatements(request: NextRequest) {
  try {
    const { role } = getAuthContext(request);
    assertRole(role, [Role.ADMIN, Role.TREASURER]);

    const body = generateStatementsSchema.parse(await request.json());
    const result = await financeService.generateMonthlyStatements(body.period);
    return ok({ generated: result.length });
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Unexpected error', 400);
  }
}
