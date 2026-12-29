import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

/* Rutas */
import { route as UsuarioRoute } from "./routes/usuarios.route.js";
import { route as GastosRoute } from "./routes/gastos.route.js";
import { route as CategoriaRoute } from "./routes/categorias.route.js";
import { route as UnidadesRoute } from "./routes/unidades.route.js";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: ["https://control-gastos-frontend-ivory.vercel.app/", "https://control-gastos-frontend-ivory.vercel.app"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
app.use(cookieParser());

try {
  const PUERTO = process.env.PORT;
  const DIRECCION = process.env.RUTA;

  app.set("trust proxy", 1);

  app.use("/usuario", UsuarioRoute);
  app.use("/gastos", GastosRoute);
  app.use("/categorias", CategoriaRoute);
  app.use("/unidades", UnidadesRoute);

  app.listen(PUERTO, () => {
    console.log(`Escuchando en ${DIRECCION}`);
  });
} catch (e) {
  console.log(e.message);
}
