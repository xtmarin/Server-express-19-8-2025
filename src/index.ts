import express from "express";
const app = express();
const PORT = 3001
app.use (express.json()); //middelware
app.get ("/", (req, res) => {
  res.send("Servidor funcionando correcta mente");
})
app.listen (PORT, () =>{
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
})
