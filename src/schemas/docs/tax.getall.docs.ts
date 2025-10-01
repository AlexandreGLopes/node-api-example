import type { RouteConfig } from '@asteasolutions/zod-to-openapi';
import { TaxQuerySchema, TaxListResponseSchema } from '../tax.schema';
import { InternalErrorSchema, InvalidRequestErrorSchema } from '../error.schema';

export const TaxListFilteredRouteDoc: RouteConfig = {
  method: 'get',
  path: '/tax/filtered',
  summary: 'Listar todas as taxas',
  description: 'Retorna uma lista paginada de taxas com opções de filtro',
  tags: ['Tax'],
  request: {
    query: TaxQuerySchema,
  },
  responses: {
    200: {
      description: 'Lista de taxas retornada com sucesso',
      content: {
        'application/json': {
          schema: TaxListResponseSchema,
        },
      },
    },
    400: {
      description: 'Parâmetros de query inválidos',
      content: {
        'application/json': {
          schema: InvalidRequestErrorSchema,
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