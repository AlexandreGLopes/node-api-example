import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { registerTaxSchemas, registerTaxRoutes } from './features/tax/tax.register';

export function buildSwaggerRegistry(): OpenAPIRegistry {
  const registry = new OpenAPIRegistry();

  registerTaxSchemas(registry);
  registerTaxRoutes(registry);

  return registry;
}