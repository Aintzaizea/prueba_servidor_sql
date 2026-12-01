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