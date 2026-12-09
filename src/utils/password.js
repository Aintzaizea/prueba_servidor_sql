/**
 * Utilidades de hash y verificación de contraseñas con bcryptjs.
 *
 * bcryptjs es una implementación en JavaScript puro de bcrypt: no necesita
 * compilación nativa ni herramientas de build en Windows.
 *
 * @module utils/password
 * @requires bcryptjs
 */

import bcrypt from "bcryptjs";

/**
 * Número de rondas de sal usadas al hashear. Un valor más alto encarece los
 * ataques de fuerza bruta a cambio de más tiempo de CPU.
 * @constant {number} SALT_ROUNDS
 */
export const SALT_ROUNDS = 12;

/**
 * Marca el inicio de un hash bcrypt (`$2a$`, `$2b$` o `$2y$`).
 * @constant {RegExp} PREFIJO_HASH_BCRYPT
 */
export const PREFIJO_HASH_BCRYPT = /^\$2[aby]\$\d{2}\$/;

/**
 * Hashea una contraseña en texto plano.
 * @async
 * @function hashPassword
 * @param {string} password - Contraseña en texto plano.
 * @returns {Promise<string>} Hash bcrypt listo para guardar en la base de datos.
 */
export const hashPassword = (password) => bcrypt.hash(password, SALT_ROUNDS);

/**
 * Compara una contraseña en texto plano con un hash bcrypt.
 * @async
 * @function verifyPassword
 * @param {string} password - Contraseña en texto plano.
 * @param {string} hash - Hash almacenado en la base de datos.
 * @returns {Promise<boolean>} `true` si coinciden.
 */
export const verifyPassword = (password, hash) =>
    bcrypt.compare(password, hash);

/**
 * Comprueba si un valor almacenado ya es un hash bcrypt.
 * @function esHashBcrypt
 * @param {string} valor - Valor leído de la columna `password`.
 * @returns {boolean} `true` si ya está hasheado.
 */
export const esHashBcrypt = (valor) =>
    typeof valor === "string" && PREFIJO_HASH_BCRYPT.test(valor);
