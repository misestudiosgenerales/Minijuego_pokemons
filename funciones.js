const botonesEquipo = document.querySelectorAll(".mini-pokemon");

let indiceJugadorActivo = 0;
let indiceEnemigoActivo = 0;
let juegoTerminado = false;

const mensajes = document.getElementById("mensajes");
const botonAtacar = document.getElementById("boton-atacar");

let pokemonsJugador = [
  { nombre: "Pikachu", nivel: 15, tipo: "Eléctrico", ps: 40, psMax: 40 },
  { nombre: "Jigglypuff", nivel: 13, tipo: "Normal/Hada", ps: 55, psMax: 55 },
  { nombre: "Clefairy", nivel: 14, tipo: "Hada", ps: 50, psMax: 50 },
];

let pokemonsEnemigo = [
  { nombre: "Bulbasaur", nivel: 12, tipo: "Planta/Veneno", ps: 35, psMax: 35 },
  { nombre: "Charmander", nivel: 14, tipo: "Fuego", ps: 39, psMax: 39 },
  { nombre: "Squirtle", nivel: 13, tipo: "Agua", ps: 44, psMax: 44 },
];

// --- CAMBIO DE POKÉMON AL PULSAR LOS MINI-ICONOS ---
botonesEquipo.forEach((boton) => {
  boton.addEventListener("click", () => {
    const destino = boton.dataset.destino;
    const indice = parseInt(boton.dataset.indice);
    const nuevaImagen = boton.dataset.imagen;

    if (destino === "jugador") {
      if (pokemonsJugador[indice].ps <= 0) {
        mensajes.textContent = "Ese pokémon está debilitado.";
        return;
      }
      indiceJugadorActivo = indice;

      const imagenGrandeJugador = document.getElementById("jugador-activo");
      imagenGrandeJugador.src = nuevaImagen;

      const grupo = boton.parentElement.querySelectorAll(".mini-pokemon");
      grupo.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");

      actualizarEstado("jugador");
    } else {
      if (pokemonsEnemigo[indice].ps <= 0) {
        mensajes.textContent = "Ese pokémon enemigo está debilitado.";
        return;
      }
      indiceEnemigoActivo = indice;

      const imagenGrandeEnemigo = document.getElementById("enemigo-activo");
      imagenGrandeEnemigo.src = nuevaImagen;

      const grupo = boton.parentElement.querySelectorAll(".mini-pokemon");
      grupo.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");

      actualizarEstado("enemigo");
    }
  });
});

// --- ACTUALIZA NOMBRE / NIVEL / TIPO / PS / BARRA ---
function actualizarEstado(lado) {
  let p;

  if (lado === "jugador") {
    p = pokemonsJugador[indiceJugadorActivo];
    document.getElementById("jugador-nombre").textContent = p.nombre;
    document.getElementById("jugador-nivel").textContent = "Nv" + p.nivel;
    document.getElementById("jugador-tipo").textContent = p.tipo;
    document.getElementById("jugador-ps-texto").textContent =
      p.ps + " / " + p.psMax;
    document.getElementById("ps-jugador").style.width =
      (p.ps / p.psMax) * 100 + "%";
  } else {
    p = pokemonsEnemigo[indiceEnemigoActivo];
    document.getElementById("enemigo-nombre").textContent = p.nombre;
    document.getElementById("enemigo-nivel").textContent = "Nv" + p.nivel;
    document.getElementById("enemigo-tipo").textContent = p.tipo;
    document.getElementById("enemigo-ps-texto").textContent =
      p.ps + " / " + p.psMax;
    document.getElementById("ps-enemigo").style.width =
      (p.ps / p.psMax) * 100 + "%";
  }
}

// --- MARCA MINI-POKÉMON DEBILITADOS ---
function marcarDebilitados() {
  botonesEquipo.forEach((boton) => {
    const destino = boton.dataset.destino;
    const indice = parseInt(boton.dataset.indice);

    if (destino === "jugador") {
      if (pokemonsJugador[indice].ps <= 0) {
        boton.classList.add("debilitado");
        boton.classList.remove("activo");
      }
    } else {
      if (pokemonsEnemigo[indice].ps <= 0) {
        boton.classList.add("debilitado");
        boton.classList.remove("activo");
      }
    }
  });
}

// --- CAMBIO AUTOMÁTICO A OTRO POKÉMON VIVO ---
function cambiarAPokemonVivo(lado) {
  let lista, indiceActivo, selectorBoton, idImagenGrande;

  if (lado === "jugador") {
    lista = pokemonsJugador;
    indiceActivo = indiceJugadorActivo;
    selectorBoton = '.mini-pokemon[data-destino="jugador"][data-indice="';
    idImagenGrande = "jugador-activo";
  } else {
    lista = pokemonsEnemigo;
    indiceActivo = indiceEnemigoActivo;
    selectorBoton = '.mini-pokemon[data-destino="enemigo"][data-indice="';
    idImagenGrande = "enemigo-activo";
  }

  const todosKO = lista.every((p) => p.ps <= 0);
  if (todosKO) return;

  let nuevoIndice = indiceActivo;
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].ps > 0) {
      nuevoIndice = i;
      break;
    }
  }

  if (lado === "jugador") {
    indiceJugadorActivo = nuevoIndice;
  } else {
    indiceEnemigoActivo = nuevoIndice;
  }

  const botonNuevo = document.querySelector(selectorBoton + nuevoIndice + '"]');

  if (botonNuevo) {
    const grupo = botonNuevo.parentElement.querySelectorAll(".mini-pokemon");
    grupo.forEach((b) => b.classList.remove("activo"));
    botonNuevo.classList.add("activo");

    const nuevaImagen = botonNuevo.dataset.imagen;
    const imgGrande = document.getElementById(idImagenGrande);
    imgGrande.src = nuevaImagen;

    actualizarEstado(lado);
  }
}

// --- FIN DE JUEGO ---
function comprobarFinDeJuego() {
  const todosJugadorKO = pokemonsJugador.every((p) => p.ps <= 0);
  const todosEnemigoKO = pokemonsEnemigo.every((p) => p.ps <= 0);

  if (todosJugadorKO) {
    juegoTerminado = true;
    mensajes.textContent = "¡Todos tus pokémon se han debilitado! Has perdido.";
    botonAtacar.disabled = true;
  }

  if (todosEnemigoKO) {
    juegoTerminado = true;
    mensajes.textContent =
      "¡Todos los pokémon enemigos se han debilitado! ¡Has ganado!";
    botonAtacar.disabled = true;
  }
}

// --- ANIMACIONES ---
// Temblor al recibir golpe
function animarGolpe(lado) {
  const contenedor =
    lado === "enemigo"
      ? document.querySelector(".pokemon.enemigo .pokemon-principal")
      : document.querySelector(".pokemon.jugador .pokemon-principal");

  if (!contenedor) return;

  contenedor.classList.add("temblor");
  setTimeout(() => {
    contenedor.classList.remove("temblor");
  }, 350);
}

// Animación de muerte, luego callback (para cambiar de pokémon, etc.)
function animarMuerte(lado, callback) {
  const contenedor =
    lado === "enemigo"
      ? document.querySelector(".pokemon.enemigo .pokemon-principal")
      : document.querySelector(".pokemon.jugador .pokemon-principal");

  if (!contenedor) {
    if (callback) callback();
    return;
  }

  contenedor.classList.add("muerte");
  setTimeout(() => {
    contenedor.classList.remove("muerte");
    if (callback) callback();
  }, 600);
}

// --- ATAQUE DEL JUGADOR ---
function ataqueJugador() {
  if (juegoTerminado) return;

  botonAtacar.disabled = true;
  const atacante = pokemonsJugador[indiceJugadorActivo];
  let defensor = pokemonsEnemigo[indiceEnemigoActivo];

  mensajes.textContent = "¡" + atacante.nombre + " ataca!";

  animarGolpe("enemigo");

  setTimeout(() => {
    const dano = Math.floor(Math.random() * 16) + 10; // 10–25

    defensor.ps -= dano;
    if (defensor.ps < 0) defensor.ps = 0;

    mensajes.textContent =
      atacante.nombre +
      " hace " +
      dano +
      " puntos de daño a " +
      defensor.nombre +
      ".";
    actualizarEstado("enemigo");
    marcarDebilitados();

    if (defensor.ps <= 0) {
      mensajes.textContent = defensor.nombre + " se ha debilitado.";
      animarMuerte("enemigo", () => {
        comprobarFinDeJuego();
        if (!juegoTerminado) {
          cambiarAPokemonVivo("enemigo");
          comprobarFinDeJuego();
          if (!juegoTerminado) {
            setTimeout(ataqueEnemigo, 700);
          }
        }
      });
    } else {
      comprobarFinDeJuego();
      if (!juegoTerminado) {
        setTimeout(ataqueEnemigo, 700);
      }
    }
  }, 350);
}

// --- ATAQUE DEL ENEMIGO ---
function ataqueEnemigo() {
  if (juegoTerminado) return;

  const atacante = pokemonsEnemigo[indiceEnemigoActivo];
  let defensor = pokemonsJugador[indiceJugadorActivo];

  mensajes.textContent = "¡" + atacante.nombre + " contraataca!";

  animarGolpe("jugador");

  setTimeout(() => {
    const dano = Math.floor(Math.random() * 11) + 8; // 8–18

    defensor.ps -= dano;
    if (defensor.ps < 0) defensor.ps = 0;

    mensajes.textContent =
      atacante.nombre +
      " hace " +
      dano +
      " puntos de daño a " +
      defensor.nombre +
      ".";
    actualizarEstado("jugador");
    marcarDebilitados();

    if (defensor.ps <= 0) {
      mensajes.textContent = defensor.nombre + " se ha debilitado.";
      animarMuerte("jugador", () => {
        comprobarFinDeJuego();
        if (!juegoTerminado) {
          cambiarAPokemonVivo("jugador");
          comprobarFinDeJuego();
          if (!juegoTerminado) {
            botonAtacar.disabled = false;
          }
        }
      });
    } else {
      comprobarFinDeJuego();
      if (!juegoTerminado) {
        botonAtacar.disabled = false;
      }
    }
  }, 350);
}

botonAtacar.addEventListener("click", ataqueJugador);

// ESTADO INICIAL
actualizarEstado("jugador");
actualizarEstado("enemigo");
marcarDebilitados();
