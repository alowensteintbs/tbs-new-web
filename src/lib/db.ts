import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";
import { requireEnv } from "@/lib/env";

function createPrismaClient() {
  const url = new URL(requireEnv("DATABASE_URL"));
  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port) || 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, "")),
    // En serverless, un pool grande por instancia multiplica rápidamente las
    // conexiones. Un timeout de conexión mayor evita reintentos agresivos
    // mientras MySQL valida el host remoto durante el handshake inicial.
    // Aiven Free permits 76 connections in total. Vercel can run multiple
    // isolated instances, so keep the pool small while allowing local pages
    // that issue parallel queries to acquire more than one connection.
    connectionLimit: 5,
    minimumIdle: 0,
    idleTimeout: 30,
    connectTimeout: 5_000,
    acquireTimeout: 8_000,
    // MySQL 8 (caching_sha2_password) exige SSL o la clave RSA del servidor
    // para la autenticación completa, que ocurre tras cada reinicio del
    // servidor. Sin esto el pool no consigue conexión.
    allowPublicKeyRetrieval: true,
  });
  return new PrismaClient({ adapter });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function getPrismaClient(): PrismaClient {
  if (globalForPrisma.prisma) return globalForPrisma.prisma;

  const client = createPrismaClient();
  // Reutiliza un cliente y su pool por proceso también en producción.
  // El Proxy se consulta en cada operación: sin guardar el cliente, cada
  // acceso crea otro pool y multiplica las conexiones a la base de datos.
  globalForPrisma.prisma = client;
  return client;
}

/**
 * Delay adapter creation until the first real database operation. Importing a
 * route that references `db` therefore does not require DATABASE_URL at build
 * time, while database-backed routes still fail clearly when invoked without it.
 */
export const db = new Proxy({} as PrismaClient, {
  get(_target, property) {
    const client = getPrismaClient();
    const value = Reflect.get(client, property, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
