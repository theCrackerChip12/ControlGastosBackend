import { pool } from "../config/db.js";

class CategoriaModel {
  async listar() {
    try {
      const sql = "SELECT * FROM categorias";
      const {rows} = await pool.query(sql);
      return rows;
    } catch (e) {
      throw e;
    }
  }
}

export default new CategoriaModel();
