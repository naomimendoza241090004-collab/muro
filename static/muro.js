let boton = document.querySelector("button");
let lista = document.querySelector("ul");

async function cargarRecados() {
  let respuesta = await fetch("/api/recados/");
  let recados = await respuesta.json();
  lista.innerHTML = "";

  recados.forEach((recado) => {
    let item = document.createElement("li");
    item.innerHTML = `<strong>${recado.autor}:</strong> ${recado.texto} `;

    let btnLike = document.createElement("button");
    btnLike.textContent = `\u2764\uFE0F ${recado.likes}`;
    btnLike.addEventListener("click", async () => {
      let res = await fetch(`/api/recados/${recado.id}/like/`, {
        method: "POST",
      });
      if (res.ok) {
        cargarRecados();
      }
    });

    item.appendChild(btnLike);
    lista.appendChild(item);
  });
}

boton.addEventListener("click", async () => {
  let autor = prompt("\u00BFQui\u00E9n escribe el recado?") || "An\u00F3nimo";
  let texto = prompt("Escribe tu recado");

  if (texto && texto.trim() !== "") {
    let res = await fetch("/api/recados/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ autor: autor, texto: texto }),
    });

    if (res.ok) {
      cargarRecados();
    } else {
      alert("El recado no es v\u00E1lido (revisa que no est\u00E9 vac\u00EDo ni pase de 280 caracteres).");
    }
  }
});

cargarRecados();
