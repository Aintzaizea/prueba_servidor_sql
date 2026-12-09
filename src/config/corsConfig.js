/**
 * Configuración de CORS basada en una lista blanca de orígenes.
 *
 * Los orígenes se leen de `CORS_ORIGIN` (separados por comas). Si la variable
 * no está definida o está vacía, se usan los orígenes locales de desarrollo.
 *
 * @module config/corsConfig
 * @requires cors
 */

import cors from "cors";

/**
 * Orígenes de desarrollo habituales (React, Vite y Angular).
 * @constant {string[]} origenesPorDefecto
 */
const origenesPorDefecto = [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://localhost:4200",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:4200",
];

/**
 * Lista de orígenes autorizados, leída de `CORS_ORIGIN` o de los valores por
 * defecto. Ejemplo en `.env`:
 * `CORS_ORIGIN=https://mi-frontend.com,http://localhost:5173`.
 *
 * @constant {string[]} origenesPermitidos
 */
const origenesPermitidos = (process.env.CORS_ORIGIN || origenesPorDefecto.join(","))
    .split(",")
    .map((origen) => origen.trim())
    .filter(Boolean);

/**
 * Opciones pasadas a la librería `cors`.
 *
 * @constant {Object} corsOptions
 * @property {Function} origin - Valida el origen de la petición.
 * @property {string[]} methods - Métodos HTTP permitidos.
 * @property {string[]} allowedHeaders - Cabeceras permitidas.
 * @property {boolean} credentials - Permite enviar cookies de sesión.
 * @property {number} maxAge - Caché del preflight en segundos (24 horas).
 */
export const corsOptions = {
    origin: (origin, callback) => {
        // Sin cabecera Origin: curl, Postman o peticiones servidor a servidor
        if (!origin || origenesPermitidos.includes(origin)) {
            return callback(null, true);
        }
        const error = new Error(`Origen no permitido por CORS: ${origin}`);
        error.status = 403;
        return callback(error);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-api-key"],
    // Necesario para que el navegador envíe y reciba las cookies de sesión
    credentials: true,
    // Cachea la respuesta del preflight durante 24 horas
    maxAge: 86400,
};

/**
 * Middleware CORS ya configurado, listo para usarse con `app.use()`.
 * @constant {Function} corsMiddleware
 */
export default cors(corsOptions);
