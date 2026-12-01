/**
 * Router de Express para el recurso productos.
 * Se monta en la raíz de la aplicación, por lo que las rutas finales son:
 *
 * | Método | Ruta | Controlador |
 * | --- | --- | --- |
 * | `GET` | `/productos` | `obtenerProductos` |
 * | `GET` | `/productos/:id` | `obtenerProductosPorId` |
 * | `POST` | `/productos` | `crearProducto` |
 * | `PUT` | `/productos/:id` | `editarProducto` |
 * | `DELETE` | `/productos/:id` | `borrarProducto` |
 *
 * @module routes/routeProductos
 * @requires express
 * @requires ../controllers/controllerProductos
 */

import express from "express"

/**
 * Router con las rutas CRUD de productos.
 * @constant {Object} routeProductos
 */
const routeProductos = express.Router();
import { borrarProducto, crearProducto, editarProducto, obtenerProductos, obtenerProductosPorId } from "../controllers/controllerProductos.js";

routeProductos.get("/productos", obtenerProductos) 
routeProductos.get("/productos/:id", obtenerProductosPorId)
routeProductos.post("/productos", crearProducto)
routeProductos.put("/productos/:id", editarProducto)
routeProductos.delete("/productos/:id", borrarProducto)


export default routeProductos