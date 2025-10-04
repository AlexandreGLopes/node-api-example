import redis from "../cache/redis";
import { TaxPrefetch } from "../schemas/tax.schema";
import { Errors } from '../utils/errors';
import protheusService from './external/protheus.service';
import { SalesTaxProduct } from '../types';

export class TaxService {

    async prefetch(requestData: TaxPrefetch): Promise<void> {
        const protheusProducts: SalesTaxProduct[] = requestData.items.map((item: any) => 
                protheusService.createProduct(
                item.refId,
                item.itemPrice,
                item.itemPrice,
                1,
                '01', // OperationType padrão
                '01'  // ItemId padrão
                )
            );

        const salesTaxPayload = protheusService.createSalesTaxPayload(
            'N',
            '325',
            requestData.clientData.costumerid,
            protheusProducts,
            requestData.freight.slaCandidates[0].price,
            '01', // customerUnit
            '01', // customerUnitDelivery
            requestData.clientData.costumerid
        );

        const calculationResult = await protheusService.calculateSalesTax(salesTaxPayload);

        if (!calculationResult)
            throw Errors.notFound('Listagem de Impostos');
    }
}