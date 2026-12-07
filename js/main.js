// ===== Lógica principal: animación de entrada, proyectos, habilidades y formulario =====

document.addEventListener("DOMContentLoaded", () => {
  initBootLoader();
  renderProjects();
  renderSkills();
  setupContactForm();
});

/* ---------- Animación de entrada ---------- */
function initBootLoader() {
  const loader = document.getElementById("boot-loader");
  if (!loader) return;

  // Se salta si ya se vio en esta sesión o si la persona pidió menos movimiento
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (sessionStorage.getItem("portfolioBooted") || reduceMotion) {
    loader.remove();
    return;
  }
  sessionStorage.setItem("portfolioBooted", "true");
  document.body.classList.add("is-booting"); // el CSS bloquea el scroll mientras dura

  const linesBox = document.getElementById("boot-lines");
  const segBox = document.getElementById("boot-segments");
  const okText = document.getElementById("boot-ok");
  const nameText = document.getElementById("boot-name");
  const timers = []; // guarda todos los temporizadores para poder cancelarlos al saltar

  // Crea los 16 segmentos de la barra; los últimos 3 se pintan de amarillo (clase --warn)
  const segments = Array.from({ length: 16 }, (_, i) => {
    const seg = document.createElement("span");
    seg.className = "boot-loader__seg" + (i > 12 ? " boot-loader__seg--warn" : "");
    segBox.appendChild(seg);
    return seg;
  });

  // Paso 1: escribe tres líneas de "conexión"
  const lines = [
    "> estableciendo enlace...",
    "> verificando operador: JP-204",
    `> cargando contratos [${PORTFOLIO_PROJECTS.length}] · implantes [${countSkills()}]`
  ];
  lines.forEach((text, i) => {
    timers.push(setTimeout(() => {
      const line = document.createElement("div");
      line.textContent = text;
      linesBox.appendChild(line);
    }, 120 + i * 330));
  });

  // Paso 2: llena la barra segmento por segmento
  segments.forEach((seg, i) => {
    timers.push(setTimeout(() => seg.classList.add("is-on"), 150 + i * 60));
  });

  // Paso 3: "Acceso concedido" y descifrado del nombre
  timers.push(setTimeout(() => {
    okText.classList.add("is-visible");
    decodeText(nameText, "JUAN PERDOMO", 520, timers);
  }, 1150));

  // Paso 4: se abre la pantalla
  timers.push(setTimeout(finish, 2000));

  // Cierra la animación (también al pulsar "Saltar" o Esc)
  function finish() {
    timers.forEach((t) => { clearTimeout(t); clearInterval(t); });
    loader.classList.add("is-hidden");          // el CSS hace el corte hacia arriba
    document.body.classList.remove("is-booting");
    document.removeEventListener("keydown", onKey);
    setTimeout(() => loader.remove(), 500);      // lo quita del DOM al terminar la transición
  }
  function onKey(e) { if (e.key === "Escape") finish(); }

  document.getElementById("boot-skip")?.addEventListener("click", finish);
  document.addEventListener("keydown", onKey);
}

// Efecto de descifrado: muestra caracteres aleatorios que se van volviendo el texto real
function decodeText(el, text, duration, timers) {
  const chars = "#$%&/<>_01AX";
  const steps = Math.round(duration / 40);
  let step = 0;
  const id = setInterval(() => {
    step++;
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const revealed = text[i] === " " || i < (text.length * step) / steps;
      out += revealed ? text[i] : chars[Math.floor(Math.random() * chars.length)];
    }
    el.textContent = out;
    if (step >= steps) { clearInterval(id); el.textContent = text; }
  }, 40);
  timers.push(id);
}

// Cuenta el total de habilidades (se muestra en la animación)
function countSkills() {
  return PORTFOLIO_SKILLS.reduce((total, group) => total + group.items.length, 0);
}

/* ---------- Proyectos (Contratos) ---------- */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid || typeof PORTFOLIO_PROJECTS === "undefined") return;

  grid.innerHTML = PORTFOLIO_PROJECTS.map((p) => {
    const isDone = p.status === "done";
    const statusHTML = isDone
      ? `<span class="project__status">■ Cerrado</span>`
      : `<span class="project__status project__status--wip">En curso</span>`;

    // Bloques de problema y solución (el problema es opcional)
    const storyHTML = `
      <div class="project__story">
        ${p.problem ? `
          <div class="story story--problem">
            <span class="story__label">Problema</span>
            <p>${p.problem}</p>
          </div>` : ""}
        <div class="story story--solution">
          <span class="story__label">Solución</span>
          <p>${p.solution}</p>
        </div>
      </div>`;

    // Botones: "Ver demo" solo si hay enlace real
    const linksHTML = `
      <div class="project__links">
        ${p.demoUrl ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="link-accent">Ver demo ↗</a>` : ""}
        <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="link-accent">Ver código ↗</a>
      </div>`;

    // Imagen solo en la tarjeta destacada
    const mediaHTML = p.featured && p.image
      ? `<div class="project__media"><img src="${p.image}" alt="Vista de ${p.title}" loading="lazy" /></div>`
      : "";

    return `
      <article class="project ${p.featured ? "project--featured frame" : ""} ${isDone ? "" : "project--wip"}">
        <div class="${p.featured ? "frame__inner project__inner" : "project__inner"}">
          ${mediaHTML}
          <div class="project__body">
            <div class="project__meta">
              <span class="project__tag">${p.tag}</span>
              ${statusHTML}
            </div>
            <h3 class="project__title">${p.title}</h3>
            <p class="project__subtitle">${p.subtitle}</p>
            ${storyHTML}
            <div class="project__footer">
              <p class="project__tech">${p.tech.map((t) => `[ ${t} ]`).join(" ")}</p>
              ${linksHTML}
            </div>
          </div>
        </div>
      </article>`;
  }).join("");
}

/* ---------- Habilidades (Implantes) ---------- */
function renderSkills() {
  const container = document.getElementById("skills-container");
  if (!container || typeof PORTFOLIO_SKILLS === "undefined") return;

  container.innerHTML = PORTFOLIO_SKILLS.map((group, i) => `
    <article class="skill-group">
      <header class="skill-group__head">
        <h3 class="skill-group__title">${group.category}</h3>
        <span class="skill-group__slot">SLOT ${String(i + 1).padStart(2, "0")}</span>
      </header>
      <ul class="skill-list">
        ${group.items.map((s) => `
          <li class="skill">
            <div>
              <p class="skill__name">${s.name}</p>
              <p class="skill__use">${s.use}</p>
            </div>
            <span class="skill__where">${s.where}</span>
          </li>`).join("")}
      </ul>
    </article>`).join("");
}

/* ---------- Formulario de contacto ---------- */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault(); // evita recargar la página

    // Si aún no configuraste Formspree, avisa en vez de fingir que se envió
    if (form.action.includes("TU_ID")) {
      setStatus("El formulario aún no está conectado. Escríbeme directo al correo.", "error");
      return;
    }

    const button = form.querySelector("button[type='submit']");
    button.disabled = true;
    setStatus("Enviando…", "");

    try {
      // Envía los datos a Formspree y espera respuesta
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("Respuesta no válida");
      setStatus(`Mensaje enviado. Gracias, ${form.nombre.value.trim()}: te respondo pronto.`, "ok");
      form.reset();
    } catch (error) {
      setStatus("No se pudo enviar. Intenta de nuevo o escríbeme al correo.", "error");
    } finally {
      button.disabled = false;
    }
  });

  // Muestra el mensaje con su color (el CSS usa .is-ok / .is-error)
  function setStatus(text, type) {
    status.textContent = text;
    status.className = "form-status" + (type ? ` is-${type}` : "");
  }
}