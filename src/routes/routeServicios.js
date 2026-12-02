/**
 * Router de Express para el recurso servicios.
 * Se monta en la raíz de la aplicación, por lo que las rutas finales son:
 *
 * | Método | Ruta | Middlewares y controlador |
 * | --- | --- | --- |
 * | `GET` | `/servicios` | `obtenerServicios` |
 * | `GET` | `/servicios/:id` | `validarIdServicio` → `obtenerServiciosPorId` |
 * | `POST` | `/servicios` | `validarServicio` → `crearServicio` |
 * | `PUT` | `/servicios/:id` | `validarActualizacionServicio` → `actualizarServicio` |
 * | `DELETE` | `/servicios/:id` | `validarIdServicio` → `borrarServicio` |
 *
 * @module routes/routeServicios
 * @requires express
 * @requires ../controllers/controllerServicios
 * @requires ../middlewares/servicioValidators
 */

import express from "express";
import {
    actualizarServicio,
    borrarServicio,
    crearServicio,
    obtenerServicios,
    obtenerServiciosPorId
} from "../controllers/controllerServicios.js";
import {
    validarActualizacionServicio,
    validarIdServicio,
    validarServicio
} from "../middlewares/servicioValidators.js";

/**
 * Router con las rutas CRUD de servicios.
 * @constant {Object} routeServicios
 */
const routeServicios = express.Router();

routeServicios.get("/servicios", obtenerServicios);

routeServicios.get(
    "/servicios/:id",
    validarIdServicio,
    obtenerServiciosPorId
);

routeServicios.post(
    "/servicios",
    validarServicio,
    crearServicio
);

routeServicios.put(
    "/servicios/:id",
    validarActualizacionServicio,
    actualizarServicio
);

routeServicios.delete(
    "/servicios/:id",
    validarIdServicio,
    borrarServicio
);

export default routeServicios;
