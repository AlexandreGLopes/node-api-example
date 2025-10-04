import type { RouteConfig } from '@asteasolutions/zod-to-openapi';
import { TaxPrefetchSchema } from '../tax.schema';
import { InternalErrorSchema, InvalidRequestErrorSchema, createNotFoundErrorSchema } from '../error.schema';

export const TaxPrefetchRouteDoc: RouteConfig = {
  method: 'post',
  path: '/v1/taxes/prefetch',
  summary: 'Aquecimento de cache durante listagens',
  description: 'Aquecimento de cache durante listagens',
  tags: ['Taxes'],
  request: {
    body: {
      content: {
        'application/json': {
          schema: TaxPrefetchSchema,
        },
      },
      required: true,
    },
  },
  responses: {
    204: {
      description: 'Dados acrescentados ao cache com sucesso',
    },
    400: {
      description: 'Dados inválidos fornecidos',
      content: {
        'application/json': {
          schema: InvalidRequestErrorSchema,
        },
      },
    },
    404: {
      description: 'Dados inválidos fornecidos',
      content: {
        'application/json': {
          schema: createNotFoundErrorSchema('Listagem de Impostos'),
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