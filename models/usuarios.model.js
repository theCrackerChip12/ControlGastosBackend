import { pool } from "../config/db.js";
import bcrypt from "bcryptjs";

class UsuarioModel {
  static async listarUsuarioCorreo(correo) {
    try {
      const sql =
        "SELECT id_usuario, nombre, correo, contrasenia FROM usuario WHERE correo = $1";
      const valores = [correo];
      const { rows } = await pool.query(sql, valores);
      if (!rows.length) return [];
      return rows;
    } catch (e) {
      throw e;
    }
  }
  async crear(usuario) {
    try {
      const usuario_contra_hash = await bcrypt.hash(usuario.contrasenia, 12);
      const sql =
        "INSERT INTO usuario (nombre, correo, contrasenia) VALUES ($1, $2, $3)";
      const valores = [usuario.nombre, usuario.correo, usuario_contra_hash];
      await pool.query(sql, valores);
      return true;
    } catch (e) {
      throw e;
    }
  }
  async actualizar(usuario, id) {
    try {
      const usuario_contra_hash = await bcrypt.hash(usuario.contrasenia, 12);
      const sql =
        "UPDATE usuario SET nombre = $1, correo = $2, contrasenia = $3 WHERE id_usuario = $4";
      const valores = [usuario.nombre, usuario.correo, usuario_contra_hash, id];
      const { rowCount } = await pool.query(sql, valores);
      if (!rowCount) {
        return false;
      }
      return true;
    } catch (e) {
      throw e;
    }
  }
  async eliminar(id) {
    try {
      const sql = "DELETE FROM usuario WHERE id_usuario = $1";
      const valores = [id];
      const { rowCount } = await pool.query(sql, valores);
      if (!rowCount) {
        return false;
      }
      return true;
    } catch (e) {
      throw e;
    }
  }
  async iniciarSesion(correo, contrasenia) {
    try {
      const respuesta = await UsuarioModel.listarUsuarioCorreo(correo);
      if (!respuesta.length) return false;
      const coincidencia = await bcrypt.compare(
        contrasenia,
        respuesta[0].contrasenia,
      );
      if (!coincidencia) return false;
      const usuario = respuesta[0];
      delete usuario.contrasenia;
      return usuario;
    } catch (e) {
      throw e;
    }
  }
}

export default new UsuarioModel();
