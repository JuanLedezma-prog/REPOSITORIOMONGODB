const {MongoClient} = require('mongodb');
//URL de la conexion local
const url = 'mongodb://localhost:27017';
//Nombre de la base de datos
const dbName = 'crud_productos';

//creamos el cliente de MongoDB
const product = new MongoClient(url);

//funcion para conectar a la base de datos
async function conectarDB(){
    try{
        await product.connect();
        console.log('base de datos conectada correctamente');
        return product.db(dbName);
    }catch(error){
        console.log('error al conectar a la base de datos', error);
    }
}
module.exports = conectarDB;