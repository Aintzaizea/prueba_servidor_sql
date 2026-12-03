import { pool } from "../config/pgConnect.js";
import { usuariosQueries } from "../basesdedatos/consultas.js";

/**
 * Capa de acceso a datos del recurso usuarios.
 * Delega en el pool de PostgreSQL y propaga los errores al controlador.
 *
 * @module models/usuarioModels
 * @requires ../basesdedatos/consultas
 * @requires ../config/pgConnect
 */

/**
 * Usuario devuelto por la API (sin contraseña).
 * @typedef {Object} Usuario
 * @property {number} id - Identificador autogenerado por PostgreSQL.
 * @property {string} name - Nombre del usuario.
 * @property {string} email - Correo electrónico único.
 * @property {string} role - Rol del usuario (`user` por defecto).
 * @property {string} created_at - Fecha de alta en formato ISO.
 */

/**
 * Métodos de persistencia del recurso usuarios.
 * @namespace usuarioModels
 */
export const usuarioModels = {
    /**
     * Crea un usuario.
     * @async
     * @function crearUsuario
     * @memberof usuarioModels
     * @param {string} name - Nombre del usuario.
     * @param {string} email - Correo electrónico.
     * @param {string} password - Contraseña en texto plano (pendiente de hash).
     * @returns {Promise<Usuario>} El registro insertado, sin contraseña.
     * @throws {Error} Si falla la consulta (por ejemplo, email duplicado).
     */
    async crearUsuario(name, email, password) {
        const query = usuariosQueries.createUser;
        const result = await pool.query(query, [name, email, password]);
        return result.rows[0];
    },

    /**
     * Obtiene todos los usuarios.
     * @async
     * @function traerUsuarios
     * @memberof usuarioModels
     * @returns {Promise<Usuario[]>} Filas de la tabla `users`, sin contraseñas.
     * @throws {Error} Si falla la consulta o la conexión.
     */
    async traerUsuarios() {
        const query = usuariosQueries.traerUsuarios;
        const result = await pool.query(query);
        return result.rows;
    }
};
