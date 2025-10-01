import Redis from "ioredis";
import { env } from "../config/env";

const redis = new Redis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
});

redis.on("connect", () => console.log(`🗃️  Redis conectado`));
redis.on("error", (err: Error) => console.error("Erro Redis", err));

export default redis;
