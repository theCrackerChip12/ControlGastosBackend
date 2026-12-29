import { Usuario } from "../model/Usuario.js";
import usuariosModel from "../models/usuarios.model.js";
import { getToken } from "../handlers/token.js";

class UsuarioController {
  async crearUsuario(req, res) {
    try {
      const { nombre, correo, contrasenia } = req.body;
      const usuario = new Usuario(nombre, correo, contrasenia);
      if (!contrasenia.trim() || !correo.trim() || !nombre.trim())
        return res.status(400).json({
          mensaje:
            "Debe ingresar todas sus credenciales (nombre, correo y contraseña)",
        });
      const peticion = await usuariosModel.crear(usuario);
      if (peticion) {
        return res.status(201).json({
          mensaje: "Usuario creado correctamente",
          datos: {
            nombre,
            correo,
          },
        });
      }
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error al crear el usuario",
      });
    }
  }
  async actualizarUsuario(req, res) {
    try {
      const { nombre, correo, contrasenia } = req.body;
      if (!contrasenia.trim() || !correo.trim() || !nombre.trim())
        return res.status(400).json({
          mensaje:
            "Debe ingresar todas sus credenciales (nombre, correo y contraseña)",
        });
      const id = req.user.sub;
      const usuario = new Usuario(nombre, correo, contrasenia);
      const peticion = await usuariosModel.actualizar(usuario, id);
      if (peticion) {
        return res.status(200).json({
          mensaje: "Usuario actualizado correctamente",
          datos: {
            nombre,
            correo,
          },
        });
      }
      return res.status(400).json({
        mensaje: "No se pudo actualizar los datos del usuario",
        datos: {
          nombre,
          correo,
        },
      });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error",
      });
    }
  }
  async eliminarUsuario(req, res) {
    try {
      const id = req.user.sub;
      const peticion = await usuariosModel.eliminar(id);
      if (peticion) {
        return res.status(200).json({
          mensaje: "Usuario eliminado exitosamente",
        });
      }
      return res.status(400).json({
        mensaje: "Usuario no encontrado",
      });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error",
      });
    }
  }
  async iniciarSesion(req, res) {
    try {
      const { correo, contrasenia } = req.body;
      if (!contrasenia.trim() || !correo.trim())
        return res.status(400).json({
          mensaje: "Debe ingresar todas sus credenciales (correo y contraseña)",
        });
      const respuesta = await usuariosModel.iniciarSesion(correo, contrasenia);
      if (!respuesta)
        return res.status(400).json({
          mensaje: "Credenciales incorrectas",
        });
      const token = getToken(
        respuesta.id_usuario,
        respuesta.nombre,
        respuesta.correo,
      );

      const isProd = process.env.NODE_ENV === "production";

      return res
        .cookie(process.env.COOKIE_NAME, token, {
          httpOnly: true,
          sameSite: isProd ? "none" : "lax",
          secure: isProd,
          path: "/",
          maxAge: 60 * 60 * 1000,
        })
        .json({
          mensaje: "Inicio de sesión correcto",
        });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error",
      });
    }
  }

  async cerrarSesion(req, res) {
    try {
      res.clearCookie(process.env.COOKIE_NAME);
      return res.status(200).json({ mensaje: "Sesión cerrada" });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error",
      });
    }
  }
}

export default new UsuarioController();
