/**
 * Configuración y exportación del pool de conexiones a PostgreSQL.
 * @module config/pgConnect
 * @requires pg
 * @requires dotenv/config
 */

import "dotenv/config";
import { Pool } from "pg";

/**
 * Pool reutilizable de conexiones a PostgreSQL.
 *
 * Valores fijos en el código: host `127.0.0.1`, base de datos `api-node-pg` y
 * puerto `5432`. El usuario y la contraseña se leen de `PG_USER` y
 * `PG_PASSWORD`.
 *
 * @constant {Object} pool
 */
export const pool = new Pool({
    user: process.env.PG_USER,
    host: "127.0.0.1",
    database: "api-node-pg",
    password: process.env.PG_PASSWORD,
    port: 5432 
});

/**
 * Comprueba la conectividad con la base de datos solicitando un cliente al
 * pool y liberándolo inmediatamente.
 *
 * La implementación está comentada; la función no se exporta actualmente.
 *
 * @async
 * @function pgConnect
 * @returns {Promise<void>} Se resuelve si el pool entrega un cliente.
 * @throws {Error} Si no se puede establecer la conexión.
 */
// export const pgConnect = async () => {
//     const client = await pool.connect();
//     client.release();
// };

