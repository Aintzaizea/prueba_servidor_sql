/**
 * Controladores HTTP del recurso productos.
 * Traducen las peticiones Express a llamadas del modelo y construyen las
 * respuestas JSON con el formato `{ ok, producto }` o `{ ok, msg }`.
 *
 * @module controllers/controllerProductos
 * @requires ../models/productoModels
 */

import { productoModels } from "../models/productoModels.js";

/**
 * `GET /productos` — Devuelve todos los productos.
 *
 * Respuestas: `200` con una lista de productos; `500` con `ErrorResponse`.
 *
 * @async
 * @function obtenerProductos
 * @memberof module:controllers/controllerProductos
 * @param {Object} req - Petición HTTP.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void>} Envía la respuesta JSON.
 */
export const obtenerProductos = async (req, resp) => { 
    try {
        const producto = await productoModels.encontrarProductos();

        resp.status(200).json({
            ok: true,
            producto
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

/**
 * `GET /productos/:id` — Devuelve un producto por su ID.
 *
 * Respuestas: `200` con el producto; `404` si no existe; `500` ante error.
 *
 * @async
 * @function obtenerProductosPorId
 * @memberof module:controllers/controllerProductos
 * @param {Object} req - Petición con `req.params.id`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const obtenerProductosPorId = async (req, resp) => {
    try {
        const { id } = req.params;

        const producto = await productoModels.encontrarProductosPorId(id);

        if (!producto) {
            return resp.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            });
        }

        resp.status(200).json({
            ok: true,
            producto
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

/**
 * `POST /productos` — Crea un producto.
 *
 * Valida que `nombre` y `descripcion` estén presentes y no sean cadenas
 * vacías. Respuestas: `201` con el producto creado; `400` si falta algún
 * campo; `500` ante error.
 *
 * @async
 * @function crearProducto
 * @memberof module:controllers/controllerProductos
 * @param {Object} req - Petición con `req.body.nombre` y
 *   `req.body.descripcion`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const crearProducto = async (req, resp) => {
    try {
        const { nombre, descripcion } = req.body || {};

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre y la descripción son obligatorios"
            });
        }

        const producto = await productoModels.crearUnProducto(nombre, descripcion);

        resp.status(201).json({
            ok: true,
            producto
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

/**
 * `PUT /productos/:id` — Actualiza un producto.
 *
 * Valida `nombre` y `descripcion`. Respuestas: `200` con el producto
 * actualizado; `400` si falta algún campo; `404` si no existe; `500` ante
 * error.
 *
 * @async
 * @function editarProducto
 * @memberof module:controllers/controllerProductos
 * @param {Object} req - Petición con `req.params.id`,
 *   `req.body.nombre` y `req.body.descripcion`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const editarProducto = async (req, resp) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body || {};

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre y la descripción son obligatorios"
            });
        }

        const producto = await productoModels.updatearProducto(id, nombre, descripcion);

        if (!producto) {
            return resp.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            });
        }

        resp.status(200).json({
            ok: true,
            producto
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

/**
 * `DELETE /productos/:id` — Elimina un producto.
 *
 * Respuestas: `200` con el registro eliminado y el mensaje
 * `"Producto eliminado"`; `404` si no existe; `500` ante error.
 *
 * @async
 * @function borrarProducto
 * @memberof module:controllers/controllerProductos
 * @param {Object} req - Petición con `req.params.id`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const borrarProducto = async (req, resp) => {
    try {
        const { id } = req.params;
        const producto = await productoModels.eliminarProducto(id);

        if (!producto) {
            return resp.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            });
        }
        resp.status(200).json({
            ok: true,
            msg: "Producto eliminado",
            producto
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};