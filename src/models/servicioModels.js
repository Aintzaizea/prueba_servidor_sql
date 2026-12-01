import { serviciosQueries } from "../basesdedatos/consultas.js"
import { pool } from "../config/pgConnect.js"

/**
 * Capa de acceso a datos del recurso servicios.
 * Delega en el pool de PostgreSQL y propaga los errores al controlador.
 *
 * @module models/servicioModels
 * @requires ../basesdedatos/consultas
 * @requires ../config/pgConnect
 */

/**
 * Registro de la tabla `servicios`.
 * @typedef {Object} Servicio
 * @property {number} id - Identificador autogenerado por PostgreSQL.
 * @property {string} nombre - Nombre del servicio.
 * @property {string} descripcion - Descripción del servicio.
 */

/**
 * Métodos de persistencia del recurso servicios.
 * @namespace servicioModels
 */
export const servicioModels = {
    /**
     * Obtiene todos los servicios.
     * @async
     * @function encontrarServicios
     * @memberof servicioModels
     * @returns {Promise<Servicio[]>} Filas de la tabla `servicios`.
     * @throws {Error} Si falla la consulta o la conexión.
     */
    async encontrarServicios() {
        try {
            const query = serviciosQueries.getAllServices;
            const result = await pool.query(query);
            return result.rows;
        } catch (error) {
            throw error
        }
    },

    /**
     * Busca un servicio por su identificador.
     * @async
     * @function encontrarServiciosPorId
     * @memberof servicioModels
     * @param {number|string} id - Identificador del servicio.
     * @returns {Promise<Servicio|undefined>} El servicio o `undefined` si no existe.
     * @throws {Error} Si falla la consulta o el `id` no es válido para PostgreSQL.
     */
    async encontrarServiciosPorId(id) {
        try {
            const query = serviciosQueries.getAServiceById;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

    /**
     * Actualiza `nombre` y `descripcion` de un servicio.
     * @async
     * @function updatearServicio
     * @memberof servicioModels
     * @param {number|string} id - Identificador del servicio.
     * @param {string} nombre - Nuevo nombre.
     * @param {string} descripcion - Nueva descripción.
     * @returns {Promise<Servicio|undefined>} El servicio actualizado o `undefined` si no existe.
     * @throws {Error} Si falla la consulta.
     */
    async updatearServicio(id, nombre, descripcion) {
        try {
            const query = serviciosQueries.updateService;
            const result = await pool.query(query, [nombre, descripcion, id]); //$1, $2, $3 es el orden que hemos dado antes en consultas
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

    /**
     * Crea un servicio.
     * @async
     * @function crearUnServicio
     * @memberof servicioModels
     * @param {string} nombre - Nombre del servicio.
     * @param {string} descripcion - Descripción del servicio.
     * @returns {Promise<Servicio>} El registro insertado.
     * @throws {Error} Si falla la consulta.
     */
    async crearUnServicio(nombre, descripcion) {
        try {
            const query = serviciosQueries.createService;
            const result = await pool.query(query, [nombre, descripcion]); //$1, $2  es el orden que hemos dado en consultas
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

    /**
     * Elimina un servicio.
     * @async
     * @function eliminarServicio
     * @memberof servicioModels
     * @param {number|string} id - Identificador del servicio.
     * @returns {Promise<Servicio|undefined>} El registro eliminado o `undefined` si no existe.
     * @throws {Error} Si falla la consulta.
     */
    async eliminarServicio(id) {
        try {
            const query = serviciosQueries.deleteService;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error
        }

    }
};