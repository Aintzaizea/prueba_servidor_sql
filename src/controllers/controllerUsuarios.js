import { usuarioModels } from "../models/usuarioModels.js";

/**
 * Controladores HTTP del recurso usuarios.
 * Traducen las peticiones Express a llamadas del modelo y construyen las
 * respuestas JSON con el formato `{ ok, usuario }` o `{ ok, msg }`.
 *
 * @module controllers/controllerUsuarios
 * @requires ../models/usuarioModels
 */

/**
 * `POST /new` (y `POST /usuarios`) — Registra un usuario.
 *
 * La validación del cuerpo la realiza la ruta. Respuestas: `201` con el
 * usuario creado; `400` si el middleware detecta errores; `409` si el email
 * ya existe; `500` ante cualquier otro error.
 *
 * @async
 * @function crearUsuario
 * @memberof module:controllers/controllerUsuarios
 * @param {Object} req - Petición con `req.body.name`, `email` y `password`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const crearUsuario = async (req, resp) => {
    try {
        const { name, email, password } = req.body || {};

        const usuario = await usuarioModels.crearUsuario(name, email, password);

        resp.status(201).json({
            ok: true,
            usuario
        });
    } catch (error) {
        if (error.code === "23505") {
            return resp.status(409).json({
                ok: false,
                msg: "El email ya está registrado"
            });
        }

        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

/**
 * `GET /usuarios` — Devuelve todos los usuarios.
 *
 * Respuestas: `200` con la lista de usuarios; `500` ante error.
 *
 * @async
 * @function obtenerUsuarios
 * @memberof module:controllers/controllerUsuarios
 * @param {Object} req - Petición HTTP.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void>} Envía la respuesta JSON.
 */
export const obtenerUsuarios = async (req, resp) => {
    try {
        const usuario = await usuarioModels.traerUsuarios();

        resp.status(200).json({
            ok: true,
            msg: "Lista de usuarios recibida",
            usuario
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};
