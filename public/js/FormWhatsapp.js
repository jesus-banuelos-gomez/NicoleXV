function enviarConfirmacion() {
  const mensaje = encodeURIComponent("Hola Nicole, confirmo mi asistencia a tus XV años ✨");
  const numero = "3313957641"; // ← Reemplazar con número real
  window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank");
}
