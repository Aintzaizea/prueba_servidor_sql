/**
 * Consultas SQL parametrizadas usadas por los modelos.
 *
 * Todas las consultas usan placeholders `$1`, `$2` y `$3` para evitar
 * inyección SQL. Los `INSERT`, `UPDATE` y `DELETE` incluyen `RETURNING *`.
 *
 * @module basesdedatos/consultas
 */

/**
 * Consultas del recurso servicios.
 * @typedef {Object} ServiciosQueries
 * @property {string} getAllServices - `SELECT * FROM servicios`.
 * @property {string} getAServiceById - `SELECT * FROM servicios WHERE id = $1`.
 * @property {string} createService - `INSERT` con `COALESCE($2, 'Sin descripción')` y `RETURNING *`.
 * @property {string} updateService - `UPDATE` de `nombre` y `descripcion` por `id` con `RETURNING *`.
 * @property {string} deleteService - `DELETE` por `id` con `RETURNING *`.
 */

/**
 * Consultas del recurso productos.
 * @typedef {Object} ProductosQueries
 * @property {string} getAllProducts - `SELECT * FROM productos`.
 * @property {string} getAProductById - `SELECT * FROM productos WHERE id = $1`.
 * @property {string} createProduct - `INSERT` de `nombre` y `descripcion` con `RETURNING *`.
 * @property {string} updateProduct - `UPDATE` de `nombre` y `descripcion` por `id` con `RETURNING *`.
 * @property {string} deleteProduct - `DELETE` por `id` con `RETURNING *`.
 */

/**
 * Mapa de consultas del recurso servicios.
 * @constant {ServiciosQueries} serviciosQueries
 */
export const serviciosQueries = {
    getAllServices: `SELECT *
                     FROM servicios`,

    getAServiceById: `SELECT *
                      FROM servicios
                      WHERE id = $1`,

    createService: `INSERT INTO servicios (nombre, descripcion)
                    VALUES ($1, COALESCE($2, 'Sin descripción'))
                    RETURNING *`,

    updateService: `UPDATE servicios
                    SET nombre = $1,
                        descripcion = $2
                    WHERE id = $3
                    RETURNING *`,

    deleteService: `DELETE FROM servicios
                    WHERE id = $1
                    RETURNING *`
};

/**
 * Mapa de consultas del recurso productos.
 * @constant {ProductosQueries} productosQueries
 */
export const productosQueries = {
    getAllProducts: `SELECT *
                     FROM productos`,

    getAProductById: `SELECT *
                      FROM productos
                      WHERE id = $1`,

    createProduct: `INSERT INTO productos (nombre, descripcion)
                    VALUES ($1, $2)
                    RETURNING *`,

    updateProduct: `UPDATE productos
                    SET nombre = $1,
                        descripcion = $2
                    WHERE id = $3
                    RETURNING *`,

    deleteProduct: `DELETE FROM productos
                    WHERE id = $1
                    RETURNING *`
};

/**
 * Consultas del recurso usuarios.
 *
 * Nunca se devuelve la columna `password` al cliente: los `SELECT` y
 * `RETURNING` enumeran solo los campos públicos.
 *
 * @typedef {Object} UsuariosQueries
 * @property {string} createUser - `INSERT` de `name`, `email` y `password`.
 * @property {string} traerUsuarios - `SELECT` de todos los usuarios.
 */

/**
 * Mapa de consultas del recurso usuarios.
 * @constant {UsuariosQueries} usuariosQueries
 */
export const usuariosQueries = {
    createUser: `INSERT INTO users (name, email, password)
                 VALUES ($1, $2, $3)
                 RETURNING id, name, email, role, created_at`,

    traerUsuarios: `SELECT id, name, email, role, created_at
                    FROM users
                    ORDER BY id`
};