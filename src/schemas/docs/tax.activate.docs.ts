import type { RouteConfig } from '@asteasolutions/zod-to-openapi';
import { TaxSchema, TaxParamsSchema } from '../tax.schema';
import { createNotFoundErrorSchema } from '../error.schema';

export const TaxActivateRouteDoc: RouteConfig = {
  method: 'patch',
  path: '/tax/{id}/activate',
  summary: 'Ativar um imposto',
  description: 'Ativar um imposto',
  tags: ['Tax'],
  request: {
    params: TaxParamsSchema,
  },
  responses: {
    200: {
      description: 'Taxa desativada com sucesso',
      content: {
        'application/json': {
          schema: TaxSchema,
        },
      },
    },
    404: {
      description: 'Taxa não encontrada',
      content: {
        'application/json': {
          schema: createNotFoundErrorSchema('Imposto'),
        },
      },
    },
  },
};