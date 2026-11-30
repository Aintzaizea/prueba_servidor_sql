import express from "express"
const routeProductos = express.Router();
import { borrarProducto, crearProducto, editarProducto, obtenerProductos, obtenerProductosPorId } from "../controllers/controllerProductos.js";

routeProductos.get("/productos", obtenerProductos) 
routeProductos.get("/productos/:id", obtenerProductosPorId)
routeProductos.post("/productos", crearProducto)
routeProductos.put("/productos/:id", editarProducto)
routeProductos.delete("/productos/:id", borrarProducto)


export default routeProductos