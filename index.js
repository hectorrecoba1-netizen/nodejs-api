import express from 'express';
import fs from "fs";
//creando el objeto de la app
const app = express();
//Generando las funciones para la lectura de datos tipo Json
//Funcion para la lectura de datos tipo json
const readData = () =>{
  try{
      const data = fs.readFileSync("./db.json");
      return JSON.parse(data);
  }catch(error){
    console.log(error);
  }
};
//Funcion para la escritura de datos
const writeData = (data) =>{
  try{
      fs.writeFileSync("./db.json",JSON.stringify(data));
  } catch (error){
    console.log(error);
  }
}
//Definiendo una ruta y estableciendo funciones de middleware
app.get("/", (req, res) => {
  res.send("Bienvenido a mi primera API con NodeJS - Ing de Software con IA ")
});
//Endpoint para mostrar los datos
app.get("/books" , (req, res) =>{
  const data = readData();
  res.json(data.books);
})
//estableciendo el puerto de escucha
app.listen(3000,() =>{
  console.log('El servidor esta escuchando en el puerto 3000');
});