/**
 * Middlewares de autenticación y autorización.
 *
 * La autenticación se basa en un JWT de acceso guardado en la cookie
 * `accessToken` (o enviado como `Authorization: Bearer <token>`). El token de
 * refresco solo lo consume `POST /newtoken`.
 *
 * @module middlewares/authMiddleware
 * @requires jsonwebtoken
 * @requires ../config/jwtConfig
 * @requires ../models/usuarioModels
 */

import jwt from "jsonwebtoken";
import { jwtConfig } from "../config/jwtConfig.js";
import { usuarioModels } from "../models/usuarioModels.js";

/**
 * Extrae el token de acceso de la cookie o de la cabecera `Authorization`.
 * @function obtenerToken
 * @param {Object} req - Petición HTTP.
 * @returns {string|null} Token encontrado o `null`.
 */
const obtenerToken = (req) => {
    const tokenCookie = req.cookies?.accessToken;
    if (tokenCookie) return tokenCookie;

    const cabecera = req.headers.authorization;
    if (typeof cabecera === "string" && cabecera.startsWith("Bearer ")) {
        return cabecera.slice(7).trim() || null;
    }

    return null;
};

/**
 * Responde `401` con un mensaje concreto.
 * @function noAutenticado
 * @param {Object} resp - Respuesta HTTP.
 * @param {string} msg - Mensaje para el cliente.
 * @returns {Object} Respuesta JSON enviada.
 */
const noAutenticado = (resp, msg) =>
    resp.status(401).json({
        ok: false,
        msg
    });

/**
 * Middleware que valida el token de acceso y carga el usuario actualizado.
 *
 * No confía únicamente en el rol del token: vuelve a leer el usuario de la
 * base de datos para aplicar cambios de rol y rechazar usuarios eliminados.
 *
 * @async
 * @function verificarToken
 * @param {Object} req - Petición HTTP.
 * @param {Object} resp - Respuesta HTTP.
 * @param {Function} next - Siguiente middleware.
 * @returns {Promise<void>} Continúa con la petición o responde `401`/`500`.
 */
export const verificarToken = async (req, resp, next) => {
    const token = obtenerToken(req);

    if (!token) {
        return noAutenticado(resp, "Token de acceso no proporcionado");
    }

    let payload;
    try {
        payload = jwt.verify(token, jwtConfig.accessSecret, {
            algorithms: ["HS256"]
        });
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return noAutenticado(resp, "El token de acceso ha caducado");
        }
        if (error.name === "JsonWebTokenError" || error.name === "NotBeforeError") {
            return noAutenticado(resp, "Token de acceso inválido");
        }

        console.log(error);
        return resp.status(500).json({
            ok: false,
            msg: "Error de servidor",
            DATE: Date.now().toString()
        });
    }

    if (payload?.type !== "access") {
        return noAutenticado(resp, "Token de acceso inválido");
    }

    try {
        const usuario = await usuarioModels.traerUsuarioPorId(payload.sub);

        if (!usuario) {
            return noAutenticado(resp, "El usuario del token ya no existe");
        }

        req.usuario = usuario;
        return next();
    } catch (error) {
        console.log(error);
        return resp.status(500).json({
            ok: false,
            msg: "Error de servidor",
            DATE: Date.now().toString()
        });
    }
};

/**
 * Middleware que comprueba que el usuario autenticado tiene uno de los roles
 * indicados.
 *
 * Debe ejecutarse después de `verificarToken`.
 *
 * @function verificarRol
 * @param {...string} roles - Roles permitidos (por ejemplo, `"admin"`).
 * @returns {Function} Middleware de Express.
 */
export const verificarRol =
    (...roles) =>
    (req, resp, next) => {
        if (!req.usuario) {
            return noAutenticado(resp, "Token de acceso no proporcionado");
        }

        if (!roles.includes(req.usuario.role)) {
            return resp.status(403).json({
                ok: false,
                msg: "No tienes permisos para realizar esta acción"
            });
        }

        return next();
    };

/**
 * Middleware que permite acceder solo al propio usuario o a un administrador.
 *
 * Compara el `id` del token con `req.params.id`. Debe ejecutarse después de
 * `verificarToken` y de validar el parámetro `id`.
 *
 * @function verificarPropietarioOAdmin
 * @param {Object} req - Petición HTTP con `req.usuario` y `req.params.id`.
 * @param {Object} resp - Respuesta HTTP.
 * @param {Function} next - Siguiente middleware.
 * @returns {void} Continúa con la petición o responde `403`.
 */
export const verificarPropietarioOAdmin = (req, resp, next) => {
    if (!req.usuario) {
        return noAutenticado(resp, "Token de acceso no proporcionado");
    }

    const esAdmin = req.usuario.role === "admin";
    const esPropietario =
        String(req.usuario.id) === String(req.params.id);

    if (!esAdmin && !esPropietario) {
        return resp.status(403).json({
            ok: false,
            msg: "No tienes permisos para ver este perfil"
        });
    }

    return next();
};
