import type { RouteConfig } from '@asteasolutions/zod-to-openapi';
import { TaxSchema, TaxCreateSchema } from '../tax.schema';
import { InternalErrorSchema, InvalidRequestErrorSchema } from '../error.schema';

export const TaxCreateRouteDoc: RouteConfig = {
  method: 'post',
  path: '/tax',
  summary: 'Criar um novo imposto',
  description: 'Cria um novo imposto com o valor fornecido',
  tags: ['Tax'],
  request: {
    body: {
      content: {
        'application/json': {
          schema: TaxCreateSchema,
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      description: 'Imposto criado com sucesso',
      content: {
        'application/json': {
          schema: TaxSchema,
        },
      },
    },
    400: {
      description: 'Dados inválidos fornecidos',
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