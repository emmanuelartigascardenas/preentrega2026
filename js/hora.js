const API_HORA = "https://worldtimeapi.org/api/timezone/America/Argentina/Buenos_Aires";
const ZONA_HORARIA = "America/Argentina/Buenos_Aires";
const elementoHora = document.getElementById("hora-actual");
const estadoHora = document.getElementById("estado-hora");

let horaApiMs = null;
let sincronizacionLocalMs = null;

function formatearHora(fecha) {
  return new Intl.DateTimeFormat("es-AR", {
    timeZone: ZONA_HORARIA,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(fecha);
}

function mostrarHora() {
  const horaActual = horaApiMs === null
    ? new Date()
    : new Date(horaApiMs + Date.now() - sincronizacionLocalMs);
  elementoHora.textContent = formatearHora(horaActual);
}

async function sincronizarHora() {
  try {
    const respuesta = await fetch(API_HORA);
    if (!respuesta.ok) {
      throw new Error("La API respondió con estado " + respuesta.status);
    }

    const datos = await respuesta.json();
    if (typeof datos.datetime !== "string") {
      throw new Error("La respuesta de la API no contiene una fecha válida");
    }

    const fechaApi = Date.parse(datos.datetime);
    if (!Number.isFinite(fechaApi)) {
      throw new Error("La API devolvió una fecha inválida");
    }

    horaApiMs = fechaApi;
    sincronizacionLocalMs = Date.now();
    estadoHora.textContent = "";
    mostrarHora();
  } catch (error) {
    console.error("No se pudo sincronizar la hora con la API", error);
    estadoHora.textContent = horaApiMs === null
      ? "No se pudo consultar la API; se muestra la hora local del equipo."
      : "No se pudo actualizar; se muestra la hora de la última consulta.";

    mostrarHora();
  }
}

sincronizarHora();
setInterval(mostrarHora, 1000);
setInterval(sincronizarHora, 300000);
