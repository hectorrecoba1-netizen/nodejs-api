import express from 'express';
//creando el objeto de la app
const app = express();
//Definiendo una ruta y estableciendo funciones de middleware
app.get("/", (req, res) => {
  res.send("Bienvenido a mi primera API con NodeJS - Ing de Software con IA ")
});
//estableciendo el puerto de escucha
app.listen(3000,() =>{
  console.log('El servidor esta escuchando en el puerto 3000');
});