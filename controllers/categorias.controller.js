import categoriasModel from "../models/categorias.model.js";

class CategoriaController {
  async listarCategorias(req, res) {
    try {
      const data = await categoriasModel.listar();
      return res.json({
        mensaje: "Categorias obtenidas",
        datos: data,
      });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error al obtener las categorias",
      });
    }
  }
}

export default new CategoriaController();
