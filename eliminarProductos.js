const e = require("express");
const conectarDB = require("./database");
const { ObjectId } = require("mongodb");
//eliminar producto
async function eliminarProducto(id){
    const db = await conectarDB();
    const collection = db.collection("productos");
    const resultado = await collection.deleteOne({
        _id: new ObjectId(id)
    });
    if (resultado.deletedCount === 0) {
        console.log("no se encontro el producto a eliminar");
    } else {
        console.log('Producto eliminado correctamente');
    }
}
eliminarProducto();