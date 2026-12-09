/**
 * Router de Express para el recurso usuarios.
 * Se monta en la raíz de la aplicación, por lo que las rutas finales son:
 *
 * | Método | Ruta | Middlewares y controlador |
 * | --- | --- | --- |
 * | `POST` | `/usuarios` | `reglasRegistro` → `crearUsuario` |
 * | `POST` | `/login` | `reglasLogin` → `loginUsuario` |
 * | `POST` | `/crearToken` | `reglasLogin` → `crearToken` (temporal, solo desarrollo) |
 * | `POST` | `/newtoken` | `renovarToken` |
 * | `GET` | `/usuarios` | `verificarToken` → `verificarRol("admin")` → `obtenerUsuarios` |
 * | `GET` | `/profile/:id` | `verificarToken` → `reglasIdUsuario` → `verificarPropietarioOAdmin` → `obtenerPerfil` |
 *
 * `/usuarios` sigue la misma convención que el resto de recursos de la API.
 *
 * @module routes/routeUsuarios
 * @requires express
 * @requires express-validator
 * @requires ../controllers/controllerUsuarios
 * @requires ../middlewares/validateInputs
 * @requires ../middlewares/authMiddleware
 */

import express from "express";
import { check, param } from "express-validator";
import {
    crearToken,
    crearUsuario,
    loginUsuario,
    obtenerPerfil,
    obtenerUsuarios,
    renovarToken
} from "../controllers/controllerUsuarios.js";
import { validateInputs } from "../middlewares/validateInputs.js";
import {
    verificarPropietarioOAdmin,
    verificarRol,
    verificarToken
} from "../middlewares/authMiddleware.js";

const routeUsuarios = express.Router();

/**
 * Recorta espacios solo si el valor es una cadena. Si no lo es, lo deja tal
 * cual para que `isString()` pueda rechazarlo sin convertirlo antes.
 * @function trimSiEsString
 * @param {*} value - Valor recibido en el cuerpo.
 * @returns {*} Valor recortado o sin cambios.
 */
const trimSiEsString = (value) =>
    typeof value === "string" ? value.trim() : value;

/**
 * Reglas de validación del registro de usuarios.
 * @constant {Array} reglasRegistro
 */
const reglasRegistro = [
    check("name")
        .customSanitizer(trimSiEsString)
        .notEmpty()
        .withMessage("El nombre es obligatorio")
        .bail()
        .isString()
        .withMessage("El nombre debe ser una cadena de texto")
        .bail()
        .isLength({ max: 255 })
        .withMessage("El nombre no puede superar los 255 caracteres"),

    check("email")
        .customSanitizer(trimSiEsString)
        .notEmpty()
        .withMessage("El email es obligatorio")
        .bail()
        .isString()
        .withMessage("El email debe ser una cadena de texto")
        .bail()
        .isEmail()
        .withMessage("El email no es válido")
        .bail()
        .isLength({ max: 255 })
        .withMessage("El email no puede superar los 255 caracteres"),

    check("password")
        .isString()
        .withMessage("La contraseña debe ser una cadena de texto")
        .bail()
        .isLength({ min: 8, max: 72 })
        .withMessage("La contraseña debe tener entre 8 y 72 caracteres")
        .bail()
        .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
        .withMessage("La contraseña no puede superar los 72 bytes"),

    validateInputs
];

/**
 * Reglas de validación del login.
 * @constant {Array} reglasLogin
 */
const reglasLogin = [
    check("email")
        .customSanitizer(trimSiEsString)
        .notEmpty()
        .withMessage("El email es obligatorio")
        .bail()
        .isString()
        .withMessage("El email debe ser una cadena de texto")
        .bail()
        .isEmail()
        .withMessage("El email no es válido")
        .bail()
        .isLength({ max: 255 })
        .withMessage("El email no puede superar los 255 caracteres"),

    check("password")
        .isString()
        .withMessage("La contraseña debe ser una cadena de texto")
        .bail()
        .notEmpty()
        .withMessage("La contraseña es obligatoria"),

    validateInputs
];

/**
 * Reglas de validación del `id` de la ruta de perfil.
 *
 * Mantiene el rango de `SERIAL` de PostgreSQL: entero entre 1 y 2147483647.
 * @constant {Array} reglasIdUsuario
 */
const reglasIdUsuario = [
    param("id")
        .isInt({ min: 1, max: 2147483647 })
        .withMessage("El id debe ser un número entero positivo"),

    validateInputs
];

routeUsuarios.post("/usuarios", reglasRegistro, crearUsuario);

routeUsuarios.post("/login", reglasLogin, loginUsuario);

routeUsuarios.post("/crearToken", reglasLogin, crearToken);

routeUsuarios.post("/newtoken", renovarToken);

routeUsuarios.get(
    "/usuarios",
    verificarToken,
    verificarRol("admin"),
    obtenerUsuarios
);

routeUsuarios.get(
    "/profile/:id",
    verificarToken,
    reglasIdUsuario,
    verificarPropietarioOAdmin,
    obtenerPerfil
);

export default routeUsuarios;
