import { z } from 'zod';

const envSchema = z.object({
    /* Database */
    DATABASE_URL: z.string().url(),
    
    /* Server */
    SERVER_HOST: z.string().default('localhost'),
    PORT: z.coerce.number().default(3333),
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  
    /* Redis */
//   REDIS_URL: z.string().url().default('redis://localhost:6379'),
//   REDIS_PASSWORD: z.string().optional(),
    REDIS_HOST: z.string().default('127.0.0.1'),
    REDIS_PORT: z.coerce.number().default(6379),

    /* Prisma */
    TRANSACTIONS_MAXWAIT: z.coerce.number().default(60000),
    TRANSACTIONS_TIMEOUT: z.coerce.number().default(60000),
  
  /* JWT */
//   JWT_SECRET: z.string().min(1),
//   JWT_EXPIRES_IN: z.string().default('7d'),
  
  /* API */
//   API_RATE_LIMIT: z.coerce.number().default(100),
//   LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
//   CORS_ORIGIN: z.string().default('http://localhost:3000'),
});

export const env = envSchema.parse(process.env);

export type Env = z.infer<typeof envSchema>;