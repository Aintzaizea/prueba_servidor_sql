/**
 * Crea el esquema de la base de datos en PostgreSQL (Supabase).
 *
 * Uso (desde la máquina local, con la cadena de conexión de Supabase):
 *   node scripts/init-db.js "postgresql://usuario:password@host:5432/postgres"
 *
 * También admite leer la URL de la variable de entorno `DATABASE_URL`:
 *   node scripts/init-db.js
 *
 * El SQL vive en `scripts/schema.sql` y usa `IF NOT EXISTS`, por lo que el
 * script es idempotente: se puede ejecutar varias veces sin romper nada.
 *
 * @module scripts/init-db
 * @requires pg
 * @requires dotenv/config
 */

import "dotenv/config";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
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

/**
 * `true` cuando la conexión apunta a PostgreSQL local (sin SSL).
 * @constant {boolean} esLocal
 */
const esLocal =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1");

const pool = new Pool({
    connectionString,
    ssl: esLocal ? false : { rejectUnauthorized: false }
});

/**
 * Ruta absoluta al archivo con las sentencias SQL.
 * @constant {string} schemaPath
 */
const schemaPath = path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "schema.sql"
);

try {
    const sql = await readFile(schemaPath, "utf8");
    await pool.query(sql);
    console.log("Tablas creadas/verificadas correctamente.");
} catch (error) {
    console.error("Error creando tablas:", error.message);
    process.exitCode = 1;
} finally {
    await pool.end();
}
