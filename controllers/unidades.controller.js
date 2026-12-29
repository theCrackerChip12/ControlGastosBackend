import unidadesModel from "../models/unidades.model.js";

class UnidadesController {
  async listarUnidades(req, res) {
    try {
      const data = await unidadesModel.listar();
      return res.json({
        mensaje: "Unidades obtenidas",
        datos: data,
      });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error al obtener las unidades",
      });
    }
  }
}

export default new UnidadesController();
