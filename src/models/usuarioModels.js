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
 * @property {string} role - Rol del usuario (`admin` por defecto).
 * @property {string} created_at - Fecha de alta en formato ISO.
 */

/**
 * Usuario con su hash de contraseña, usado solo internamente en el login.
 * @typedef {Object} UsuarioConPassword
 * @property {number} id - Identificador del usuario.
 * @property {string} name - Nombre del usuario.
 * @property {string} email - Correo electrónico único.
 * @property {string} password - Hash bcrypt de la contraseña.
 * @property {string} role - Rol del usuario.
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
     * @param {string} password - Contraseña ya hasheada con bcrypt.
     * @returns {Promise<Usuario>} El registro insertado, sin contraseña.
     * @throws {Error} Si falla la consulta (por ejemplo, email duplicado).
     */
    async crearUsuario(name, email, password) {
        const query = usuariosQueries.createUser;
        const result = await pool.query(query, [name, email, password]);
        return result.rows[0];
    },

    /**
     * Busca un usuario por email incluyendo el hash de la contraseña.
     *
     * Solo se usa en el login; el resto de consultas devuelven campos públicos.
     *
     * @async
     * @function traerUsuarioPorEmail
     * @memberof usuarioModels
     * @param {string} email - Correo electrónico.
     * @returns {Promise<UsuarioConPassword|undefined>} El usuario con su hash o
     * `undefined` si no existe.
     * @throws {Error} Si falla la consulta o la conexión.
     */
    async traerUsuarioPorEmail(email) {
        const query = usuariosQueries.getUserByEmail;
        const result = await pool.query(query, [email]);
        return result.rows[0];
    },

    /**
     * Busca un usuario por su identificador.
     * @async
     * @function traerUsuarioPorId
     * @memberof usuarioModels
     * @param {number|string} id - Identificador del usuario.
     * @returns {Promise<Usuario|undefined>} El usuario o `undefined` si no existe.
     * @throws {Error} Si falla la consulta o la conexión.
     */
    async traerUsuarioPorId(id) {
        const query = usuariosQueries.getUserById;
        const result = await pool.query(query, [id]);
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
    },

    /**
     * Obtiene los identificadores y contraseñas de todos los usuarios.
     *
     * Pensado para el script de migración de contraseñas en texto plano.
     *
     * @async
     * @function traerUsuariosConPassword
     * @memberof usuarioModels
     * @returns {Promise<Array<{id: number, password: string}>>} Filas con el hash
     * o el valor pendiente de migrar.
     * @throws {Error} Si falla la consulta o la conexión.
     */
    async traerUsuariosConPassword() {
        const query = usuariosQueries.traerUsuariosConPassword;
        const result = await pool.query(query);
        return result.rows;
    },

    /**
     * Actualiza el hash de la contraseña de un usuario.
     * @async
     * @function actualizarPassword
     * @memberof usuarioModels
     * @param {number|string} id - Identificador del usuario.
     * @param {string} password - Nuevo hash bcrypt.
     * @returns {Promise<Usuario|undefined>} El usuario actualizado o `undefined`.
     * @throws {Error} Si falla la consulta o la conexión.
     */
    async actualizarPassword(id, password) {
        const query = usuariosQueries.updatePassword;
        const result = await pool.query(query, [password, id]);
        return result.rows[0];
    }
};
