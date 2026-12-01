import  { productosQueries } from "../basesdedatos/consultas.js"
import { pool } from "../config/pgConnect.js"

/**
 * Capa de acceso a datos del recurso productos.
 * Delega en el pool de PostgreSQL y propaga los errores al controlador.
 *
 * @module models/productoModels
 * @requires ../basesdedatos/consultas
 * @requires ../config/pgConnect
 */

/**
 * Registro de la tabla `productos`.
 * @typedef {Object} Producto
 * @property {number} id - Identificador autogenerado por PostgreSQL.
 * @property {string} nombre - Nombre del producto.
 * @property {string} descripcion - Descripción del producto.
 */

/**
 * Métodos de persistencia del recurso productos.
 * @namespace productoModels
 */
export const productoModels = {
    /**
     * Obtiene todos los productos.
     * @async
     * @function encontrarProductos
     * @memberof productoModels
     * @returns {Promise<Producto[]>} Filas de la tabla `productos`.
     * @throws {Error} Si falla la consulta o la conexión.
     */
    async encontrarProductos() {
        try {
            const query = productosQueries.getAllProducts;
            const result = await pool.query(query);
            return result.rows;
        } catch (error) {
            throw error
        }
    },

    /**
     * Busca un producto por su identificador.
     * @async
     * @function encontrarProductosPorId
     * @memberof productoModels
     * @param {number|string} id - Identificador del producto.
     * @returns {Promise<Producto|undefined>} El producto o `undefined` si no existe.
     * @throws {Error} Si falla la consulta o el `id` no es válido para PostgreSQL.
     */
    async encontrarProductosPorId(id) {
        try {
            const query = productosQueries.getAProductById;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

    /**
     * Actualiza `nombre` y `descripcion` de un producto.
     * @async
     * @function updatearProducto
     * @memberof productoModels
     * @param {number|string} id - Identificador del producto.
     * @param {string} nombre - Nuevo nombre.
     * @param {string} descripcion - Nueva descripción.
     * @returns {Promise<Producto|undefined>} El producto actualizado o `undefined` si no existe.
     * @throws {Error} Si falla la consulta.
     */
    async updatearProducto(id, nombre, descripcion) {
        try {
            const query = productosQueries.updateProduct;
            const result = await pool.query(query, [nombre, descripcion, id]); //$1, $2, $3 es el orden que hemos dado antes en consultas
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

    /**
     * Crea un producto.
     * @async
     * @function crearUnProducto
     * @memberof productoModels
     * @param {string} nombre - Nombre del producto.
     * @param {string} descripcion - Descripción del producto.
     * @returns {Promise<Producto>} El registro insertado.
     * @throws {Error} Si falla la consulta.
     */
    async crearUnProducto(nombre, descripcion) {
        try {
            const query = productosQueries.createProduct;
            const result = await pool.query(query, [nombre, descripcion]); //$1, $2  es el orden que hemos dado en consultas
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

    /**
     * Elimina un producto.
     * @async
     * @function eliminarProducto
     * @memberof productoModels
     * @param {number|string} id - Identificador del producto.
     * @returns {Promise<Producto|undefined>} El registro eliminado o `undefined` si no existe.
     * @throws {Error} Si falla la consulta.
     */
    async eliminarProducto(id) {
        try {
            const query = productosQueries.deleteProduct;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error
        }

    }
};