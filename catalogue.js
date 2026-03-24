const socket = io("http://localhost:5000");

async function loadCatalogue() {
  const res = await fetch("http://localhost:5000/api/products");
  const data = await res.json();
  catalogue.innerHTML = data.map(p =>
    `<div>${p.name} - ${p.price} MAD</div>`
  ).join("");
}

socket.on("updateProducts", loadCatalogue);
loadCatalogue();
