import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

/* Rutas */
import { route as UsuarioRoute } from "./routes/usuarios.route.js";
import { route as GastosRoute } from "./routes/gastos.route.js";

const app = express();
app.use(express.json());
app.use(
  cors({
    allowedHeaders: "*",
  }),
);
app.use(cookieParser());

try {
  const PUERTO = process.env.PORT;
  const DIRECCION = process.env.RUTA;

  app.use("/usuario", UsuarioRoute);
  app.use("/gastos", GastosRoute);

  app.listen(PUERTO, () => {
    console.log(`Escuchando en ${DIRECCION}`);
  });
} catch (e) {}
