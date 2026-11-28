/* ==========================================================
   Gestión de riesgos y vulnerabilidades · Moa
   Comportamiento compartido: menú activo, matriz, pasos y contacto
   ========================================================== */

(function () {
  "use strict";

  /* ---------- 1. Marcar la página activa en el menú ---------- */
  function marcarMenuActivo() {
    var actual = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".menu a").forEach(function (enlace) {
      var destino = enlace.getAttribute("href");
      if (destino === actual) {
        enlace.classList.add("active");
        enlace.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- 2. Matriz de priorización interactiva ---------- */
  var detallesMatriz = {
    "alta-bajo":  "Probabilidad alta, impacto bajo: vigilar y registrar incidentes para detectar tendencias.",
    "alta-medio": "Probabilidad alta, impacto medio: actuar. Definir medidas de mitigación y responsables.",
    "alta-alto":  "Probabilidad alta, impacto alto: actuar ya. Prioridad máxima en el plan municipal.",
    "media-bajo": "Probabilidad media, impacto bajo: riesgo aceptable con seguimiento periódico.",
    "media-medio":"Probabilidad media, impacto medio: planificar medidas preventivas y de preparación.",
    "media-alto": "Probabilidad media, impacto alto: actuar. Reforzar infraestructura y planes de evacuación.",
    "baja-bajo":  "Probabilidad baja, impacto bajo: riesgo aceptable.",
    "baja-medio": "Probabilidad baja, impacto medio: vigilar y mantener los planes al día.",
    "baja-alto":  "Probabilidad baja, impacto alto: planificar. Un evento raro puede causar daños graves."
  };

  function iniciarMatriz() {
    var contenedor = document.getElementById("matriz-detalle");
    var celdas = document.querySelectorAll("[data-cell]");
    if (!contenedor || !celdas.length) return;

    celdas.forEach(function (celda) {
      celda.addEventListener("click", function () {
        celdas.forEach(function (c) {
          c.classList.remove("selected");
          c.setAttribute("aria-pressed", "false");
        });
        celda.classList.add("selected");
        celda.setAttribute("aria-pressed", "true");
        var clave = celda.getAttribute("data-cell");
        contenedor.textContent = detallesMatriz[clave] || "Selecciona una casilla para ver su significado.";
      });
    });
  }

  /* ---------- 3. Pasos del ciclo de gestión (acordeón) ---------- */
  var detallesPasos = {
    prevenir: "Ordenamiento territorial, control de construcciones en zonas de riesgo y mantenimiento periódico de drenajes, canales y alcantarillas.",
    mitigar: "Reforzar viviendas y servicios críticos (electricidad, agua, comunicaciones), proteger cauces y estabilizar laderas con vegetación y obras.",
    preparar: "Sistemas de alerta temprana, planes familiares y comunitarios, simulacros periódicos y refugios identificados y señalizados.",
    recuperar: "Evaluación de daños, restablecimiento prioritario de servicios y reconstrucción con criterios de seguridad y participación comunitaria."
  };

  function iniciarPasos() {
    var botones = document.querySelectorAll("[data-step]");
    var detalle = document.getElementById("paso-detalle");
    if (!botones.length || !detalle) return;

    botones.forEach(function (boton) {
      boton.addEventListener("click", function () {
        var clave = boton.getAttribute("data-step");
        var yaAbierto = boton.getAttribute("aria-expanded") === "true";

        botones.forEach(function (b) { b.setAttribute("aria-expanded", "false"); });

        if (yaAbierto) {
          detalle.hidden = true;
          return;
        }
        boton.setAttribute("aria-expanded", "true");
        detalle.textContent = detallesPasos[clave];
        detalle.hidden = false;
        // Coloca el detalle justo después del botón en la cuadrícula
        boton.parentElement.insertAdjacentElement("afterend", detalle);
      });
    });
  }

  /* ---------- 4. Copiar el correo de contacto ---------- */
  function iniciarCopiarCorreo() {
    var boton = document.getElementById("copiar-correo");
    var correo = document.getElementById("correo");
    var mensaje = document.getElementById("copy-msg");
    if (!boton || !correo) return;

    boton.addEventListener("click", function () {
      var texto = correo.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(function () {
          mensaje.textContent = "Correo copiado al portapapeles.";
        }, function () {
          mensaje.textContent = "No se pudo copiar. Selecciona el correo y cópialo manualmente.";
        });
      } else {
        mensaje.textContent = "Selecciona el correo y cópialo manualmente.";
      }
    });
  }

  /* ---------- 5. Año actual en el pie ---------- */
  function ponerAnio() {
    var anio = document.getElementById("anio");
    if (anio) anio.textContent = new Date().getFullYear();
  }

  /* ---------- Arranque ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    marcarMenuActivo();
    iniciarMatriz();
    iniciarPasos();
    iniciarCopiarCorreo();
    ponerAnio();
  });
})();
