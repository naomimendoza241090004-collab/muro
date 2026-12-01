const express = require("express");
const path = require("path");
const app = express();
app.use(express.static(__dirname));
app.get("/", (pedido, respuesta) => {
  respuesta.sendFile(path.join(__dirname, "codigo.html"));
});
app.get("/recados", (pedido, respuesta) => {
  respuesta.send(["Ana: hola", "Luis: ¿hay tarea?"]);
});
app.listen(3000);