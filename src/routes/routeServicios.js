/**
 * Router de Express para el recurso servicios.
 * Se monta en la raíz de la aplicación, por lo que las rutas finales son:
 *
 * | Método | Ruta | Controlador |
 * | --- | --- | --- |
 * | `GET` | `/servicios` | `obtenerServicios` |
 * | `GET` | `/servicios/:id` | `validarId` → `obtenerServiciosPorId` |
 * | `POST` | `/servicios` | `crearServicio` |
 * | `PUT` | `/servicios/:id` | `validarId` → `actualizarServicio` |
 * | `DELETE` | `/servicios/:id` | `validarId` → `borrarServicio` |
 *
 * @module routes/routeServicios
 * @requires express
 * @requires ../controllers/controllerServicios
 * @requires ../middlewares/validarId
 */

import express from "express"
import {actualizarServicio, borrarServicio, crearServicio, obtenerServicios, obtenerServiciosPorId} from "../controllers/controllerServicios.js";
import { validarId } from "../middlewares/validarId.js";

/**
 * Router con las rutas CRUD de servicios.
 * @constant {Object} routeServicios
 */
const routeServicios = express.Router();

routeServicios.get("/servicios", obtenerServicios) 
routeServicios.get("/servicios/:id", validarId, obtenerServiciosPorId)
routeServicios.post("/servicios", crearServicio)
routeServicios.put("/servicios/:id", validarId, actualizarServicio)
routeServicios.delete("/servicios/:id", validarId, borrarServicio)




export default routeServicios