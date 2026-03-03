const conectarDB = require("./database");
//funcion para obtener todos los usuarios
async function crearProducto(){
    const productos = [
        { nombre: 'Manzana', precio: 2000, categoria: 'Frutas', stock: 50 },
        { nombre: 'Pera', precio: 3000, categoria: 'Frutas', stock: 30 },
        { nombre: 'Zanahoria', precio: 1500, categoria: 'Verduras', stock: 100 }
    ];

    const db = await conectarDB();
    const collection = db.collection("productos");

    const resultado = await collection.insertMany(productos);
    console.log(`Insertados ${resultado.insertedCount} productos`);
    console.log('IDs:', resultado.insertedIds);
}
crearProducto();