import express from "express";
import usuariosController from "../controllers/usuarios.controller.js";
import { authToken } from "../handlers/token.js";

export const route = express.Router();

/* CRUD básico */
route.post("", usuariosController.crearUsuario);
route.put("", authToken, usuariosController.actualizarUsuario);
route.delete("", authToken, usuariosController.eliminarUsuario);

/* Login y Logout */
route.post("/login", usuariosController.iniciarSesion);
route.delete("/logout", authToken, usuariosController.cerrarSesion);