import express from "express";
import { authToken } from "../handlers/token.js";
import unidadesController from "../controllers/unidades.controller.js";

export const route = express.Router();

route.get("", authToken, unidadesController.listarUnidades);