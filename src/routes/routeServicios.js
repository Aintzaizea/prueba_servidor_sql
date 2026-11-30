import express from "express"
import {actualizarServicio, borrarServicio, crearServicio, obtenerServicios, obtenerServiciosPorId} from "../controllers/controllerServicios.js";
const routeServicios = express.Router();

routeServicios.get("/servicios", obtenerServicios) 
routeServicios.get("/servicios/:id", obtenerServiciosPorId)
routeServicios.post("/servicios", crearServicio)
routeServicios.put("/servicios/:id", actualizarServicio)
routeServicios.delete("/servicios/:id", borrarServicio)




export default routeServicios