import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // Validation/generation need a syntactically valid datasource but do not connect.
  // Actual DB commands and app runtime must receive DATABASE_URL from the environment.
  datasource: {
    url: process.env.DATABASE_URL ?? 'mysql://placeholder:placeholder@127.0.0.1:3306/placeholder',
  },
});
