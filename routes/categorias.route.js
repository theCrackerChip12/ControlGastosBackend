import express from "express";
import { authToken } from "../handlers/token.js";
import categoriasController from "../controllers/categorias.controller.js";

export const route = express.Router();

route.get("", authToken, categoriasController.listarCategorias);