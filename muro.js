let boton = document.querySelector("button");
let lista = document.querySelector("ul");
boton.addEventListener("click", () => {
  let texto = prompt("Escribe tu recado");
  if (texto && texto.trim() !== "") {
    let nuevoRecado = document.createElement("li");
    nuevoRecado.textContent = texto;
    lista.appendChild(nuevoRecado);
  }
});