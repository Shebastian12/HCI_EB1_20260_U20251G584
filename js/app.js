/* =========================================================
CONECTA EMPLEO — Interacciones DOM, Validaciones e IA
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initSegmento1();
  initSegmento2();
  initSegmento3();
});
/* ---------- SEGMENTO 1: Estudiantes y Egresados ---------- */
function initSegmento1() {
  const toggleGlosario = document.getElementById("toggle-glosario");
  const botonesPostular = document.querySelectorAll(".btn-postular-rapido");
  const botonesGuardar = document.querySelectorAll(".btn-guardar-oferta");
  const botonesCurso = document.querySelectorAll(".btn-ver-curso");
  const btnExplicarIA = document.getElementById("btn-explicar-ia-s1");
  const btnDesactivarIA = document.getElementById("btn-desactivar-ia-s1");
  const chipsFiltro = document.querySelectorAll(".chip[data-filter]");
  const chipsCriterio = document.querySelectorAll(".criterio-ia");
  // Lenguaje sencillo vs. técnico
  if (toggleGlosario) {
    let modoSencillo = true;
    toggleGlosario.addEventListener("click", () => {
      modoSencillo = !modoSencillo;
      toggleGlosario.textContent = modoSencillo
        ? "Lenguaje sencillo: Activado"
        : "Lenguaje sencillo: Desactivado (Original)";
      toggleGlosario.classList.toggle("active", modoSencillo);
      document.querySelectorAll(".descripcion-jerga").forEach((p) => {
        p.textContent = modoSencillo ? p.dataset.simple : p.dataset.tecnico;
      });
    });
  }
  // Filtros rápidos (Clasificación múltiple)
  chipsFiltro.forEach((chip) => {
    chip.addEventListener("click", () => {
      chipsFiltro.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const filtro = chip.dataset.filter;
      document.querySelectorAll(".vacante-card").forEach((card) => {
        if (filtro === "todos") {
          card.style.display = "block";
        } else if (filtro === "cumple") {
          card.style.display = card.dataset.cumple === "si" ? "block" : "none";
        } else if (filtro === "remoto") {
          card.style.display =
            card.dataset.modalidad === "remoto" ? "block" : "none";
        }
      });
    });
  });
  // Postulación en 1 clic con confirmación inmediata (evita reenvíos)
  botonesPostular.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const banner = card.querySelector(".status-banner");
      const puesto = btn.dataset.puesto;
      const codigo = btn.dataset.codigo;
      btn.disabled = true;
      btn.textContent = `✓ Postulación registrada (#${codigo})`;
      banner.className = "status-banner success visible";
      banner.textContent = `Confirmación inmediata: Tu postulación a "${puesto}" fue registrada con código #${codigo}. No necesitas enviarla nuevamente.`;
      const lista = document.getElementById("lista-postulaciones-s1");
      if (lista) {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${puesto}</strong> — <span class="badge-ok">Recibido (#${codigo})</span>`;
        lista.prepend(li);
      }
    });
  });
  // Guardar con alerta de fecha límite
  botonesGuardar.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const banner = card.querySelector(".status-banner");
      btn.textContent = "★ Guardada con recordatorio";
      banner.className = "status-banner success visible";
      banner.textContent = `Oferta guardada: "${btn.dataset.puesto}". Recibirás un recordatorio 48 horas antes del cierre.`;
    });
  });
  // Curso puente ante requisito faltante (Prevención de errores)
  botonesCurso.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const banner = card.querySelector(".status-banner");
      banner.className = "status-banner warning visible";
      banner.textContent = `Ruta sugerida agregada: "${btn.dataset.curso}". Al completarlo podrás postular con 100% de requisitos.`;
    });
  });
  // Control y transparencia del asistente IA
  if (btnExplicarIA) {
    btnExplicarIA.addEventListener("click", () => {
      const box = document.getElementById("explicacion-ia-s1");
      if (box) box.hidden = !box.hidden;
    });
  }
  if (btnDesactivarIA) {
    let iaActiva = true;
    btnDesactivarIA.addEventListener("click", () => {
      iaActiva = !iaActiva;
      const lista = document.getElementById("lista-rutas-ia");
      if (lista) lista.style.display = iaActiva ? "block" : "none";
      btnDesactivarIA.textContent = iaActiva
        ? "Pausar sugerencias IA"
        : "Reactivar sugerencias IA";
    });
  }
  chipsCriterio.forEach((chip) => {
    chip.addEventListener("click", () => chip.classList.toggle("active"));
  });
}
/* ---------- SEGMENTO 2: Profesionales ---------- */
function initSegmento2() {
  const btnActualizarIA = document.getElementById("btn-actualizar-ia-s2");
  const btnDescartarIA = document.getElementById("btn-descartar-ia-s2");
  const estadoIA = document.getElementById("estado-ia-s2");
  const skills = document.querySelectorAll(".skill-transfer");
  const botonesPostularS2 = document.querySelectorAll(".btn-postular-s2");
  const checksPrivacidad = document.querySelectorAll(
    "#priv-verificadas, #priv-documentos, #priv-salario",
  );
  skills.forEach((chip) => {
    chip.addEventListener("click", () => chip.classList.toggle("active"));
  });
  if (btnActualizarIA && estadoIA) {
    btnActualizarIA.addEventListener("click", () => {
      const salario = document.getElementById("salario-minimo").value;
      const sectorSelect = document.getElementById("sector-destino");
      const sectorTexto = sectorSelect.options[sectorSelect.selectedIndex].text;
      const activas = document.querySelectorAll(
        ".skill-transfer.active",
      ).length;
      estadoIA.className = "status-banner success visible";
      estadoIA.textContent = `Criterios actualizados por el usuario: Salario mínimo S/ ${salario}, ${activas} habilidades transferibles activas y enfoque en ${sectorTexto}.`;
      const afinidadA = document.getElementById("afinidad-a");
      if (afinidadA) {
        const porcentaje = Math.min(95, 65 + activas * 7);
        afinidadA.textContent = `${porcentaje}% (${activas}/3 habilidades seleccionadas)`;
      }
    });
  }
  if (btnDescartarIA && estadoIA) {
    btnDescartarIA.addEventListener("click", () => {
      estadoIA.className = "status-banner warning visible";
      estadoIA.textContent =
        "Recomendación descartada. Puedes seguir comparando vacantes manualmente.";
    });
  }
  botonesPostularS2.forEach((btn) => {
    btn.addEventListener("click", () => {
      const estadoComp = document.getElementById("estado-comp-s2");
      btn.disabled = true;
      btn.textContent = "✓ Postulado";
      if (estadoComp) {
        estadoComp.className = "status-banner success visible";
        estadoComp.textContent = `Postulación registrada para "${btn.dataset.oferta}". Ya aparece en tu panel de seguimiento en vivo.`;
      }
    });
  });
  checksPrivacidad.forEach((chk) => {
    chk.addEventListener("change", () => {
      const estadoPriv = document.getElementById("estado-privacidad");
      if (!estadoPriv) return;
      const verificadas = document.getElementById("priv-verificadas").checked;
      const docs = document.getElementById("priv-documentos").checked;
      estadoPriv.textContent = `Preferencias guardadas: ${verificadas ? "Solo empresas verificadas" : "Visibilidad amplia"} · ${docs ? "Confirmación obligatoria para certificados" : "Descarga directa"}.`;
    });
  });
}
/* ---------- SEGMENTO 3: Accesible y Multimodal ---------- */
function initSegmento3() {
  const btnsFont = document.querySelectorAll(".btn-font");
  const btnContraste = document.getElementById("btn-contraste");
  const btnLeer = document.getElementById("btn-leer-pagina");
  const btnDictar = document.getElementById("btn-dictar-voz");
  const btnBuscarVoz = document.getElementById("btn-buscar-voz");
  const formGuiado = document.getElementById("form-guiado");
  // Tamaño de texto en un clic
  btnsFont.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.documentElement.style.setProperty(
        "--font-size-base",
        btn.dataset.size,
      );
    });
  });
  // Modo alto contraste
  if (btnContraste) {
    btnContraste.addEventListener("click", () => {
      const activo = document.body.classList.toggle("high-contrast");
      btnContraste.setAttribute("aria-pressed", String(activo));
      btnContraste.textContent = activo
        ? "◐ Contraste estándar"
        : "◐ Alto contraste";
    });
  }
  // Lectura en voz alta (Web Speech API con respaldo visual)
  if (btnLeer) {
    btnLeer.addEventListener("click", () => {
      const resumen =
        "Bienvenido a Conecta Empleo en modo accesible. Tienes una postulación guiada en 3 pasos para Asistente Administrativo en Surco y dos ofertas guardadas.";
      const feedback = document.getElementById("feedback-voz");
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(resumen);
        utter.lang = "es-PE";
        window.speechSynthesis.speak(utter);
      }
      if (feedback) {
        feedback.className = "status-banner success visible";
        feedback.textContent = `Lectura en voz alta activada: "${resumen}"`;
      }
    });
  }
  // Simulador interactivo de dictado por voz controlado por el usuario
  if (btnDictar) {
    const ejemplos = [
      "Busco trabajo de asistente administrativo en Surco",
      "Quiero empleos cerca de mi casa sin experiencia previa",
      "Mostrar mis ofertas guardadas que vencen esta semana",
    ];
    let idx = 0;
    btnDictar.addEventListener("click", () => {
      const input = document.getElementById("texto-voz");
      const estadoMic = document.getElementById("estado-microfono");
      const feedback = document.getElementById("feedback-voz");
      if (input) input.value = ejemplos[idx % ejemplos.length];
      idx++;
      if (estadoMic) {
        estadoMic.innerHTML =
          "<strong>Estado del micrófono:</strong> Dictado completado y pausado. Revisa o edita el texto antes de buscar.";
      }
      if (feedback) {
        feedback.className = "status-banner warning visible";
        feedback.textContent =
          'Transcripción lista. Verifica que el texto sea correcto y presiona "Confirmar búsqueda".';
      }
    });
  }
  if (btnBuscarVoz) {
    btnBuscarVoz.addEventListener("click", () => {
      const input = document.getElementById("texto-voz");
      const feedback = document.getElementById("feedback-voz");
      if (feedback && input) {
        feedback.className = "status-banner success visible";
        feedback.textContent = `Búsqueda confirmada: Mostrando resultados claros para "${input.value}".`;
      }
    });
  }
  // Navegación del formulario guiado paso a paso con validación preventiva
  function mostrarPaso(num) {
    [1, 2, 3].forEach((n) => {
      const panel = document.getElementById(`paso-${n}`);
      const pill = document.getElementById(`pill-${n}`);
      if (panel) panel.classList.toggle("active", n === num);
      if (pill) pill.classList.toggle("active", n === num);
    });
  }
  const btnPaso2 = document.getElementById("btn-ir-paso-2");
  if (btnPaso2) {
    btnPaso2.addEventListener("click", () => {
      const celularInput = document.getElementById("celular-s3");
      const errorCel = document.getElementById("error-celular");
      const soloNumeros = /^[0-9]{9}$/.test(celularInput.value.trim());
      if (!soloNumeros) {
        errorCel.textContent =
          "Ingresa exactamente 9 números sin espacios (ejemplo: 987654321).";
        celularInput.setAttribute("aria-invalid", "true");
        celularInput.focus();
        return;
      }
      errorCel.textContent = "";
      celularInput.setAttribute("aria-invalid", "false");
      mostrarPaso(2);
    });
  }
  const btnPaso3 = document.getElementById("btn-ir-paso-3");
  if (btnPaso3) {
    btnPaso3.addEventListener("click", () => {
      document.getElementById("resumen-nombre").textContent =
        document.getElementById("nombre-s3").value;
      document.getElementById("resumen-celular").textContent =
        document.getElementById("celular-s3").value;
      mostrarPaso(3);
    });
  }
  document.querySelectorAll(".btn-volver").forEach((btn) => {
    btn.addEventListener("click", () =>
      mostrarPaso(Number(btn.dataset.target)),
    );
  });
  if (formGuiado) {
    formGuiado.addEventListener("submit", (e) => {
      e.preventDefault();
      const conf = document.getElementById("confirmacion-s3");
      conf.className = "status-banner success visible";
      conf.textContent =
        "✓ Postulación enviada correctamente con código #CE-310. Ya puedes verla en tu lista de ofertas.";
    });
  }
}
