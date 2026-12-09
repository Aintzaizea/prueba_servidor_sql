/**
 * Configuración de los tokens JWT y de las cookies de sesión.
 *
 * Los secretos se leen de `JWT_ACCESS_SECRET` y `JWT_REFRESH_SECRET`. Si falta
 * alguno, el módulo lanza un error al arrancar para no firmar tokens con un
 * secreto por defecto.
 *
 * @module config/jwtConfig
 * @requires dotenv/config
 */

import "dotenv/config";

/**
 * Secreto usado para firmar los tokens de acceso.
 * @constant {string} accessSecret
 */
const accessSecret = process.env.JWT_ACCESS_SECRET;

/**
 * Secreto usado para firmar los tokens de refresco.
 * @constant {string} refreshSecret
 */
const refreshSecret = process.env.JWT_REFRESH_SECRET;

if (!accessSecret || !refreshSecret) {
    throw new Error(
        "Faltan JWT_ACCESS_SECRET y/o JWT_REFRESH_SECRET. Revisa el archivo .env"
    );
}

/**
 * `true` cuando la aplicación se ejecuta en producción.
 * @constant {boolean} esProduccion
 */
const esProduccion = process.env.NODE_ENV === "production";

/**
 * Convierte una duración estilo `15m`, `7d` o `1h` a segundos.
 * @function duracionASegundos
 * @param {string} duracion - Duración con formato `<número><s|m|h|d>`.
 * @param {number} porDefecto - Segundos devueltos si el formato no es válido.
 * @returns {number} Duración en segundos.
 */
const duracionASegundos = (duracion, porDefecto) => {
    const coincidencia = /^(\d+)([smhd])$/.exec(duracion || "");
    if (!coincidencia) return porDefecto;

    const factores = { s: 1, m: 60, h: 3600, d: 86400 };
    return Number(coincidencia[1]) * factores[coincidencia[2]];
};

/**
 * Duración del token de acceso (`JWT_ACCESS_EXPIRES`, 15 minutos por defecto).
 * @constant {string} accessExpiresIn
 */
const accessExpiresIn = process.env.JWT_ACCESS_EXPIRES || "15m";

/**
 * Duración del token de refresco (`JWT_REFRESH_EXPIRES`, 7 días por defecto).
 * @constant {string} refreshExpiresIn
 */
const refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES || "7d";

/**
 * Parámetros compartidos por los `jwt.sign` y las cookies.
 * @constant {Object} jwtConfig
 * @property {string} accessSecret - Secreto del token de acceso.
 * @property {string} refreshSecret - Secreto del token de refresco.
 * @property {string} accessExpiresIn - Caducidad del token de acceso.
 * @property {string} refreshExpiresIn - Caducidad del token de refresco.
 */
export const jwtConfig = {
    accessSecret,
    refreshSecret,
    accessExpiresIn,
    refreshExpiresIn
};

/**
 * Opciones comunes de las cookies: no accesibles desde JavaScript, `secure`
 * en producción y `sameSite` configurable.
 * @constant {Object} opcionesCookieBase
 */
const sameSite = (
    process.env.COOKIE_SAMESITE || (esProduccion ? "none" : "lax")
).toLowerCase();

const opcionesCookieBase = {
    httpOnly: true,
    secure: esProduccion,
    sameSite
};

/**
 * Cookie del token de acceso. Se envía a toda la API.
 * @constant {Object} accessCookieOptions
 */
export const accessCookieOptions = {
    ...opcionesCookieBase,
    path: "/",
    maxAge: duracionASegundos(accessExpiresIn, 900) * 1000
};

/**
 * Cookie del token de refresco. Solo se envía a `/newtoken`, la única ruta que
 * la necesita.
 * @constant {Object} refreshCookieOptions
 */
export const refreshCookieOptions = {
    ...opcionesCookieBase,
    path: "/newtoken",
    maxAge: duracionASegundos(refreshExpiresIn, 604800) * 1000
};
