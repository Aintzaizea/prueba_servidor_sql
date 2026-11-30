import express from "express"
import helmet from "helmet";
import routeServicios from "./routes/routeServicios.js";
import routeProductos from "./routes/routeProductos.js";
import "dotenv/config.js"
// import { pgConnect } from "./config/pgConnect.js"

const app = express();
const port = process.env.PORT || 3001;

// pgConnect()
//     .then ((resp) => {
//         console.log("Base de datos conectada")
//     })
//     .catch((error) => {
//         console.error("No se pudo conectar a la base de datos:", error.message)
//     })

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(helmet());
app.use ("/", routeServicios)
app.use("/", routeProductos)


app.listen(port, () =>  {
    console.log(`Recibiendo llamada de ${port}`)
});