import { Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import { OpenApiGeneratorV31 } from '@asteasolutions/zod-to-openapi';
import { buildSwaggerRegistry } from './swagger-registry';

export const swaggerDocs = (app: Express, host: string, port: number) => {
  const registry = buildSwaggerRegistry();

  const generator = new OpenApiGeneratorV31(registry.definitions);

  const spec = generator.generateDocument({
    openapi: '3.0.0',
    info: {
      title: 'Tax API',
      version: '1.0.0',
      description: 'API para gerenciamento de impostos',
    },
    servers: [
      {
        url: '/',
        description: 'Servidor nginx',
      },
      {
        url: `http://${host}:${port}`,
        description: 'Servidor local',
      },
    ],
  });

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
};