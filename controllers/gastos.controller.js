import gastosModel from "../models/gastos.model.js";

class GastoController {
  async listarGastosUsuario(req, res) {
    try {
      const idUsuario = req.user.sub;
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
    try {
      const { registros } = req.body;
      const idUsuario = req.user.sub;
      if (registros.length <= 0)
        return res.status(400).json({
          mensaje: "Debes ingresar al menos un gasto",
        });
      await gastosModel.insertarGasto(idUsuario, registros);
      return res.json({
        mensaje: "Datos almacenados correctamente",
      });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error al registrar todos los datos",
      });
    }
  }

  async eliminar(req, res) {
    try {
      const idGasto = req.params.id;
      const idUsuario = req.user.sub;
      const respuesta = await gastosModel.eliminarGasto(idUsuario, idGasto);
      if(!respuesta) return res.status(405).json({
        mensaje:"No fue posible eliminar el registro"
      })
      return res.json({
        mensaje: "Registro eliminado",
      });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error al registrar todos los datos",
      });
    }
  }

  async actualizar(req, res) {
    try {
      const {
        fecha,
        descripcion,
        precio,
        fecha_vencimiento,
        id_gasto,
        costo_unidad,
        cantidad_unidad,
        id_unidad,
        id_categoria,
      } = req.body;
      const idUsuario = req.user.sub;
      if (!fecha || !descripcion || !precio || !id_gasto)
        return res.status(400).json({
          mensaje:
            "Se deben ingresar todos los campos mínimos: fecha, descripción y precio",
        });
      if (costo_unidad || cantidad_unidad) {
        if (!costo_unidad && !cantidad_unidad)
          return res.status(400).json({
            mensaje:
              "Se debe ingresar la cantidad de unidades y el costo por unidad",
          });
      }
      await gastosModel.actualizarGasto(idUsuario, {
        fecha,
        descripcion,
        precio,
        fecha_vencimiento,
        id_gasto,
        costo_unidad,
        cantidad_unidad,
        id_unidad,
        id_categoria,
      });
      return res.json({
        mensaje: "Datos actualizados correctamente",
      });
    } catch (e) {
      return res.status(500).json({
        mensaje: "Hubo un error al registrar todos los datos",
      });
    }
  }
}

export default new GastoController();
