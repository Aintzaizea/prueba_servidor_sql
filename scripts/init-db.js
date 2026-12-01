/**
 * Crea las tablas necesarias en una base de datos PostgreSQL de Render.
 *
 * Uso (desde la máquina local, con la External Database URL):
 *   node scripts/init-db.js "postgresql://usuario:password@host/db?sslmode=require"
 *
 * También admite leer la URL de la variable de entorno DATABASE_URL.
 * Las sentencias usan IF NOT EXISTS, por lo que el script es idempotente.
 *
 * @module scripts/init-db
 * @requires pg
 * @requires dotenv/config
 */

import "dotenv/config";
import { Pool } from "pg";

/**
 * URL de conexión: primer argumento o variable de entorno.
 * @constant {string|undefined} connectionString
 */
const connectionString = process.argv[2] || process.env.DATABASE_URL;

if (!connectionString) {
    console.error('Falta la URL. Uso: node scripts/init-db.js "postgresql://..."');
    process.exit(1);
}

const esLocal =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1");

const pool = new Pool({
    connectionString,
    ssl: esLocal ? false : { rejectUnauthorized: false }
});

const sql = `
CREATE TABLE IF NOT EXISTS servicios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT NOT NULL
);
`;

try {
    await pool.query(sql);
    console.log("Tablas creadas/verificadas correctamente.");
} catch (error) {
    console.error("Error creando tablas:", error.message);
    process.exitCode = 1;
} finally {
    await pool.end();
}
