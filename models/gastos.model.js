import { pool } from "../config/db.js";

class GastosModel {
  async obtenerGastos(idUsuario) {
    try {
      const sql = `SELECT gasto_total.fecha, gasto_total.total, gasto.fecha, gasto.descripcion, gasto.precio, gasto.fecha_vencimiento, gasto_unidad.costo_unidad, gasto_unidad.cantidad_unidad 
FROM gasto_total 
LEFT JOIN gasto ON gasto_total.id_gasto_total = gasto.id_gasto_total
LEFT JOIN gasto_unidad ON gasto.id_gasto = gasto_unidad.id_gasto
WHERE gasto_total.id_usuario = ?
ORDER BY gasto_total.fecha DESC`;
      const valores = [idUsuario];
      const [result] = await pool.query(sql, valores);
      return result;
    } catch (e) {
      throw e;
    }
  }
  async insertarGastoTotal(registros) {
    try {
      const mapaFechas = new Map();
      registros.forEach((registro) => {
        if (!mapaFechas.has(registro.fecha)) {
          mapaFechas.set(registro.fecha, registro.precio);
        } else {
          let valoresAnteriores = mapaFechas.get(registro.fecha);
          mapaFechas.set(
            registro.fecha,
            (valoresAnteriores += registro.precio),
          );
        }
      });

      const mapaFechasObjetos = new Map();
      registros.forEach((registro) => {
        if (!mapaFechasObjetos.has(registro.fecha)) {
          mapaFechasObjetos.set(registro.fecha, [registro]);
        } else {
          let valoresAnteriores = mapaFechasObjetos.get(registro.fecha);
          mapaFechasObjetos.set(registro.fecha, [
            ...valoresAnteriores,
            registro,
          ]);
        }
      });

      const sql =
        "INSERT INTO gasto_total (fecha, total, id_usuario) VALUES (?, ?, ?)";
      const sqlUpdate =
        "UPDATE gasto_total SET total = ? WHERE id_gasto_total = ?";
      let idGastoTotalObtenido;
      for (const [clave, valor] of mapaFechas) {
        const historial = await GastosModel.obtenerRegistroPorFecha(clave, 3);
        if (historial.length > 0) {
          const { id_gasto_total, total } = historial[0];
          const valorAct = parseFloat(total) + valor;
          const valores = [valorAct, id_gasto_total];
          idGastoTotalObtenido = id_gasto_total;
          await pool.query(sqlUpdate, valores);
        } else {
          const valores = [clave, valor, 3];
          const [result] = await pool.query(sql, valores);
          idGastoTotalObtenido = result.insertId;
        }
        await GastosModel.insertarGasto(
          idGastoTotalObtenido,
          mapaFechasObjetos.get(clave),
        );
      }
    } catch (e) {
      throw e;
    }
  }

  static async insertarGasto(idGastoTotal, registros) {
    try {
      const sql =
        "INSERT INTO gasto (fecha, descripcion, precio, id_gasto_total, id_categoria) VALUES (?, ?, ?, ?, 1)";
      for (const valor of registros) {
        const valores = [
          valor.fecha,
          valor.descripcion,
          valor.precio,
          idGastoTotal,
        ];
        const [result] = await pool.query(sql, valores);
        if (valor.costo_unidad || valor.cantidad_unidad) {
          await GastosModel.insertarGastoUnidad(result.insertId, valor);
        }
      }
    } catch (e) {
      throw e;
    }
  }

  static async insertarGastoUnidad(idGasto, registro) {
    try {
      const sql =
        "INSERT INTO gasto_unidad (costo_unidad, cantidad_unidad, id_gasto, id_unidad) VALUES (?, ?, ?, 1)";
      const valores = [
        registro.costo_unidad,
        registro.cantidad_unidad,
        idGasto,
      ];
      const [result] = await pool.query(sql, valores);
    } catch (e) {
      throw e;
    }
  }

  static async obtenerRegistroPorFecha(fecha, id_usuario) {
    try {
      const sql =
        "SELECT id_gasto_total, total FROM gasto_total WHERE fecha = ? AND id_usuario = ?";
      const valores = [fecha, id_usuario];
      const [result] = await pool.query(sql, valores);
      return result;
    } catch (e) {
      throw e;
    }
  }
}

export default new GastosModel();
