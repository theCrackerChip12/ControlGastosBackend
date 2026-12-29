import express from "express";
import gastosController from "../controllers/gastos.controller.js";
import { authToken } from "../handlers/token.js";

export const route = express.Router();

route.get("", authToken, gastosController.listarGastosUsuario);
route.post("", authToken, gastosController.registrar);
route.put("", authToken, gastosController.actualizar);
route.delete("/:id", authToken, gastosController.eliminar);
