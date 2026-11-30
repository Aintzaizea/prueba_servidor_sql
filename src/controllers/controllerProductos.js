import { productoModels } from "../models/productoModels.js";

export const obtenerProductos = async (req, resp) => { 
    try {
        const productos = await productoModels.encontrarProductos();

        resp.status(200).json({
            ok: true,
            productos
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

export const obtenerProductosPorId = async (req, resp) => {
    try {
        const { id } = req.params;

        const producto = await productoModels.encontrarProductosPorId(id);

        if (!producto) {
            return resp.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            });
        }

        resp.status(200).json({
            ok: true,
            producto
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

export const crearProducto = async (req, resp) => {
    try {
        const { nombre, descripcion } = req.body;

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre y la descripción son obligatorios"
            });
        }

        const producto = await productoModels.crearUnProducto(nombre, descripcion);

        resp.status(201).json({
            ok: true,
            producto
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

export const editarProducto = async (req, resp) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre y la descripción son obligatorios"
            });
        }

        const producto = await productoModels.updatearProducto(id, nombre, descripcion);

        if (!producto) {
            return resp.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            });
        }

        resp.status(200).json({
            ok: true,
            producto
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

export const borrarProducto = async (req, resp) => {
    try {
        const { id } = req.params;
        const producto = await productoModels.eliminarProducto(id);

        if (!producto) {
            return resp.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            });
        }
        resp.status(200).json({
            ok: true,
            msg: "Producto eliminado",
            producto
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};