import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { TaxSchema } from '../../../schemas/tax.schema';
import { TaxCreateRouteDoc } from '../../../schemas/docs/tax.create.docs';
import { TaxGetByIdRouteDoc } from '../../../schemas/docs/tax.getbyid.docs';
import { TaxUpdateRouteDoc } from '../../../schemas/docs/tax.update.docs';
import { TaxListAllRouteDoc } from '../../../schemas/docs/tax.listall.docs';
import { TaxListFilteredRouteDoc } from '../../../schemas/docs/tax.getall.docs';
import { TaxDeleteRouteDoc } from '../../../schemas/docs/tax.delete.docs';
import { TaxDeactivateRouteDoc } from '../../../schemas/docs/tax.deactivate.docs';
import { TaxActivateRouteDoc } from '../../../schemas/docs/tax.activate.docs';

export function registerTaxSchemas(registry: OpenAPIRegistry): void {
  registry.register('Tax', TaxSchema);
}

export function registerTaxRoutes(registry: OpenAPIRegistry): void {
  registry.registerPath(TaxGetByIdRouteDoc);
  registry.registerPath(TaxCreateRouteDoc);
  registry.registerPath(TaxUpdateRouteDoc);
  registry.registerPath(TaxListAllRouteDoc);
  registry.registerPath(TaxListFilteredRouteDoc);
  registry.registerPath(TaxDeleteRouteDoc);
  registry.registerPath(TaxDeactivateRouteDoc);
  registry.registerPath(TaxActivateRouteDoc);
}