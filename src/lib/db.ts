import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

// Get the database URL from environment variables
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

// Create the adapter for PostgreSQL
const adapter = new PrismaPg({ connectionString: DATABASE_URL });

// Create Prisma Client with adapter
const prisma = new PrismaClient({ adapter });

export { prisma };
