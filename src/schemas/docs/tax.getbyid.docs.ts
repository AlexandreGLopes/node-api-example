import type { RouteConfig } from '@asteasolutions/zod-to-openapi';
import { TaxSchema, TaxParamsSchema } from '../tax.schema';
import { InternalErrorSchema, createNotFoundErrorSchema, InvalidRequestErrorSchema } from '../error.schema';

export const TaxGetByIdRouteDoc: RouteConfig = {
  method: 'get',
  path: '/tax/{id}',
  summary: 'Obter um imposto pelo ID',
  description: 'Retorna os detalhes de um imposto específico baseada no ID fornecido',
  tags: ['Tax'],
  request: {
    params: TaxParamsSchema,
  },
  responses: {
    200: {
      description: 'Imposto encontrado com sucesso',
      content: {
        'application/json': {
          schema: TaxSchema,
        },
      },
    },
    400: {
      description: 'ID inválido fornecido',
      content: {
        'application/json': {
          schema: InvalidRequestErrorSchema,
        },
      },
    },
    404: {
      description: 'Imposto não encontrado',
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