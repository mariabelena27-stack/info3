// Mostrar horario actual en el aside
window.addEventListener('DOMContentLoaded', () => {
  const infoHorario = document.getElementById('info-horario');
  const fecha = new Date();
  const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const diaHoy = dias[fecha.getDay()];
  const hora = fecha.getHours();
  let mensaje = "";

  if(diaHoy === 'Domingo') {
    mensaje = "Hoy estamos cerrados.";
  } else if(diaHoy === 'Sábado') {
    mensaje = "Horario de hoy: 08:00 - 12:00";
  } else {
    mensaje = "Horario de hoy: 08:00 - 18:00";
  }

  infoHorario.textContent = mensaje;
});

// Manejo simple del formulario
const form = document.getElementById('formContacto');
form.addEventListener('submit', function(e) {
  e.preventDefault();
  alert(`Gracias ${document.getElementById('nombre').value}, tu mensaje fue enviado.`);
  form.reset();
});