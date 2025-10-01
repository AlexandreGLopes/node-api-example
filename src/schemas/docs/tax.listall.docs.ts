import type { RouteConfig } from '@asteasolutions/zod-to-openapi';
import { TaxSchema } from '../tax.schema';
import { z } from 'zod';
import { InternalErrorSchema, InvalidRequestErrorSchema } from '../error.schema';

export const TaxListAllRouteDoc: RouteConfig = {
  method: 'get',
  path: '/tax/all',
  summary: 'Listar todas as taxas',
  description: 'Retorna uma lista sem paginação',
  tags: ['Tax'],
  request: {
  },
  responses: {
    200: {
      description: 'Lista de taxas retornada com sucesso',
      content: {
        'application/json': {
          schema: z.array(TaxSchema),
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