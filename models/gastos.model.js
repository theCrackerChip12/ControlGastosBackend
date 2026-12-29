import { pool } from "../config/db.js";

class GastosModel {
  async obtenerGastos(idUsuario) {
    try {
      const sql = `SELECT gasto.id_gasto, gasto.fecha, gasto.descripcion, gasto.precio, gasto.fecha_vencimiento, gasto_unidad.costo_unidad, gasto_unidad.cantidad_unidad 
      FROM gasto
      LEFT JOIN gasto_unidad ON gasto.id_gasto = gasto_unidad.id_gasto
      WHERE gasto.id_usuario = $1
      ORDER BY gasto.fecha DESC`;
      const valores = [idUsuario];
      const gastos = (await pool.query(sql, valores)).rows;
      return gastos;
    } catch (e) {
      throw e;
    }
  }
  async actualizarGasto(idUsuario, registroActualizado) {
    try {
      const sql =
        "UPDATE gasto SET fecha = $1, descripcion = $2, precio = $3, fecha_vencimiento = $4, id_categoria = $5 WHERE id_gasto = $6 AND id_usuario = $7";
      const valores = [
        registroActualizado.fecha,
        registroActualizado.descripcion,
        registroActualizado.precio,
        registroActualizado.fecha_vencimiento,
        registroActualizado.id_categoria,
        registroActualizado.id_gasto,
        idUsuario,
      ];
      const { rowCount } = await pool.query(sql, valores);
      if (!rowCount) return false;
      if (
        registroActualizado.costo_unidad &&
        registroActualizado.cantidad_unidad
      ) {
        const sql =
          "UPDATE gasto_unidad SET costo_unidad = $1, cantidad_unidad = $2, id_unidad = $3 WHERE id_gasto = $4";
        const valores = [
          registroActualizado.costo_unidad,
          registroActualizado.cantidad_unidad,
          registroActualizado.id_unidad,
          registroActualizado.id_gasto,
        ];
        const { rowCount } = await pool.query(sql, valores);
        if (!rowCount) return false;

        const sqlUpdatePrecio =
          "UPDATE gasto SET precio = gasto_unidad.costo_unidad * gasto_unidad.cantidad_unidad WHERE id_gasto = $1";
        const valoresUpdatePrecio = [registroActualizado.id_gasto];
        const actualizacion = (
          await pool.query(sqlUpdatePrecio, valoresUpdatePrecio)
        ).rowCount;
        if (!actualizacion) return false;
      }
      return true;
    } catch (e) {
      throw e;
    }
  }

  async eliminarGasto(idUsuario, idGasto) {
    try {
      const sql = `DELETE FROM gasto WHERE id_gasto = $1 AND id_usuario = $2`;
      const valores = [idGasto, idUsuario];
      const {rows} = await pool.query(sql, valores);
      return rows;
    } catch (e) {
      throw e;
    }
  }

  async insertarGasto(idUsuario, registros) {
    try {
      const sql =
        "INSERT INTO gasto (fecha, descripcion, precio, fecha_vencimiento, id_usuario, id_categoria) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id_gasto";
      for (const registro of registros) {
        const valores = [
          registro.fecha,
          registro.descripcion,
          registro.precio,
          registro.fecha_vencimiento,
          idUsuario,
          registro.id_categoria
        ];
        const { rows } = await pool.query(sql, valores);
        if (registro.costo_unidad || registro.cantidad_unidad) {
          await GastosModel.insertarGastoUnidad(rows[0].id_gasto, registro);
        }
      }
    } catch (e) {
      throw e;
    }
  }

  static async insertarGastoUnidad(idGasto, registro) {
    try {
      const sql =
        "INSERT INTO gasto_unidad (costo_unidad, cantidad_unidad, id_gasto, id_unidad) VALUES ($1, $2, $3, $4)";
      const valores = [
        registro.costo_unidad,
        registro.cantidad_unidad,
        idGasto,
        registro.id_unidad
      ];
      await pool.query(sql, valores);
    } catch (e) {
      throw e;
    }
  }
}

export default new GastosModel();
