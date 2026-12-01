/**
 * Middleware de validación del parámetro `id` de las rutas.
 *
 * Comprueba que `req.params.id` sea un entero positivo dentro del rango de
 * `SERIAL` de PostgreSQL (1 a 2147483647). Así se evita enviar valores no
 * numéricos o fuera de rango a la base de datos y provocar un error `500`.
 *
 * @module middlewares/validarId
 */

/**
 * Valida el `id` de la ruta antes de llegar al controlador.
 *
 * Responde `400` si el valor no es un entero positivo válido; en caso
 * contrario, cede el control al siguiente middleware.
 *
 * @function validarId
 * @param {Object} req - Petición HTTP con `req.params.id`.
 * @param {Object} resp - Respuesta HTTP.
 * @param {Function} next - Siguiente middleware.
 * @returns {void|Object} Respuesta JSON `400` si el id no es válido.
 */
export const validarId = (req, resp, next) => {
    const { id } = req.params;
    const numero = Number(id);

    const esEnteroPositivo =
        /^\d+$/.test(id) &&
        Number.isSafeInteger(numero) &&
        numero > 0 &&
        numero <= 2147483647;

    if (!esEnteroPositivo) {
        return resp.status(400).json({
            ok: false,
            msg: "El id debe ser un número entero positivo"
        });
    }

    next();
};
