import { z } from 'zod';
import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi';

extendZodWithOpenApi(z);

export const InternalErrorSchema = z.object({
  error: z.string().openapi({
    description: 'Mensagem de erro',
    example: 'Erro interno do servidor'
  }),
}).openapi('Error');

export const InvalidRequestErrorSchema = z.object({
  error: z.string().openapi({
    description: 'Mensagem de erro',
    example: 'Dados da requisição inválidos'
  }),
}).openapi('Error');

export function createNotFoundErrorSchema(resource: string) {
  return z.object({
    error: z.string().openapi({
      description: 'Mensagem de erro',
      example: `${resource} não encontrado(a)`
    }),
  }).openapi('NotFoundError');
}