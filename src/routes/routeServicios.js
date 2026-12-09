/**
 * Router de Express para el recurso servicios.
 * Se monta en la raíz de la aplicación, por lo que las rutas finales son:
 *
 * | Método | Ruta | Middlewares y controlador |
 * | --- | --- | --- |
 * | `GET` | `/servicios` | `obtenerServicios` |
 * | `GET` | `/servicios/:id` | `validarIdServicio` → `obtenerServiciosPorId` |
 * | `POST` | `/servicios` | `verificarToken` → `verificarRol("admin")` → `validarServicio` → `crearServicio` |
 * | `PUT` | `/servicios/:id` | `verificarToken` → `verificarRol("admin")` → `validarActualizacionServicio` → `actualizarServicio` |
 * | `DELETE` | `/servicios/:id` | `verificarToken` → `verificarRol("admin")` → `validarIdServicio` → `borrarServicio` |
 *
 * Las lecturas son públicas; las escrituras requieren sesión de administrador.
 *
 * @module routes/routeServicios
 * @requires express
 * @requires ../controllers/controllerServicios
 * @requires ../middlewares/servicioValidators
 * @requires ../middlewares/authMiddleware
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
import { verificarRol, verificarToken } from "../middlewares/authMiddleware.js";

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
    verificarToken,
    verificarRol("admin"),
    validarServicio,
    crearServicio
);

routeServicios.put(
    "/servicios/:id",
    verificarToken,
    verificarRol("admin"),
    validarActualizacionServicio,
    actualizarServicio
);

routeServicios.delete(
    "/servicios/:id",
    verificarToken,
    verificarRol("admin"),
    validarIdServicio,
    borrarServicio
);

export default routeServicios;
