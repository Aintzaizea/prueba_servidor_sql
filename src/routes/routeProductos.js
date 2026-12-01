/**
 * Router de Express para el recurso productos.
 * Se monta en la raíz de la aplicación, por lo que las rutas finales son:
 *
 * | Método | Ruta | Controlador |
 * | --- | --- | --- |
 * | `GET` | `/productos` | `obtenerProductos` |
 * | `GET` | `/productos/:id` | `validarId` → `obtenerProductosPorId` |
 * | `POST` | `/productos` | `crearProducto` |
 * | `PUT` | `/productos/:id` | `validarId` → `editarProducto` |
 * | `DELETE` | `/productos/:id` | `validarId` → `borrarProducto` |
 *
 * @module routes/routeProductos
 * @requires express
 * @requires ../controllers/controllerProductos
 * @requires ../middlewares/validarId
 */

import express from "express"

/**
 * Router con las rutas CRUD de productos.
 * @constant {Object} routeProductos
 */
const routeProductos = express.Router();
import { borrarProducto, crearProducto, editarProducto, obtenerProductos, obtenerProductosPorId } from "../controllers/controllerProductos.js";
import { validarId } from "../middlewares/validarId.js";

routeProductos.get("/productos", obtenerProductos) 
routeProductos.get("/productos/:id", validarId, obtenerProductosPorId)
routeProductos.post("/productos", crearProducto)
routeProductos.put("/productos/:id", validarId, editarProducto)
routeProductos.delete("/productos/:id", validarId, borrarProducto)


export default routeProductos