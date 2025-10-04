import { Request, Response, NextFunction } from "express";
import { TaxService } from "../services/tax.service";
import { TaxPrefetch, TaxPrefetchSchema } from "../schemas/tax.schema";
import { Errors } from '../utils/errors';

export class TaxController {
    private service: TaxService;

    constructor() {
        this.service = new TaxService();
    }

    prefetch = async (req: Request, res: Response, next: NextFunction) => {
        const request = TaxPrefetchSchema.parse(req.body);

        const result = await this.service.prefetch(request);

        res.status(201).send()
    }

    // POST /v1/taxes/preview

    // POST /v1/taxes/resolve
}