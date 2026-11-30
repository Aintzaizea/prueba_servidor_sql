export const serviciosQueries = {
    getAllServices: `SELECT *
                     FROM servicios`,

    getAServiceById: `SELECT *
                      FROM servicios
                      WHERE id = $1`,

    createService: `INSERT INTO servicios (nombre, descripcion)
                    VALUES ($1, $2)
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