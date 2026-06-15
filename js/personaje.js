const params = new URLSearchParams(window.location.search);

const id = params.get("id");

const detalle = document.getElementById("detalle");

const episodiosContainer = document.getElementById("episodios");

async function cargarPersonaje() {
  const respuesta = await fetch(
    `https://rickandmortyapi.com/api/character/${id}`,
  );

  const personaje = await respuesta.json();

  detalle.innerHTML = `

        <div class="personaje-card">

            <img
                src="${personaje.image}"
                alt="${personaje.name}"
            >

            <div class="info">

                <h2>${personaje.name}</h2>

                <div class="datos">

                    <div class="dato">
                        <span>Estado</span>
                        <strong>${personaje.status}</strong>
                    </div>

                    <div class="dato">
                        <span>Especie</span>
                        <strong>${personaje.species}</strong>
                    </div>

                    <div class="dato">
                        <span>Género</span>
                        <strong>${personaje.gender}</strong>
                    </div>

                    <div class="dato">
                        <span>Origen</span>
                        <strong>${personaje.origin.name}</strong>
                    </div>

                    <div class="dato">
                        <span>Ubicación actual</span>
                        <strong>${personaje.location.name}</strong>
                    </div>

                    <div class="dato">
                        <span>Cantidad de episodios</span>
                        <strong>${personaje.episode.length}</strong>
                    </div>

                </div>

            </div>

        </div>
    `;

  cargarEpisodios(personaje.episode);
}

async function cargarEpisodios(lista) {
  for (const url of lista) {
    const respuesta = await fetch(url);

    const episodio = await respuesta.json();

    episodiosContainer.innerHTML += `

            <div class="episodio">

                <h3>${episodio.name}</h3>

                <p>
                    <strong>Código:</strong>
                    ${episodio.episode}
                </p>

                <p>
                    <strong>Fecha:</strong>
                    ${episodio.air_date}
                </p>

            </div>

        `;
  }
}

cargarPersonaje();
