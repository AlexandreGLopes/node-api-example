import type { RouteConfig } from '@asteasolutions/zod-to-openapi';
import { TaxSchema, TaxParamsSchema } from '../tax.schema';
import { createNotFoundErrorSchema } from '../error.schema';

export const TaxDeactivateRouteDoc: RouteConfig = {
  method: 'patch',
  path: '/tax/{id}/deactivate',
  summary: 'Desativar um imposto',
  description: 'Desativa um imposto',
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