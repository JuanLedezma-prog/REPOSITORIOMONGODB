const conectarDB = require("./database");
const { ObjectId } = require("mongodb");
//actualizamos el producto
async function actualizarProducto(id, nuevosDatos){
    const db = await conectarDB();
    const collection = db.collection("productos");
    const resultado = await collection.updateOne(
        {_id: new ObjectId(id)},
        {$set: nuevosDatos}
    );
    if (resultado.matchedCount === 0) {
        console.log("no se encontro el producto");
    } else {
        console.log('Producto actualizado correctamente');
    }
}
actualizarProducto("69a63d988373151f364697d4",{nombre: "Banana", precio: 2500, categoria: "Frutas", stock: 40});