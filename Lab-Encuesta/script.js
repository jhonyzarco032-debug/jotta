document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-musica");

  form.addEventListener("submit", (e) => {
    const nombre = form.querySelector("input[name='Nombre']").value.trim();
    const edad = form.querySelector("select[name='Edad']").value;
    const generos = form.querySelectorAll("input[name='Géneros[]']:checked");
    const generoExtra = form.querySelector("input[name='Otro género']").value.trim();
    const frecuencia = form.querySelector("input[name='Frecuencia']:checked");

    if (nombre === "") {
      e.preventDefault();
      alert("Por favor, ingresa tu nombre.");
      return;
    }

    if (edad === "") {
      e.preventDefault();
      alert("Selecciona tu edad.");
      return;
    }

    if (generos.length === 0 && generoExtra === "") {
      e.preventDefault();
      alert("Selecciona o escribe al menos un género musical.");
      return;
    }

    if (!frecuencia) {
      e.preventDefault();
      alert("Indica con qué frecuencia escuchas música.");
      return;
    }
  });
});
