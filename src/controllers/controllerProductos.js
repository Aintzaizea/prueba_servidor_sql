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
            msg: "Error de servidor",
            DATE: Date.now().toString()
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
            msg: "Error de servidor",
            DATE: Date.now().toString()
        });
    }
};

/**
 * `POST /productos` — Crea un producto.
 *
 * La validación del cuerpo la realiza `validarProducto` en la ruta.
 * Respuestas: `201` con el producto creado; `400` si el middleware detecta
 * errores; `500` ante error.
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

        const producto = await productoModels.crearUnProducto(nombre, descripcion);

        resp.status(201).json({
            ok: true,
            producto
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor",
            DATE: Date.now().toString()
        });
    }
};

/**
 * `PUT /productos/:id` — Actualiza un producto.
 *
 * La validación la realiza `validarActualizacionProducto` en la ruta.
 * Respuestas: `200` con el producto actualizado; `400` si el middleware
 * detecta errores; `404` si no existe; `500` ante error.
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
            msg: "Error de servidor",
            DATE: Date.now().toString()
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
            msg: "Error de servidor",
            DATE: Date.now().toString()
        });
    }
};