/**
 * Validadores de express-validator para el recurso productos.
 *
 * Cada exportación es un array de middlewares listo para usar en una ruta:
 * las reglas de validación seguidas de `validateInputs`, que responde `400`
 * con el resultado de `errores.mapped()`.
 *
 * @module middlewares/productoValidators
 * @requires express-validator
 * @requires ./validateInputs
 */

import { body, param } from "express-validator";
import { validateInputs } from "./validateInputs.js";

/**
 * Reglas de validación del `id` de las rutas de productos.
 *
 * Mantiene el rango de `SERIAL` de PostgreSQL: entero entre 1 y 2147483647.
 * @constant {Array} reglasIdProducto
 */
const reglasIdProducto = [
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
 * Reglas de validación del cuerpo de un producto.
 *
 * El sanitizador recorta espacios solo en cadenas y `notEmpty()` + `bail()`
 * evita que una cadena de solo espacios pase como válida. `isString()` rechaza
 * valores numéricos sin que `trim()` los convierta antes.
 * @constant {Array} reglasProducto
 */
const reglasProducto = [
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
 * Middleware de validación para `GET /productos/:id` y `DELETE /productos/:id`.
 * @constant {Array} validarIdProducto
 */
export const validarIdProducto = [...reglasIdProducto, validateInputs];

/**
 * Middleware de validación para `POST /productos`.
 * @constant {Array} validarProducto
 */
export const validarProducto = [...reglasProducto, validateInputs];

/**
 * Middleware de validación para `PUT /productos/:id`: valida el id y el cuerpo
 * y ejecuta `validateInputs` una sola vez.
 * @constant {Array} validarActualizacionProducto
 */
export const validarActualizacionProducto = [
    ...reglasIdProducto,
    ...reglasProducto,
    validateInputs
];
