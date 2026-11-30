import { servicioModels } from "../models/servicioModels.js"

export const obtenerServicios = async (req, resp) => { //funciona correctamente
    try {
        const servicios = await servicioModels.encontrarServicios();

        resp.status(200).json({
            ok: true,
            servicios
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

export const obtenerServiciosPorId = async (req, resp) => {
    try {
        const { id } = req.params;
       
        const servicio = await servicioModels.encontrarServiciosPorId(id);

        if (!servicio) {
            return resp.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            });
        }
       
        resp.status(200).json({
            ok: true,
            servicio
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

export const crearServicio = async (req, resp) => {
    try {
        const { nombre, descripcion } = req.body;

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre y la descripción son obligatorios"
            });
        }

        const servicio = await servicioModels.crearUnServicio(nombre, descripcion);

        resp.status(201).json({
            ok: true,
            servicio
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

export const actualizarServicio = async (req, resp) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre y la descripción son obligatorios"
            });
        }

        const servicio = await servicioModels.updatearServicio(id, nombre, descripcion); // el modelo recibe (id, nombre, descripcion) en orden por $

        if (!servicio) {
            return resp.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            });
        }
       
        resp.status(200).json({
            ok: true,
            servicio
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,   
            msg: "Error de servidor"
        });
    }
};

export const borrarServicio = async (req, resp) => {
    try {
        const { id } = req.params;
        const servicio = await servicioModels.eliminarServicio(id);

        if (!servicio) {
            return resp.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            });
        }
        resp.status(200).json({
            ok: true,
            msg: "Servicio eliminado",
            servicio
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};