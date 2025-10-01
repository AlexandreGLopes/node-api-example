import { Request, Response, NextFunction } from "express";
import { TaxService } from "../services/tax.service";
import { TaxParamsSchema, TaxCreateSchema, TaxUpdateSchema, TaxQuerySchema } from "../schemas/tax.schema";
import { Errors } from '../utils/errors';

export class TaxController {
    private service: TaxService;

    constructor() {
        this.service = new TaxService();
    }

    getById = async (req: Request, res: Response, next: NextFunction) => {
        const { id } = TaxParamsSchema.parse({ id: req.params.id });

        const tax = await this.service.getTaxById(id);

        if (!tax) {
            throw Errors.notFound('Imposto');
        }

        return res.json(tax);
    };

    getAll = async (req: Request, res: Response, next: NextFunction) => {
        const filters = TaxQuerySchema.parse(req.query);
        
        const result = await this.service.getAllTaxes(filters);
        
        res.json(result);
    };

    listAll = async (req: Request, res: Response, next: NextFunction) => {
        const taxes = await this.service.listAllTaxes();
        res.json(taxes);
    };

    create = async (req: Request, res: Response, next: NextFunction) => {
        const taxData = TaxCreateSchema.parse(req.body);

        const createdTax = await this.service.createTax(taxData);

        return res.status(201).json(createdTax);
    }

    update = async (req: Request, res: Response, next: NextFunction) => {
        const taxData = TaxUpdateSchema.parse(req.body);

        const updatedTax = await this.service.updateTax(taxData);

        res.json(updatedTax);
    }

    delete = async (req: Request, res: Response, next: NextFunction) => {
        const { id } = TaxParamsSchema.parse({ id: req.params.id });
        
        await this.service.deleteTax(id);
        
        res.status(204).send();
    };

    deactivate = async (req: Request, res: Response, next: NextFunction) => {
        const { id } = TaxParamsSchema.parse({ id: req.params.id });
        const updatedTax = await this.service.deactivateTax(id);
        res.json(updatedTax);
    };

    activate = async (req: Request, res: Response, next: NextFunction) => {
        const { id } = TaxParamsSchema.parse({ id: req.params.id });
        const updatedTax = await this.service.activateTax(id);
        res.json(updatedTax);
    };
}