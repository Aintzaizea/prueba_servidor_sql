import  { productosQueries } from "../basesdedatos/consultas.js"
import { pool } from "../config/pgConnect.js"

export const productoModels = {
    async encontrarProductos() {
        try {
            const query = productosQueries.getAllProducts;
            const result = await pool.query(query);
            return result.rows;
        } catch (error) {
            throw error
        }
    },

    async encontrarProductosPorId(id) {
        try {
            const query = productosQueries.getAProductById;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

    async updatearProducto(id, nombre, descripcion) {
        try {
            const query = productosQueries.updateProduct;
            const result = await pool.query(query, [nombre, descripcion, id]); //$1, $2, $3 es el orden que hemos dado antes en consultas
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

    async crearUnProducto(nombre, descripcion) {
        try {
            const query = productosQueries.createProduct;
            const result = await pool.query(query, [nombre, descripcion]); //$1, $2  es el orden que hemos dado en consultas
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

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