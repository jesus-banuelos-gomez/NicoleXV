// ===============================
// Contador regresivo hacia el evento
// ===============================

// TODO: Cambia la fecha y hora al día real del evento
// Formato: año, mes-1, día, hora, minuto (mes es base 0: 2 = marzo)
const fechaEvento = new Date(2025, 11, 28, 17, 0, 0); // 28 diciembre 2025, 5:00 PM

const spanDias = document.getElementById("cd-dias");
const spanHoras = document.getElementById("cd-horas");
const spanMinutos = document.getElementById("cd-minutos");
const spanSegundos = document.getElementById("cd-segundos");

function actualizarContador() {
  if (!spanDias || !spanHoras || !spanMinutos || !spanSegundos) return;

  const ahora = new Date().getTime();
  const distancia = fechaEvento.getTime() - ahora;

  if (distancia <= 0) {
    spanDias.textContent = "00";
    spanHoras.textContent = "00";
    spanMinutos.textContent = "00";
    spanSegundos.textContent = "00";
    return;
  }

  const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
  const horas = Math.floor(
    (distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

  spanDias.textContent = String(dias).padStart(2, "0");
  spanHoras.textContent = String(horas).padStart(2, "0");
  spanMinutos.textContent = String(minutos).padStart(2, "0");
  spanSegundos.textContent = String(segundos).padStart(2, "0");
}

// Actualizar cada segundo
actualizarContador();
setInterval(actualizarContador, 1000);
