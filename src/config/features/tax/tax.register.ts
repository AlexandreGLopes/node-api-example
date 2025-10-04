import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { TaxPrefetchSchema } from '../../../schemas/tax.schema';
import { TaxPrefetchRouteDoc } from '../../../schemas/docs/tax.prefetch.docs';

export function registerTaxSchemas(registry: OpenAPIRegistry): void {
  registry.register('TaxPrefetch', TaxPrefetchSchema);
}

export function registerTaxRoutes(registry: OpenAPIRegistry): void {
  registry.registerPath(TaxPrefetchRouteDoc)
}