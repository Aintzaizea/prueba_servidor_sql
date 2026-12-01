/**
 * Router de Express para el recurso servicios.
 * Se monta en la raíz de la aplicación, por lo que las rutas finales son:
 *
 * | Método | Ruta | Controlador |
 * | --- | --- | --- |
 * | `GET` | `/servicios` | `obtenerServicios` |
 * | `GET` | `/servicios/:id` | `obtenerServiciosPorId` |
 * | `POST` | `/servicios` | `crearServicio` |
 * | `PUT` | `/servicios/:id` | `actualizarServicio` |
 * | `DELETE` | `/servicios/:id` | `borrarServicio` |
 *
 * @module routes/routeServicios
 * @requires express
 * @requires ../controllers/controllerServicios
 */

import express from "express"
import {actualizarServicio, borrarServicio, crearServicio, obtenerServicios, obtenerServiciosPorId} from "../controllers/controllerServicios.js";

/**
 * Router con las rutas CRUD de servicios.
 * @constant {Object} routeServicios
 */
const routeServicios = express.Router();

routeServicios.get("/servicios", obtenerServicios) 
routeServicios.get("/servicios/:id", obtenerServiciosPorId)
routeServicios.post("/servicios", crearServicio)
routeServicios.put("/servicios/:id", actualizarServicio)
routeServicios.delete("/servicios/:id", borrarServicio)




export default routeServicios