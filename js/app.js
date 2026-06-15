const contenedor = document.getElementById("contenedor-personajes");
const txtNombre = document.getElementById("txtNombre");
const estado = document.getElementById("estado");
const btnBuscar = document.getElementById("btnBuscar");

btnBuscar.addEventListener("click", cargarPersonajes);

window.addEventListener("DOMContentLoaded", cargarPersonajes);

async function cargarPersonajes() {
  let url = "https://rickandmortyapi.com/api/character";

  const parametros = [];

  if (txtNombre.value.trim() !== "") {
    parametros.push(`name=${txtNombre.value.trim()}`);
  }

  if (estado.value !== "") {
    parametros.push(`status=${estado.value}`);
  }

  if (parametros.length > 0) {
    url += "?" + parametros.join("&");
  }

  try {
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error("Error API");
    }

    const datos = await respuesta.json();

    contenedor.innerHTML = "";

    datos.results.forEach((personaje) => {
      contenedor.innerHTML += `
                <div class="tarjeta">

                    <img src="${personaje.image}">

                    <div class="info">

                        <h3>${personaje.name}</h3>

                        <p>Estado: <strong>${personaje.status}</strong></p>

                        <p>Especie: <strong>${personaje.species}</strong></p>

                        <p>Género: <strong>${personaje.gender}</strong></p>

                        <p>Origen: <strong>${personaje.origin.name}</strong></p>

                        <a
                            class="btn-detalle"
                            href="./html/personaje.html?id=${personaje.id}">
                            Ver detalle
                        </a>

                    </div>

                </div>
            `;
    });
  } catch (error) {
    console.error(error);

    contenedor.innerHTML = `
            <h2 style="color:white">
                No se encontraron personajes
            </h2>
        `;
  }
}
