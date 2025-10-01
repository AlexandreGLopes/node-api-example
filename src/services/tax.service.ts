import { TaxRepository } from "../repositories/tax.repository";
import redis from "../cache/redis";
import { Tax, TaxCreate, TaxUpdate, TaxQuery, TaxListResponse } from "../schemas/tax.schema";
import { TransactionContext } from '../database/transaction-context';
import { Errors } from '../utils/errors';

export class TaxService {
    private repo: TaxRepository;

    constructor() {
        this.repo = new TaxRepository();
    }

    async getTaxById(id: number): Promise<Tax | null> {
        const cached = await redis.get(`tax:${id}`);
        if (cached) {
            return JSON.parse(cached) as Tax;
        }

        const taxFromDb = await this.repo.findById(id);
        if (!taxFromDb) return null;

        const tax: Tax = {
            id: taxFromDb.id,
            name: taxFromDb.name,
            value: taxFromDb.value,
            isActive: taxFromDb.isActive
        };

        await redis.set(`tax:${id}`, JSON.stringify(tax), "EX", 60);
        return tax;
    }

    async createTax(taxData: TaxCreate): Promise<Tax> {
        const createdTax = await this.repo.create(taxData);
        
        return {
            id: createdTax.id,
            name: createdTax.name,
            value: createdTax.value,
            isActive: createdTax.isActive
        };
    }

    async updateTax(taxData: TaxUpdate): Promise<Tax | null> {
        return TransactionContext.run(async (tx) => {
            const taxFromDb = await this.repo.findById(taxData.id);
            
            if (!taxFromDb) {
                throw Errors.notFound('Imposto');
            }

            const updatedTax = await this.repo.update(taxData.id, taxData);
            
            await redis.del(`tax:${taxData.id}`);
            
            return updatedTax;
        });
    }

    async getAllTaxes(filters: TaxQuery): Promise<TaxListResponse> {
        const { data, pagination } = await this.repo.findAll(filters);

        return {
            data,
            pagination: {
                page: pagination.page,
                limit: pagination.limit,
                total: pagination.total,
                totalPages: pagination.totalPages,
                hasNext: pagination.hasNext,
                hasPrev: pagination.hasPrev
            },
        };
    }

    async listAllTaxes(): Promise<Tax[]> {
        return this.repo.listAll();
    }

    async deleteTax(id: number): Promise<void> {
        const tax = await this.repo.findById(id);
        
        if (!tax) {
            throw Errors.notFound('Imposto');
        }

        await this.repo.delete(id);

        await this.invalidateTaxCaches(id);
    }

    async deactivateTax(id: number): Promise<Tax> {
        const tax = await this.repo.findById(id);
        
        if (!tax) {
            throw Errors.notFound('Imposto');
        }

        const updatedTax = await this.repo.deactivate(id);

        await this.invalidateTaxCaches(id);
        
        return updatedTax;
    }

    async activateTax(id: number): Promise<Tax> {
        const tax = await this.repo.findById(id);
        
        if (!tax) {
            throw Errors.notFound('Imposto');
        }

        const updatedTax = await this.repo.activate(id);

        await this.invalidateTaxCaches(id);
        
        return updatedTax;
    }

    private async invalidateTaxCaches(id: number) {
        // Invalida cache individual
        await redis.del(`tax:${id}`);
        
        // Invalida caches de listagem
        const listKeys = await redis.keys('taxes:list:*');
        const paginatedKeys = await redis.keys('taxes:paginated:*');
        
        const allKeys = [...listKeys, ...paginatedKeys];
        if (allKeys.length > 0) {
            await redis.del(...allKeys);
        }
    }
}