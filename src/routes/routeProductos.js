/**
 * Router de Express para el recurso productos.
 * Se monta en la raíz de la aplicación, por lo que las rutas finales son:
 *
 * | Método | Ruta | Middlewares y controlador |
 * | --- | --- | --- |
 * | `GET` | `/productos` | `obtenerProductos` |
 * | `GET` | `/productos/:id` | `validarIdProducto` → `obtenerProductosPorId` |
 * | `POST` | `/productos` | `validarProducto` → `crearProducto` |
 * | `PUT` | `/productos/:id` | `validarActualizacionProducto` → `editarProducto` |
 * | `DELETE` | `/productos/:id` | `validarIdProducto` → `borrarProducto` |
 *
 * @module routes/routeProductos
 * @requires express
 * @requires ../controllers/controllerProductos
 * @requires ../middlewares/productoValidators
 */

import express from "express";
import {
    borrarProducto,
    crearProducto,
    editarProducto,
    obtenerProductos,
    obtenerProductosPorId
} from "../controllers/controllerProductos.js";
import {
    validarActualizacionProducto,
    validarIdProducto,
    validarProducto
} from "../middlewares/productoValidators.js";

/**
 * Router con las rutas CRUD de productos.
 * @constant {Object} routeProductos
 */
const routeProductos = express.Router();

routeProductos.get("/productos", obtenerProductos);

routeProductos.get(
    "/productos/:id",
    validarIdProducto,
    obtenerProductosPorId
);

routeProductos.post(
    "/productos",
    validarProducto,
    crearProducto
);

routeProductos.put(
    "/productos/:id",
    validarActualizacionProducto,
    editarProducto
);

routeProductos.delete(
    "/productos/:id",
    validarIdProducto,
    borrarProducto
);

export default routeProductos;
