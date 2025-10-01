import { z } from 'zod';
import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi';

extendZodWithOpenApi(z);

export const TaxSchema = z.object({
    id: z.number().int().positive().openapi({
        description: 'ID único do imposto',
        example: 1,
    }),
    name: z.string().openapi({
        description: 'Nome do imposto',
        example: 'ICMS',
    }),
    value: z.number().positive().openapi({
        description: 'Valor do imposto em porcentagem',
        example: 10.5,
    }),
    isActive: z.boolean().default(true).openapi({
        description: 'Indica se a taxa está ativa',
        example: true,
    }),
}).openapi('Tax');

export type Tax = z.infer<typeof TaxSchema>;

export const TaxCreateSchema = z.object({
    name: z.string()
    .min(1, { message: "O nome precisa ter no mínimo 1 caractere" })
    .max(100, { message: "O nome precisa ter no máximo 100 caracteres" })
    .openapi({
        description: 'O nome do imposto',
        example: 'ICMS',
    }),
    value: z.number().positive()
    .min(0.01, { message: "O valor mínimo é 0.01%" })
    .openapi({
        description: 'Valor do imposto em porcentagem',
        example: 15.5,
        minimum: 0.01,
    }),
    isActive: z.boolean().optional().default(true).openapi({
        description: 'Indica se a taxa está ativa (opcional, default: true)',
        example: true,
    }),
}).openapi({
  title: 'TaxCreate',
  description: 'Dados necessários para criar um imposto'
});

export type TaxCreate = z.infer<typeof TaxCreateSchema>;

export const TaxUpdateSchema = z.object({
    id: z.string()
        .regex(/^\d+$/)
        .transform(Number)
        .refine(val => val > 0 && val <= 2147483647, {
        message: "ID deve ser um número inteiro válido entre 1 e 2147483647"
        })
        .openapi({
        description: 'ID do imposto como número',
        example: '1',
    }),
    name: z.string()
        .min(1, { message: "O nome precisa ter no mínimo 1 caractere" })
        .max(100, { message: "O nome precisa ter no máximo 100 caracteres" })
        .openapi({
            description: 'O nome do imposto',
            example: 'ICMS',
    }),
    value: z.number().positive()
        .min(0.01, { message: "O valor mínimo é 0.01%" })
        .openapi({
            description: 'Valor do imposto em porcentagem',
            example: 15.5,
            minimum: 0.01,
    }),
    isActive: z.boolean().optional().openapi({
        description: 'Indica se a taxa está ativa',
        example: true,
    }),
}).openapi({
    title: 'TaxCreate',
    description: 'Dados necessários para criar um imposto'
});

export type TaxUpdate = z.infer<typeof TaxUpdateSchema>;

export const TaxParamsSchema = z.object({
  id: z.string()
    .regex(/^\d+$/)
    .transform(Number)
    .refine(val => val > 0 && val <= 2147483647, { // ← PostgreSQL INT max
      message: "ID deve ser um número inteiro válido entre 1 e 2147483647"
    })
    .openapi({
    description: 'ID do imposto como número',
    example: '1',
  }),
});

export const TaxQuerySchema = z.object({
  page: z.string().optional().transform(val => val ? parseInt(val) : 1),
  limit: z.string().optional().transform(val => val ? parseInt(val) : 10),
  search: z.string().optional(),
  minValue: z.string().optional().transform(val => val ? parseFloat(val) : undefined),
  maxValue: z.string().optional().transform(val => val ? parseFloat(val) : undefined),
}).openapi('TaxQuery');

export type TaxQuery = z.infer<typeof TaxQuerySchema>;

export const TaxListResponseSchema = z.object({
  data: z.array(TaxSchema),
  pagination: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
  }),
}).openapi('TaxListResponse');

export type TaxListResponse = z.infer<typeof TaxListResponseSchema>;