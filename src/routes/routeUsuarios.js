/**
 * Router de Express para el recurso usuarios.
 * Se monta en la raíz de la aplicación, por lo que las rutas finales son:
 *
 * | Método | Ruta | Middlewares y controlador |
 * | --- | --- | --- |
 * | `POST` | `/new` | `reglasRegistro` → `crearUsuario` |
 * | `POST` | `/usuarios` | `reglasRegistro` → `crearUsuario` |
 * | `GET` | `/usuarios` | `obtenerUsuarios` |
 *
 * `/new` se mantiene como alias compatible; `/usuarios` sigue la misma
 * convención que el resto de recursos de la API.
 *
 * @module routes/routeUsuarios
 * @requires express
 * @requires express-validator
 * @requires ../controllers/controllerUsuarios
 * @requires ../middlewares/validateInputs
 */

import express from "express";
import { check } from "express-validator";
import { crearUsuario, obtenerUsuarios } from "../controllers/controllerUsuarios.js";
import { validateInputs } from "../middlewares/validateInputs.js";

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
        .isLength({ min: 6, max: 10 })
        .withMessage("La contraseña debe tener entre 6 y 10 caracteres"),

    validateInputs
];

routeUsuarios.post("/new", reglasRegistro, crearUsuario);
routeUsuarios.post("/usuarios", reglasRegistro, crearUsuario);

routeUsuarios.get("/usuarios", obtenerUsuarios);

export default routeUsuarios;
