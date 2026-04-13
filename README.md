# Sports Association Backend (Next.js + Prisma)

Backend API for users, documents, enrollments, finance and payments modules.

## Main Structure

- `prisma/schema.prisma`: Full relational schema.
- `src/modules/*`: Domain modules with controller/service/repository split.
- `src/app/api/*`: Route handlers using App Router.
- `src/lib/*`: Shared auth, Prisma client and HTTP helpers.

## Authentication

- JWT bearer token (`Authorization: Bearer <token>`)
- Role-based authorization per endpoint.

## Key Business Rules

- Enrollment blocked when required documents are missing/invalid.
- Document status auto-resolved from expiration date.
- Monthly statements generated from active fee config and dynamic user discount.
- Payment status confirmed only through webhook (not frontend trust).
