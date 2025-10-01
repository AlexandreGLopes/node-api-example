import type { TaxCreate, Tax, TaxUpdate, TaxQuery } from "../schemas/tax.schema"
import { TransactionContext } from '../database/transaction-context';
import { PaginatedResult } from './interfaces/pagination.interface';

export class TaxRepository {
    async findById(id: number) {
        const client = TransactionContext.getTransaction();
        return client.tax.findUnique({
            where: { id },
        });
    }

    async findAll(filters: TaxQuery): Promise<PaginatedResult<Tax>> {
        const client = TransactionContext.getTransaction();
        const { page = 1, limit = 10, search, minValue, maxValue } = filters;
        
        const skip = (page - 1) * limit;
        
        const where: any = {};
        
        if (search) {
        where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
            ];
        }
        
        if (minValue !== undefined || maxValue !== undefined) {
            where.value = {};
            if (minValue !== undefined) where.value.gte = minValue;
            if (maxValue !== undefined) where.value.lte = maxValue;
        }

        const [data, total] = await Promise.all([
            client.tax.findMany({
                where,
                skip,
                take: limit,
                orderBy: { id: 'asc' },
            }),
            client.tax.count({ where }),
        ]);

        const totalPages = Math.ceil(total / limit);
        const hasNext = page < totalPages;
        const hasPrev = page > 1;

        return {
            data,
            pagination: {
                page,
                limit, 
                total,
                totalPages,
                hasNext,
                hasPrev,
            },
        };
    }

    async listAll(): Promise<Tax[]> {
        const client = TransactionContext.getTransaction();
        return client.tax.findMany({
            orderBy: { id: 'asc' },
        });
    }

    async create(taxData: TaxCreate): Promise<Tax> {
        const client = TransactionContext.getTransaction();
        return client.tax.create({
            data: {
                name: taxData.name,
                value: taxData.value,
            },
        });
    }

    async update(id: number, taxData: TaxUpdate): Promise<Tax> {
        const client = TransactionContext.getTransaction();
        return client.tax.update({
            where: { id },
            data: {
                name: taxData.name,
                value: taxData.value,
                isActive: taxData.isActive,
            },
        });
    }

    async delete(id: number): Promise<Tax> {
        const client = TransactionContext.getTransaction();
        return client.tax.delete({
            where: { id },
        });
    }

    async activate(id: number, tx?: any): Promise<Tax> {
        const client = TransactionContext.getTransaction();
        return client.tax.update({
            where: { id },
            data: { 
                isActive: true 
            },
        });
    }

    async deactivate(id: number, tx?: any): Promise<Tax> {
        const client = TransactionContext.getTransaction();
        return client.tax.update({
            where: { id },
            data: { 
                isActive: false 
            },
        });
    }
}