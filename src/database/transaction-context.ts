import { AsyncLocalStorage } from 'async_hooks';
import prisma from './prisma';
import type { Prisma } from "@prisma/client";

const transactionContext = new AsyncLocalStorage();

export class TransactionContext {
  static run<T>(callback: (tx: any) => Promise<T>): Promise<T> {
    return prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      return transactionContext.run(tx, () => callback(tx));
    });
  }

  static getTransaction(): any {
    const tx = transactionContext.getStore();
    return tx || prisma;
  }
}