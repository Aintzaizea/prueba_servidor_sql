/**
 * Router de Express para el recurso productos.
 * Se monta en la raíz de la aplicación, por lo que las rutas finales son:
 *
 * | Método | Ruta | Middlewares y controlador |
 * | --- | --- | --- |
 * | `GET` | `/productos` | `obtenerProductos` |
 * | `GET` | `/productos/:id` | `validarIdProducto` → `obtenerProductosPorId` |
 * | `POST` | `/productos` | `verificarToken` → `verificarRol("admin")` → `validarProducto` → `crearProducto` |
 * | `PUT` | `/productos/:id` | `verificarToken` → `verificarRol("admin")` → `validarActualizacionProducto` → `editarProducto` |
 * | `DELETE` | `/productos/:id` | `verificarToken` → `verificarRol("admin")` → `validarIdProducto` → `borrarProducto` |
 *
 * Las lecturas son públicas; las escrituras requieren sesión de administrador.
 *
 * @module routes/routeProductos
 * @requires express
 * @requires ../controllers/controllerProductos
 * @requires ../middlewares/productoValidators
 * @requires ../middlewares/authMiddleware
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
import { verificarRol, verificarToken } from "../middlewares/authMiddleware.js";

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
    verificarToken,
    verificarRol("admin"),
    validarProducto,
    crearProducto
);

routeProductos.put(
    "/productos/:id",
    verificarToken,
    verificarRol("admin"),
    validarActualizacionProducto,
    editarProducto
);

routeProductos.delete(
    "/productos/:id",
    verificarToken,
    verificarRol("admin"),
    validarIdProducto,
    borrarProducto
);

export default routeProductos;
