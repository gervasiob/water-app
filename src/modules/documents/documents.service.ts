import { DocumentStatus } from '@prisma/client';
import { UpsertUserDocumentDto } from './documents.dto';
import { DocumentsRepository } from './documents.repository';

export class DocumentsService {
  constructor(private readonly documentsRepository: DocumentsRepository = new DocumentsRepository()) {}

  private resolveStatus(expirationDate: Date | null): DocumentStatus {
    if (!expirationDate) {
      return DocumentStatus.VALID;
    }

    return expirationDate < new Date() ? DocumentStatus.EXPIRED : DocumentStatus.VALID;
  }

  async createDocumentType(name: string, requiresExpiration: boolean, required: boolean) {
    return this.documentsRepository.createType({ name, requiresExpiration, required });
  }

  async upsertUserDocument(dto: UpsertUserDocumentDto) {
    const status = this.resolveStatus(dto.expirationDate);

    return this.documentsRepository.upsertUserDocument({
      ...dto,
      status
    });
  }
}
