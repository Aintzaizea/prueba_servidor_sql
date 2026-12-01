/**
 * Controladores HTTP del recurso servicios.
 * Traducen las peticiones Express a llamadas del modelo y construyen las
 * respuestas JSON con el formato `{ ok, servicio }` o `{ ok, msg }`.
 *
 * @module controllers/controllerServicios
 * @requires ../models/servicioModels
 */

import { servicioModels } from "../models/servicioModels.js"

/**
 * `GET /servicios` — Devuelve todos los servicios.
 *
 * Respuestas: `200` con una lista de servicios; `500` con `ErrorResponse`.
 *
 * @async
 * @function obtenerServicios
 * @memberof module:controllers/controllerServicios
 * @param {Object} req - Petición HTTP.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void>} Envía la respuesta JSON.
 */
export const obtenerServicios = async (req, resp) => { //funciona correctamente
    try {
        const servicio = await servicioModels.encontrarServicios();

        resp.status(200).json({
            ok: true,
            servicio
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
 * `GET /servicios/:id` — Devuelve un servicio por su ID.
 *
 * Respuestas: `200` con el servicio; `404` si no existe; `500` ante error.
 *
 * @async
 * @function obtenerServiciosPorId
 * @memberof module:controllers/controllerServicios
 * @param {Object} req - Petición con `req.params.id`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const obtenerServiciosPorId = async (req, resp) => {
    try {
        const { id } = req.params;
       
        const servicio = await servicioModels.encontrarServiciosPorId(id);

        if (!servicio) {
            return resp.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            });
        }
       
        resp.status(200).json({
            ok: true,
            servicio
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
 * `POST /servicios` — Crea un servicio.
 *
 * Valida que `nombre` y `descripcion` estén presentes y no sean cadenas
 * vacías. Respuestas: `201` con el servicio creado; `400` si falta algún
 * campo; `500` ante error.
 *
 * @async
 * @function crearServicio
 * @memberof module:controllers/controllerServicios
 * @param {Object} req - Petición con `req.body.nombre` y
 *   `req.body.descripcion`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const crearServicio = async (req, resp) => {
    try {
        const { nombre, descripcion } = req.body || {};

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre y la descripción son obligatorios"
            });
        }

        const servicio = await servicioModels.crearUnServicio(nombre, descripcion);

        resp.status(201).json({
            ok: true,
            servicio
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
 * `PUT /servicios/:id` — Actualiza un servicio.
 *
 * Valida `nombre` y `descripcion`. Respuestas: `200` con el servicio
 * actualizado; `400` si falta algún campo; `404` si no existe; `500` ante
 * error.
 *
 * @async
 * @function actualizarServicio
 * @memberof module:controllers/controllerServicios
 * @param {Object} req - Petición con `req.params.id`,
 *   `req.body.nombre` y `req.body.descripcion`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const actualizarServicio = async (req, resp) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body || {};

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre y la descripción son obligatorios"
            });
        }

        const servicio = await servicioModels.updatearServicio(id, nombre, descripcion); // el modelo recibe (id, nombre, descripcion) en orden por $

        if (!servicio) {
            return resp.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            });
        }
       
        resp.status(200).json({
            ok: true,
            servicio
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
 * `DELETE /servicios/:id` — Elimina un servicio.
 *
 * Respuestas: `200` con el registro eliminado y el mensaje
 * `"Servicio eliminado"`; `404` si no existe; `500` ante error.
 *
 * @async
 * @function borrarServicio
 * @memberof module:controllers/controllerServicios
 * @param {Object} req - Petición con `req.params.id`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const borrarServicio = async (req, resp) => {
    try {
        const { id } = req.params;
        const servicio = await servicioModels.eliminarServicio(id);

        if (!servicio) {
            return resp.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            });
        }
        resp.status(200).json({
            ok: true,
            msg: "Servicio eliminado",
            servicio
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};