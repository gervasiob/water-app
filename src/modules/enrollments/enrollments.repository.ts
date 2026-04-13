import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';

export class EnrollmentsRepository {
  async create(data: Prisma.EnrollmentUncheckedCreateInput) {
    return prisma.enrollment.create({ data });
  }

  async getRequiredListDocuments(listId: string) {
    return prisma.listRequirement.findMany({
      where: { listId, required: true },
      select: { documentTypeId: true }
    });
  }
}
