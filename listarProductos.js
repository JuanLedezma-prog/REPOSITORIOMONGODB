const conectarDB = require("./database");
async function listarProductos(){
    const db =await conectarDB();
    const collection = db.collection("productos");
    const productos = await collection.find().toArray();
    console.log("lista de productos:");
    console.log(productos);
}
listarProductos();