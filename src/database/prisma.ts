import { PrismaClient } from "@prisma/client";
import { env } from "../config/env";

const prisma = new PrismaClient({
  transactionOptions: {
    maxWait: env.TRANSACTIONS_MAXWAIT,
    timeout: env.TRANSACTIONS_TIMEOUT,
  },
});

export default prisma;