import { DocumentStatus, Prisma, UserDocument } from '@prisma/client';
import { prisma } from '@/lib/prisma';

export class DocumentsRepository {
  async createType(data: Prisma.DocumentTypeCreateInput) {
    return prisma.documentType.create({ data });
  }

  async upsertUserDocument(data: Prisma.UserDocumentUncheckedCreateInput): Promise<UserDocument> {
    return prisma.userDocument.upsert({
      where: { userId_documentTypeId: { userId: data.userId, documentTypeId: data.documentTypeId } },
      update: {
        fileUrl: data.fileUrl,
        expirationDate: data.expirationDate,
        status: data.status
      },
      create: data
    });
  }

  async getUserDocumentStatuses(userId: string, documentTypeIds: string[]): Promise<Map<string, DocumentStatus>> {
    const docs = await prisma.userDocument.findMany({
      where: { userId, documentTypeId: { in: documentTypeIds } },
      select: { documentTypeId: true, status: true }
    });

    return new Map(docs.map((doc) => [doc.documentTypeId, doc.status]));
  }
}
