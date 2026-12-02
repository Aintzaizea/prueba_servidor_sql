/**
 * Validadores de express-validator para el recurso servicios.
 *
 * Cada exportación es un array de middlewares listo para usar en una ruta:
 * las reglas de validación seguidas de `validateInputs`, que responde `400`
 * con el resultado de `errores.mapped()`.
 *
 * @module middlewares/servicioValidators
 * @requires express-validator
 * @requires ./validateInputs
 */

import { body, param } from "express-validator";
import { validateInputs } from "./validateInputs.js";

/**
 * Reglas de validación del `id` de las rutas de servicios.
 *
 * Mantiene el rango de `SERIAL` de PostgreSQL: entero entre 1 y 2147483647.
 * @constant {Array} reglasIdServicio
 */
const reglasIdServicio = [
    param("id")
        .isInt({ min: 1, max: 2147483647 })
        .withMessage("El id debe ser un número entero positivo")
];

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
 * Reglas de validación del cuerpo de un servicio.
 *
 * El sanitizador recorta espacios solo en cadenas y `notEmpty()` + `bail()`
 * evita que una cadena de solo espacios pase como válida. `isString()` rechaza
 * valores numéricos sin que `trim()` los convierta antes.
 * @constant {Array} reglasServicio
 */
const reglasServicio = [
    body("nombre")
        .customSanitizer(trimSiEsString)
        .notEmpty()
        .withMessage("El nombre es obligatorio")
        .bail()
        .isString()
        .withMessage("El nombre debe ser una cadena de texto")
        .bail()
        .isLength({ max: 255 })
        .withMessage("El nombre no puede superar los 255 caracteres"),

    body("descripcion")
        .customSanitizer(trimSiEsString)
        .notEmpty()
        .withMessage("La descripción es obligatoria")
        .bail()
        .isString()
        .withMessage("La descripción debe ser una cadena de texto")
];

/**
 * Middleware de validación para `GET /servicios/:id` y `DELETE /servicios/:id`.
 * @constant {Array} validarIdServicio
 */
export const validarIdServicio = [...reglasIdServicio, validateInputs];

/**
 * Middleware de validación para `POST /servicios`.
 * @constant {Array} validarServicio
 */
export const validarServicio = [...reglasServicio, validateInputs];

/**
 * Middleware de validación para `PUT /servicios/:id`: valida el id y el cuerpo
 * y ejecuta `validateInputs` una sola vez.
 * @constant {Array} validarActualizacionServicio
 */
export const validarActualizacionServicio = [
    ...reglasIdServicio,
    ...reglasServicio,
    validateInputs
];
