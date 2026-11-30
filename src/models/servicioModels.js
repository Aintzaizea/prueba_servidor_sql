import { serviciosQueries } from "../basesdedatos/consultas.js"
import { pool } from "../config/pgConnect.js"

export const servicioModels = {
    async encontrarServicios() {
        try {
            const query = serviciosQueries.getAllServices;
            const result = await pool.query(query);
            return result.rows;
        } catch (error) {
            throw error
        }
    },

    async encontrarServiciosPorId(id) {
        try {
            const query = serviciosQueries.getAServiceById;
            const result = await pool.query(query, [id]);
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

    async updatearServicio(id, nombre, descripcion) {
        try {
            const query = serviciosQueries.updateService;
            const result = await pool.query(query, [nombre, descripcion, id]); //$1, $2, $3 es el orden que hemos dado antes en consultas
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

    async crearUnServicio(nombre, descripcion) {
        try {
            const query = serviciosQueries.createService;
            const result = await pool.query(query, [nombre, descripcion]); //$1, $2  es el orden que hemos dado en consultas
            return result.rows[0];
        } catch (error) {
            throw error
        }

    },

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