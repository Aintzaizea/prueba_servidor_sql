/**
 * Punto de entrada del servidor HTTP.
 *
 * Orden de middleware:
 * 1. `express.urlencoded` y `express.json` para parsear los cuerpos.
 * 2. Rutas de documentación (`/docs`, `/swagger-ui.html`, `/openapi.yaml`) y
 *    redirección de la raíz `/` a `/docs`, registradas antes de `helmet` para
 *    no bloquear con la política CSP los recursos CDN que carga Swagger UI.
 * 3. `helmet` para las cabeceras de seguridad de la API.
 * 4. `corsMiddleware` para la política CORS.
 * 5. Routers de servicios y productos montados en la raíz.
 * 6. Manejador de errores: `403` para orígenes rechazados por CORS, `400`
 *    para JSON mal formado, `413` para cuerpos demasiado grandes y `500`
 *    para el resto de errores.
 *
 * @module app
 * @requires express
 * @requires helmet
 * @requires node:path
 * @requires node:url
 * @requires ./config/corsConfig
 * @requires ./routes/routeServicios
 * @requires ./routes/routeProductos
 * @requires dotenv/config.js
 */

import "dotenv/config.js"
import express from "express"
import helmet from "helmet";
import path from "node:path";
import { fileURLToPath } from "node:url";
import corsMiddleware from "./config/corsConfig.js";
import routeServicios from "./routes/routeServicios.js";
import routeProductos from "./routes/routeProductos.js";
// import { pgConnect } from "./config/pgConnect.js"

const app = express();
/**
 * Puerto HTTP de escucha. Toma `PORT` del entorno o usa `3001`.
 * @constant {number} port
 * @default 3001
 */
const port = process.env.PORT || 3001;

/**
 * Ruta absoluta de la carpeta `docs/` que contiene la documentación.
 * @constant {string} docsPath
 */
const docsPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "docs");

// pgConnect()
//     .then ((resp) => {
//         console.log("Base de datos conectada")
//     })
//     .catch((error) => {
//         console.error("No se pudo conectar a la base de datos:", error.message)
//     })

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/**
 * Rutas de documentación. Se registran antes de `helmet` para que la política
 * CSP por defecto no bloquee los recursos CDN de Swagger UI.
 */
app.get("/", (req, resp) => resp.redirect("/docs"));
app.get("/docs", (req, resp) => resp.redirect("/docs/swagger-ui.html"));
app.use("/docs", express.static(docsPath));
app.get("/swagger-ui.html", (req, resp) => resp.sendFile(path.join(docsPath, "swagger-ui.html")));
app.get("/openapi.yaml", (req, resp) => resp.sendFile(path.join(docsPath, "openapi.yaml")));

app.use(helmet());
app.use(corsMiddleware);
app.use ("/", routeServicios)
app.use("/", routeProductos)

/**
 * Manejador de errores de Express.
 *
 * Traduce los errores conocidos a respuestas `4xx` y deja el resto como `500`:
 * - `403`: origen rechazado por CORS.
 * - `400`: cuerpo JSON mal formado (`entity.parse.failed`).
 * - `413`: cuerpo JSON demasiado grande (`entity.too.large`).
 * - Cualquier otro error con `status` entre `400` y `499`.
 *
 * @function errorHandler
 * @param {Error} error - Error recibido (puede incluir `status` y `type`).
 * @param {Object} req - Petición HTTP.
 * @param {Object} resp - Respuesta HTTP.
 * @param {Function} next - Siguiente middleware.
 * @returns {void}
 */
app.use((error, req, resp, next) => {
    if (error.status === 403) {
        return resp.status(403).json({
            ok: false,
            msg: error.message
        });
    }

    if (error.type === "entity.parse.failed") {
        return resp.status(400).json({
            ok: false,
            msg: "El cuerpo de la petición no es un JSON válido"
        });
    }

    if (error.type === "entity.too.large") {
        return resp.status(413).json({
            ok: false,
            msg: "El cuerpo de la petición es demasiado grande"
        });
    }

    if (Number.isInteger(error.status) && error.status >= 400 && error.status < 500) {
        return resp.status(error.status).json({
            ok: false,
            msg: error.message
        });
    }

    console.error(error);
    resp.status(500).json({
        ok: false,
        msg: "Error de servidor"
    });
});

app.listen(port, () =>  {
    console.log(`Recibiendo llamada de ${port}`)
});