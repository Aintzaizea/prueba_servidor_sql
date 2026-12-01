/**
 * Configuración y exportación del pool de conexiones a PostgreSQL.
 *
 * En producción (Render) la cadena de conexión se lee de `DATABASE_URL`.
 * En desarrollo local, si esa variable no existe, se usan `PG_USER` y
 * `PG_PASSWORD` contra la base `api-node-pg` en `127.0.0.1:5432`.
 *
 * @module config/pgConnect
 * @requires pg
 * @requires dotenv/config
 */

import "dotenv/config";
import { Pool } from "pg";

/**
 * Cadena de conexión inyectada por Render.
 * @constant {string|undefined} connectionString
 */
const connectionString = process.env.DATABASE_URL;

/**
 * `true` cuando la conexión apunta a PostgreSQL local (sin SSL).
 * @constant {boolean} esLocal
 */
const esLocal =
    connectionString?.includes("localhost") ||
    connectionString?.includes("127.0.0.1");

/**
 * Pool reutilizable de conexiones a PostgreSQL.
 *
 * Render exige SSL para conexiones externas y admite TLS en las internas con
 * certificado autofirmado, por eso se usa `rejectUnauthorized: false`.
 *
 * @constant {Object} pool
 */
export const pool = new Pool(
    connectionString
        ? {
            connectionString,
            ssl: esLocal ? false : { rejectUnauthorized: false }
        }
        : {
            user: process.env.PG_USER,
            host: "127.0.0.1",
            database: "api-node-pg",
            password: process.env.PG_PASSWORD,
            port: 5432
        }
);
