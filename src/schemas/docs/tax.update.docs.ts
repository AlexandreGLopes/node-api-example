import type { RouteConfig } from '@asteasolutions/zod-to-openapi';
import { TaxSchema, TaxUpdateSchema } from '../tax.schema';
import { InternalErrorSchema, InvalidRequestErrorSchema } from '../error.schema';

export const TaxUpdateRouteDoc: RouteConfig = {
  method: 'put',
  path: '/tax',
  summary: 'Atualizar imposto',
  description: 'Atualizar imposto com o valor fornecido',
  tags: ['Tax'],
  request: {
    body: {
      content: {
        'application/json': {
          schema: TaxUpdateSchema,
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      description: 'Imposto atualizado com sucesso',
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