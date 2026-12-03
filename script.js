const API_URL = "https://gamers84-api.jairbalbuena0.workers.dev";

/* ===================================
   NOTIFICACIONES
=================================== */
function notificar(texto) {
  const notificacion = document.getElementById("notificacion");
  if (!notificacion) return;

  notificacion.textContent = texto;
  notificacion.style.display = "block";

  setTimeout(() => {
    notificacion.style.display = "none";
  }, 3000);
}

/* ===================================
   BUSCADOR DE JUEGOS
=================================== */
const buscador = document.getElementById("buscadorJuegos");
if (buscador) {
  buscador.addEventListener("input", function () {
    const texto = this.value.toLowerCase();
    const juegos = document.querySelectorAll(".juego");

    juegos.forEach(function (juego) {
      const nombre = juego.querySelector("h3").textContent.toLowerCase();
      juego.style.display = nombre.includes(texto) ? "block" : "none";
    });
  });
}

/* ===================================
   INFORMACIÓN DE LOS JUEGOS
=================================== */
const juegosInfo = {
  fc: {
    icono: "⚽",
    nombre: "EA SPORTS FC",
    descripcion: "Juego de fútbol donde puedes competir con equipos y jugadores.",
    genero: "Deportes / Fútbol",
    jugadores: "Individual o equipos",
    plataformas: "PC y consolas",
    objetivo: "Ganar partidos y demostrar tus habilidades.",
    popularidad: "⭐ Muy popular en el club"
  },
  fortnite: {
    icono: "🎯",
    nombre: "Fortnite",
    descripcion: "Juego de acción donde puedes competir individualmente o con un equipo.",
    genero: "Acción / Battle Royale",
    jugadores: "Individual o equipos",
    plataformas: "PC, consolas y dispositivos compatibles",
    objetivo: "Competir y conseguir la victoria.",
    popularidad: "🔥 Uno de los favoritos"
  },
  rocket: {
    icono: "🚗",
    nombre: "Rocket League",
    descripcion: "Rocket League combina vehículos y fútbol en partidas llenas de velocidad.",
    genero: "Deportes / Vehículos",
    jugadores: "Individual o equipos",
    plataformas: "PC y consolas",
    objetivo: "Anotar más goles que el equipo contrario.",
    popularidad: "🚀 Muy jugado"
  },
  minecraft: {
    icono: "⛏️",
    nombre: "Minecraft",
    descripcion: "Juego de construcción y exploración para jugar solo o con otras personas.",
    genero: "Aventura / Construcción",
    jugadores: "Individual o multijugador",
    plataformas: "PC, consolas y dispositivos compatibles",
    objetivo: "Explorar, construir y vivir aventuras.",
    popularidad: "🧱 Favorito para jugar con amigos"
  }
};

window.abrirJuego = function (idJuego) {
  const juego = juegosInfo[idJuego];
  const modal = document.getElementById("modalJuego");
  const contenedor = document.getElementById("contenidoJuego");
  if (!juego || !modal || !contenedor) return;

  contenedor.innerHTML = `
    <div class="info-juego">
      <div class="icono-grande">${juego.icono}</div>
      <h2>${juego.nombre}</h2>
      <p class="descripcion-juego">${juego.descripcion}</p>
      <div class="datos-juego">
        <div class="dato"><strong>🎮 Género</strong>${juego.genero}</div>
        <div class="dato"><strong>👥 Jugadores</strong>${juego.jugadores}</div>
        <div class="dato"><strong>🖥️ Plataformas</strong>${juego.plataformas}</div>
        <div class="dato"><strong>🎯 Objetivo</strong>${juego.objetivo}</div>
        <div class="dato"><strong>📈 Popularidad</strong>${juego.popularidad}</div>
      </div>
    </div>
  `;
  modal.style.display = "flex";
};

window.cerrarJuego = function () {
  const modal = document.getElementById("modalJuego");
  if (modal) modal.style.display = "none";
};

window.addEventListener("click", function (event) {
  const modal = document.getElementById("modalJuego");
  if (modal && event.target === modal) {
    window.cerrarJuego();
  }
});

/* ===================================
   COMUNIDAD (MENSAJES)
=================================== */
const formComunidad = document.getElementById("formComunidad");
const listaMensajes = document.getElementById("listaMensajes");

async function cargarMensajes() {
  if (!listaMensajes) return;

  try {
    const res = await fetch(`${API_URL}/api/mensajes`);
    const data = await res.json();
    const mensajes = data.mensajes || [];

    listaMensajes.innerHTML = "";

    if (mensajes.length === 0) {
      listaMensajes.innerHTML = `
        <p class="cargando">Aún no hay mensajes. ¡Sé el primero en publicar!</p>
      `;
      return;
    }

    mensajes.forEach((msg) => {
      const div = document.createElement("div");
      div.className = "mensaje";

      const nombre = document.createElement("h4");
      nombre.textContent = msg.nombre;

      const juego = document.createElement("p");
      juego.className = "juego-mensaje";
      juego.textContent = "🎮 " + msg.juego;

      const texto = document.createElement("p");
      texto.textContent = msg.texto;

      const fechaEl = document.createElement("small");
      fechaEl.textContent = msg.fecha || "";

      div.appendChild(nombre);
      div.appendChild(juego);
      div.appendChild(texto);
      div.appendChild(fechaEl);
      listaMensajes.appendChild(div);
    });
  } catch (error) {
    console.error(error);
    listaMensajes.innerHTML = `<p class="cargando">❌ No se pudieron cargar los mensajes.</p>`;
  }
}

if (formComunidad) {
  formComunidad.addEventListener("submit", async function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const juego = document.getElementById("juego").value;
    const texto = document.getElementById("comentario").value.trim();

    if (!nombre || !juego || !texto) {
      notificar("⚠️ Completa todos los campos");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/mensajes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, juego, texto })
      });

      if (!res.ok) throw new Error("Error al guardar mensaje");

      formComunidad.reset();
      notificar("✅ Mensaje publicado");
      await cargarMensajes();
    } catch (error) {
      console.error(error);
      notificar("❌ Error al publicar");
    }
  });
}

if (listaMensajes) {
  cargarMensajes();
  setInterval(cargarMensajes, 5000);
}

/* ===================================
   TORNEOS: SELECCIÓN, INSCRIPCIÓN Y RANKING
=================================== */
window.seleccionarEvento = function (nombre) {
  const selectEvento = document.getElementById("eventoSeleccionado");
  const inputNombre = document.getElementById("nombreEvento");
  if (selectEvento) selectEvento.value = nombre;
  if (inputNombre) inputNombre.focus();
  notificar("Evento seleccionado");
};

const formEvento = document.getElementById("formEvento");
if (formEvento) {
  formEvento.addEventListener("submit", async function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombreEvento").value.trim();
    const evento = document.getElementById("eventoSeleccionado").value;
    const grupo = document.getElementById("grupo").value.trim();

    try {
      const res = await fetch(`${API_URL}/api/inscripciones`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, evento, grupo })
      });

      if (!res.ok) throw new Error("Error en inscripción");

      formEvento.reset();
      notificar("Inscripción enviada");
    } catch (error) {
      console.error(error);
      notificar("Error al enviar");
    }
  });
}

const listaRanking = document.getElementById("listaRanking");
const filtroTorneoRanking = document.getElementById("filtroTorneoRanking");
const formRanking = document.getElementById("formRanking");

async function cargarRanking() {
  if (!listaRanking) return;

  const torneo = filtroTorneoRanking ? filtroTorneoRanking.value : "Todos";
  const query = torneo && torneo !== "Todos" ? `?torneo=${encodeURIComponent(torneo)}` : "";

  try {
    const res = await fetch(`${API_URL}/api/ranking${query}`);
    const data = await res.json();
    const filas = data.ranking || [];

    listaRanking.innerHTML = "";

    if (filas.length === 0) {
      listaRanking.innerHTML = `<p class="cargando">Aún no hay puntajes registrados en el ranking.</p>`;
      return;
    }

    filas.forEach((item, index) => {
      const medalla = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`;
      const div = document.createElement("div");
      div.className = "mensaje";

      const titulo = document.createElement("h4");
      titulo.textContent = `${medalla} ${item.jugador} — ${item.puntos} pts`;

      const detalle = document.createElement("p");
      detalle.className = "juego-mensaje";
      detalle.textContent = `🏆 ${item.torneo} | Grupo: ${item.grupo}`;

      div.appendChild(titulo);
      div.appendChild(detalle);
      listaRanking.appendChild(div);
    });
  } catch (error) {
    console.error(error);
    listaRanking.innerHTML = `<p class="cargando"> No se pudo cargar el ranking.</p>`;
  }
}

if (filtroTorneoRanking) {
  filtroTorneoRanking.addEventListener("change", cargarRanking);
}

if (formRanking) {
  formRanking.addEventListener("submit", async function (event) {
    event.preventDefault();

    const jugador = document.getElementById("jugadorRanking").value.trim();
    const torneo = document.getElementById("torneoRanking").value;
    const grupo = document.getElementById("grupoRanking").value.trim();
    const puntos = Number(document.getElementById("puntosRanking").value);

    try {
      const res = await fetch(`${API_URL}/api/ranking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jugador, torneo, grupo, puntos })
      });

      if (!res.ok) throw new Error("Error al guardar ranking");

      formRanking.reset();
      notificar("🏅 Ranking actualizado");
      await cargarRanking();
    } catch (error) {
      console.error(error);
      notificar("❌ Error al actualizar ranking");
    }
  });
}

if (listaRanking) {
  cargarRanking();
}