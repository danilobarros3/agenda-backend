import { z } from 'zod';

export const envSchema = z.object({
  PORT: z.coerce.number().optional().default(3334),
  DATABASE_URL: z.string(),
  JWT_SECRET: z.string(),
});

export type Env = z.infer<typeof envSchema>;

