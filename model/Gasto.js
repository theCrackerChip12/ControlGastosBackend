class Gasto{
    constructor(fecha, descripcion, precio, categoria = 1, costo_unidad = undefined, cantidad_unidad = undefined, unidad = 1){
        this.fecha = fecha,
        this.descripcion = descripcion,
        this.precio = precio,
        this.categoria = categoria,
        this.costo_unidad = costo_unidad,
        this.cantidad_unidad = cantidad_unidad,
        this.unidad = unidad
    }
}