import type { RouteConfig } from '@asteasolutions/zod-to-openapi';
import { TaxParamsSchema } from '../tax.schema';
import { InternalErrorSchema, createNotFoundErrorSchema } from '../error.schema';

export const TaxDeleteRouteDoc: RouteConfig = {
  method: 'delete',
  path: '/tax/{id}',
  summary: 'Deletar uma taxa',
  description: 'Remove uma taxa específica do sistema',
  tags: ['Tax'],
  request: {
    params: TaxParamsSchema,
  },
  responses: {
    204: {
      description: 'Taxa deletada com sucesso (sem conteúdo)',
    },
    404: {
      description: 'Taxa não encontrada',
      content: {
        'application/json': {
          schema: createNotFoundErrorSchema('Imposto'),
        },
      },
    },
    500: {
      description: 'Erro interno do servidor',
      content: {
        'application/json': {
          schema: InternalErrorSchema,
        },
      },
    },
  },
};