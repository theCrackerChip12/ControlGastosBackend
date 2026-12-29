import gastosModel from "../models/gastos.model.js";

class GastoController {
  async listarGastosUsuario(req, res) {
    const idUsuario = req.user.sub;
    try {
      const data = await gastosModel.obtenerGastos(idUsuario);
      return res.json({
        mensaje: "Datos obtenidos",
        datos: data,
      });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error al obtener tus registros",
      });
    }
  }
  async registrar(req, res) {
    const { registros } = req.body;
    try {
      gastosModel.insertarGastoTotal(registros);
      return res.json({
        mensaje: "Datos almacenados correctamente",
      });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error al registrar todos los datos",
      });
    }
  }
}

export default new GastoController();
