import { pool } from "../config/db.js";

class UnidadesModel {
  async listar() {
    try {
      const sql = "SELECT * FROM unidades";
      const {rows} = await pool.query(sql);
      return rows;
    } catch (e) {
      throw e;
    }
  }
}

export default new UnidadesModel();
