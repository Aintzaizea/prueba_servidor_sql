import jwt from "jsonwebtoken";
import { usuarioModels } from "../models/usuarioModels.js";
import { esHashBcrypt, hashPassword, verifyPassword } from "../utils/password.js";
import {
    accessCookieOptions,
    jwtConfig,
    refreshCookieOptions
} from "../config/jwtConfig.js";

/**
 * Controladores HTTP del recurso usuarios.
 * Traducen las peticiones Express a llamadas del modelo y construyen las
 * respuestas JSON con el formato `{ ok, usuario }` o `{ ok, msg }`.
 *
 * El login usa bcrypt para verificar la contraseña y emite dos JWT en cookies
 * `httpOnly`: `accessToken` (corto) y `refreshToken` (largo, solo para
 * `/newtoken`).
 *
 * @module controllers/controllerUsuarios
 * @requires jsonwebtoken
 * @requires ../models/usuarioModels
 * @requires ../utils/password
 * @requires ../config/jwtConfig
 */

/**
 * Quita la propiedad `password` de un usuario antes de enviarlo al cliente.
 * @function sinPassword
 * @param {Object} usuario - Usuario con o sin hash de contraseña.
 * @returns {Object} Usuario sin la propiedad `password`.
 */
const sinPassword = ({ password, ...usuario }) => usuario;

/**
 * Firma el token de acceso y el de refresco de un usuario.
 * @function firmarTokens
 * @param {Object} usuario - Usuario autenticado.
 * @returns {{accessToken: string, refreshToken: string}} Tokens firmados.
 */
const firmarTokens = (usuario) => ({
    accessToken: jwt.sign(
        { sub: usuario.id, role: usuario.role, type: "access" },
        jwtConfig.accessSecret,
        { expiresIn: jwtConfig.accessExpiresIn }
    ),
    refreshToken: jwt.sign(
        { sub: usuario.id, type: "refresh" },
        jwtConfig.refreshSecret,
        { expiresIn: jwtConfig.refreshExpiresIn }
    )
});

/**
 * Guarda los tokens en cookies `httpOnly`.
 * @function guardarCookies
 * @param {Object} resp - Respuesta HTTP.
 * @param {{accessToken: string, refreshToken: string}} tokens - Tokens firmados.
 * @returns {void}
 */
const guardarCookies = (resp, { accessToken, refreshToken }) => {
    resp.cookie("accessToken", accessToken, accessCookieOptions);
    resp.cookie("refreshToken", refreshToken, refreshCookieOptions);
};

/**
 * Respuesta estándar de error interno.
 * @function errorServidor
 * @param {Object} resp - Respuesta HTTP.
 * @param {Error} error - Error capturado.
 * @returns {Object} Respuesta JSON `500`.
 */
const errorServidor = (resp, error) => {
    console.log(error);
    return resp.status(500).json({
        ok: false,
        msg: "Error de servidor",
        DATE: Date.now().toString()
    });
};

/**
 * Comprueba email y contraseña y devuelve el usuario con su hash.
 *
 * Devuelve `null` si el usuario no existe, si su contraseña no está hasheada
 * con bcrypt o si la contraseña no coincide.
 *
 * @async
 * @function autenticarCredenciales
 * @param {string} email - Correo electrónico.
 * @param {string} password - Contraseña en texto plano.
 * @returns {Promise<Object|null>} Usuario con `password` o `null`.
 */
const autenticarCredenciales = async (email, password) => {
    const usuario = await usuarioModels.traerUsuarioPorEmail(email);

    if (!usuario || !esHashBcrypt(usuario.password)) {
        return null;
    }

    const passwordValida = await verifyPassword(password, usuario.password);
    return passwordValida ? usuario : null;
};

/**
 * `POST /usuarios` — Registra un usuario.
 *
 * La validación del cuerpo la realiza la ruta. La contraseña se hashea con
 * bcrypt antes de guardarla. Respuestas: `201` con el usuario creado; `400` si
 * el middleware detecta errores; `409` si el email ya existe; `500` ante
 * cualquier otro error.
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

        const passwordHash = await hashPassword(password);
        const usuario = await usuarioModels.crearUsuario(name, email, passwordHash);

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

        return errorServidor(resp, error);
    }
};

/**
 * `POST /login` — Inicia sesión con email y contraseña.
 *
 * Busca el usuario por email, compara la contraseña con su hash mediante
 * bcrypt y, si coincide, deja el token de acceso y el de refresco en cookies
 * `httpOnly`. Respuestas: `200` con el usuario; `400` si el middleware detecta
 * errores; `401` si las credenciales no coinciden; `500` ante otro error.
 *
 * @async
 * @function loginUsuario
 * @memberof module:controllers/controllerUsuarios
 * @param {Object} req - Petición con `req.body.email` y `req.body.password`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const loginUsuario = async (req, resp) => {
    try {
        const { email, password } = req.body || {};

        const usuario = await autenticarCredenciales(email, password);

        if (!usuario) {
            return resp.status(401).json({
                ok: false,
                msg: "Usuario o contraseña incorrectos"
            });
        }

        guardarCookies(resp, firmarTokens(usuario));

        resp.status(200).json({
            ok: true,
            msg: "Login correcto",
            usuario: sinPassword(usuario)
        });
    } catch (error) {
        return errorServidor(resp, error);
    }
};

/**
 * `POST /crearToken` — TEMPORAL: devuelve los JWT en el cuerpo de la respuesta.
 *
 * Pensada solo para pruebas manuales con Postman, curl o Swagger: valida las
 * credenciales igual que el login y responde con `accessToken` y
 * `refreshToken` en el JSON, además del usuario. No crea cookies.
 *
 * Por seguridad está deshabilitada si `NODE_ENV=production` o si
 * `CREAR_TOKEN_ENABLED` no vale `"true"`. Elimina esta ruta cuando termines de
 * probar la autenticación.
 *
 * @async
 * @function crearToken
 * @memberof module:controllers/controllerUsuarios
 * @param {Object} req - Petición con `req.body.email` y `req.body.password`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON con los tokens o un error.
 */
export const crearToken = async (req, resp) => {
    if (
        process.env.NODE_ENV === "production" ||
        process.env.CREAR_TOKEN_ENABLED !== "true"
    ) {
        return resp.status(404).json({
            ok: false,
            msg: "Ruta no disponible"
        });
    }

    try {
        const { email, password } = req.body || {};

        const usuario = await autenticarCredenciales(email, password);

        if (!usuario) {
            return resp.status(401).json({
                ok: false,
                msg: "Usuario o contraseña incorrectos"
            });
        }

        const { accessToken, refreshToken } = firmarTokens(usuario);

        resp.status(200).json({
            ok: true,
            msg: "Tokens generados (ruta temporal)",
            accessToken,
            refreshToken,
            usuario: sinPassword(usuario)
        });
    } catch (error) {
        return errorServidor(resp, error);
    }
};

/**
 * `POST /newtoken` — Renueva el token de acceso y emite uno nuevo de refresco.
 *
 * Lee el token de refresco de la cookie `refreshToken` o, como alternativa
 * para clientes sin cookies (Postman, móvil), de `req.body.refreshToken`.
 * Comprueba su firma, tipo y caducidad, recarga el usuario (para aplicar
 * cambios de rol) y emite un nuevo par de tokens. Si el refresh token llegó en
 * el body, los nuevos tokens también se devuelven en el body; si llegó en la
 * cookie, solo se envían como cookies `httpOnly`.
 *
 * Respuestas: `200` con el usuario; `401` si falta, es inválido o ha caducado;
 * `500` ante otro error.
 *
 * @async
 * @function renovarToken
 * @memberof module:controllers/controllerUsuarios
 * @param {Object} req - Petición con la cookie `refreshToken` o
 * `req.body.refreshToken`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const renovarToken = async (req, resp) => {
    try {
        const refreshTokenCookie = req.cookies?.refreshToken;
        const refreshTokenBody = req.body?.refreshToken;
        const refreshToken = refreshTokenCookie || refreshTokenBody;

        if (!refreshToken) {
            return resp.status(401).json({
                ok: false,
                msg: "Token de refresco no proporcionado"
            });
        }

        let payload;
        try {
            payload = jwt.verify(refreshToken, jwtConfig.refreshSecret, {
                algorithms: ["HS256"]
            });
        } catch (error) {
            if (error.name === "TokenExpiredError") {
                return resp.status(401).json({
                    ok: false,
                    msg: "El token de refresco ha caducado"
                });
            }

            return resp.status(401).json({
                ok: false,
                msg: "Token de refresco inválido"
            });
        }

        if (payload?.type !== "refresh") {
            return resp.status(401).json({
                ok: false,
                msg: "Token de refresco inválido"
            });
        }

        const usuario = await usuarioModels.traerUsuarioPorId(payload.sub);

        if (!usuario) {
            return resp.status(401).json({
                ok: false,
                msg: "El usuario del token ya no existe"
            });
        }

        const tokens = firmarTokens(usuario);

        // Cliente basado en tokens (sin cookies): devolver los JWT en el body.
        if (refreshTokenBody && !refreshTokenCookie) {
            return resp.status(200).json({
                ok: true,
                msg: "Token renovado",
                ...tokens,
                usuario
            });
        }

        guardarCookies(resp, tokens);

        resp.status(200).json({
            ok: true,
            msg: "Token renovado",
            usuario
        });
    } catch (error) {
        return errorServidor(resp, error);
    }
};

/**
 * `GET /profile/:id` — Devuelve un usuario por su ID.
 *
 * La validación del `id` la realiza `reglasIdUsuario` en la ruta. El
 * middleware `verificarPropietarioOAdmin` permite el acceso solo al propio
 * usuario o a un administrador. Respuestas: `200` con el usuario; `400` si el
 * middleware detecta errores; `401` sin token; `403` si no es propietario ni
 * admin; `404` si no existe; `500` ante cualquier otro error.
 *
 * @async
 * @function obtenerPerfil
 * @memberof module:controllers/controllerUsuarios
 * @param {Object} req - Petición con `req.params.id`.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<void|Object>} Respuesta JSON.
 */
export const obtenerPerfil = async (req, resp) => {
    try {
        const { id } = req.params;

        const usuario = await usuarioModels.traerUsuarioPorId(id);

        if (!usuario) {
            return resp.status(404).json({
                ok: false,
                msg: "Usuario no encontrado"
            });
        }

        resp.status(200).json({
            ok: true,
            usuario
        });
    } catch (error) {
        return errorServidor(resp, error);
    }
};

/**
 * `GET /usuarios` — Devuelve todos los usuarios.
 *
 * Solo accesible para administradores (`verificarRol("admin")` en la ruta).
 * Respuestas: `200` con la lista de usuarios; `401` sin token; `403` si el rol
 * no es `admin`; `500` ante error.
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
        return errorServidor(resp, error);
    }
};
