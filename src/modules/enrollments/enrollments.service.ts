import { DocumentStatus, EnrollmentStatus } from '@prisma/client';
import { DocumentsRepository } from '../documents/documents.repository';
import { EnrollmentsRepository } from './enrollments.repository';

export class EnrollmentsService {
  constructor(
    private readonly enrollmentsRepository: EnrollmentsRepository = new EnrollmentsRepository(),
    private readonly documentsRepository: DocumentsRepository = new DocumentsRepository()
  ) {}

  async createEnrollment(userId: string, listId: string) {
    const requiredDocRows = await this.enrollmentsRepository.getRequiredListDocuments(listId);
    const requiredDocTypeIds = requiredDocRows.map((row) => row.documentTypeId);

    if (requiredDocTypeIds.length > 0) {
      const statusMap = await this.documentsRepository.getUserDocumentStatuses(userId, requiredDocTypeIds);
      const hasInvalid = requiredDocTypeIds.some((id) => {
        const status = statusMap.get(id);
        return !status || status === DocumentStatus.EXPIRED || status === DocumentStatus.PENDING;
      });

      if (hasInvalid) {
        throw new Error('User cannot enroll with missing or invalid required documents');
      }
    }

    return this.enrollmentsRepository.create({
      userId,
      listId,
      status: EnrollmentStatus.PENDING
    });
  }
}
