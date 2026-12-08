// ===== Lógica principal: animación de entrada, carrusel de proyectos, habilidades y formulario =====

// Si la persona pidió menos movimiento en su sistema: sin animación de entrada ni cambio automático
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    `> cargando contratos [${PORTFOLIO_PROJECTS.length}] · cyberware [${countSkills()}]`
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

/* ---------- Proyectos (Contratos): carrusel vertical ---------- */
const CAROUSEL_AUTOPLAY_MS = 6000; // tiempo que se muestra cada proyecto antes de pasar al siguiente
const CAROUSEL_MOVE_MS = 750;      // duración del deslizamiento (debe ser igual a la del CSS)

// Íconos de los botones. Son SVG en línea: toman el color del texto del botón
const ICON_DEMO = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3h7v7M10 14 21 3M21 14v7H3V3h7"/></svg>';
const ICON_GITHUB = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.770 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>';

// Convierte 1 en "01", 2 en "02"…
function pad(n) {
  return String(n).padStart(2, "0");
}

// Paso 1: dibuja el índice, las diapositivas y la barra con los datos
function renderProjects() {
  const carousel = document.getElementById("projects-carousel");
  const track = document.getElementById("carousel-track");
  const tabs = document.getElementById("carousel-tabs");
  const bar = document.getElementById("carousel-bar");
  if (!carousel || !track || typeof PORTFOLIO_PROJECTS === "undefined") return;

  track.innerHTML = PORTFOLIO_PROJECTS.map(projectSlideHTML).join("");

  // Un botón del índice por proyecto: "01 ParcheGol"
  tabs.innerHTML = PORTFOLIO_PROJECTS.map((p, i) => `
    <button type="button" class="carousel__tab" data-index="${i}">
      <span class="carousel__tab-num">${pad(i + 1)}</span>
      <span class="carousel__tab-name">${p.title}</span>
    </button>`).join("");

  // Un segmento de la barra de progreso por proyecto
  bar.innerHTML = PORTFOLIO_PROJECTS.map(() =>
    `<span class="carousel__seg"><span class="carousel__seg-fill"></span></span>`).join("");

  setupCarousel(carousel);
}

// Arma el HTML de una diapositiva (un proyecto)
function projectSlideHTML(p, i) {
  const isDone = p.status === "done";
  const statusHTML = isDone
    ? `<span class="project__status">■ Cerrado</span>`
    : `<span class="project__status project__status--wip">● En curso</span>`;

  // Imagen: el recuadro de visor queda debajo. Si la imagen no carga, se borra y se ve el recuadro
  const mediaHTML = `
    <div class="project__media">
      <span class="project__media-ph">
        <b>${pad(i + 1)}</b>[ captura de ${p.title} ]
      </span>
      ${p.image ? `<img src="${p.image}" alt="Vista de ${p.title}" loading="lazy" onerror="this.remove()" />` : ""}
    </div>`;

  // Problema y solución (el problema es opcional)
  const storyHTML = `
    <div class="project__story reveal">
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

  // Botones: "Demo" siempre aparece, si no hay enlace, sale apagado como "Demo pronto"
  const demoHTML = p.demoUrl
    ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">${ICON_DEMO} Demo</a>`
    : `<span class="btn btn--off" aria-disabled="true" title="La demo aún no está publicada">${ICON_DEMO} Demo pronto</span>`;
  const githubHTML = `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost">${ICON_GITHUB} GitHub</a>`;

  return `
    <article class="carousel__slide" aria-roledescription="diapositiva" aria-label="${i + 1} de ${PORTFOLIO_PROJECTS.length}: ${p.title}">
      ${mediaHTML}
      <div class="project__body">
        <div class="project__meta reveal">
          <span class="project__tag">${p.tag}</span>
          ${statusHTML}
        </div>
        <h3 class="project__title">${p.title}</h3>
        <p class="project__subtitle reveal">${p.subtitle}</p>
        ${storyHTML}
        <ul class="tag-list project__tech reveal">${p.tech.map((t) => `<li>${t}</li>`).join("")}</ul>
        <div class="project__links reveal">${demoHTML}${githubHTML}</div>
      </div>
    </article>`;
}

// Paso 2: le da movimiento al carrusel
function setupCarousel(carousel) {
  const slides = Array.from(carousel.querySelectorAll(".carousel__slide"));
  const tabs = Array.from(carousel.querySelectorAll(".carousel__tab"));
  const segs = Array.from(carousel.querySelectorAll(".carousel__seg"));
  const screen = carousel.querySelector(".carousel__screen");
  const beam = carousel.querySelector(".carousel__beam");
  const counter = carousel.querySelector(".carousel__counter");
  const total = slides.length;
  if (total === 0) return;

  let current = 0;      // proyecto visible
  let busy = false;     // true mientras se desliza, para no encimar cambios
  let lastWheel = 0;    // hora del último cambio con la rueda

  carousel.style.setProperty("--autoplay", CAROUSEL_AUTOPLAY_MS + "ms"); // el CSS lo usa en la barra
  if (total === 1) carousel.classList.add("carousel--single");          // con un solo proyecto no hay controles

  // Muestra el proyecto "next". dir = "down" (entra desde abajo) o "up" (entra desde arriba)
  function show(next, dir) {
    next = (next + total) % total;       // después del último vuelve al primero, y al revés
    if (busy || next === current) return;
    busy = true;
    dir = dir || (next > current ? "down" : "up");

    const leaving = slides[current];
    const entering = slides[next];

    // 1. Coloca la que entra fuera de vista, del lado por donde va a aparecer (sin animar)
    entering.classList.add("no-anim");
    entering.classList.toggle("is-above", dir === "up");
    void entering.offsetWidth;           // obliga al navegador a aplicar esa posición antes de animar
    entering.classList.remove("no-anim");

    // 2. La actual sale hacia el lado contrario
    leaving.classList.remove("is-active", "is-glitch");
    leaving.classList.toggle("is-above", dir === "down");

    // 3. La nueva entra al centro con el glitch del título
    entering.classList.remove("is-above");
    entering.classList.add("is-active", "is-glitch");

    playBeam(dir);
    current = next;
    updateControls();
    setTimeout(() => { busy = false; }, reduceMotion ? 0 : CAROUSEL_MOVE_MS);
  }

  // Avanza (+1, entra desde abajo) o retrocede (-1, entra desde arriba) un proyecto
  const move = (step) => show(current + step, step > 0 ? "down" : "up");

  // Línea de escáner que barre el visor en la misma dirección del movimiento
  function playBeam(dir) {
    if (reduceMotion) return;
    beam.classList.remove("is-down", "is-up");
    void beam.offsetWidth;               // reinicia la animación aunque se repita la misma clase
    beam.classList.add(dir === "down" ? "is-down" : "is-up");
  }

  // Actualiza índice, barra de progreso y contador
  function updateControls() {
    tabs.forEach((tab, i) => tab.setAttribute("aria-current", i === current ? "true" : "false"));
    segs.forEach((seg, i) => {
      seg.classList.remove("is-current", "is-running");
      seg.classList.toggle("is-done", i < current);
    });
    void segs[current].offsetWidth;      // reinicia el llenado del segmento
    segs[current].classList.add("is-current");
    if (!reduceMotion) segs[current].classList.add("is-running"); // el llenado es el temporizador
    counter.innerHTML = `<b>${pad(current + 1)}</b> / ${pad(total)}`;
  }

  // Cambio automatico cuando la linea de carga termina de llenarse, pasa al siguiente.
  carousel.addEventListener("animationend", (e) => {
    if (e.animationName === "carousel-fill") move(1);
  });

  // Flechas del riel
  carousel.querySelectorAll(".carousel__arrow").forEach((btn) => {
    btn.addEventListener("click", () => move(btn.dataset.dir === "up" ? -1 : 1));
  });

  // Botones del indice
  tabs.forEach((tab) => tab.addEventListener("click", () => show(Number(tab.dataset.index))));

  // Teclado: flechas ↑ ↓ cuando el foco está dentro del carrusel
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    if (e.key === "ArrowUp")   { e.preventDefault(); move(-1); }
  });

  // Rueda del mouse sobre el visor. En el primer y el último proyecto deja seguir
  screen.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) < 15) return;                   // ignora movimientos mínimos
    const down = e.deltaY > 0;
    if ((down && current === total - 1) || (!down && current === 0)) return;
    e.preventDefault();
    const now = Date.now();
    if (now - lastWheel < CAROUSEL_MOVE_MS + 250) return; // el touchpad manda muchos eventos seguidos
    lastWheel = now;
    move(down ? 1 : -1);
  }, { passive: false });

  // Pausa el cambio automático mientras la sección no está en pantalla,
  // así quien llega a "Proyectos" siempre empieza viendo el primero
  if ("IntersectionObserver" in window) {
    carousel.classList.add("is-paused");
    new IntersectionObserver(([entry]) => {
      carousel.classList.toggle("is-paused", !entry.isIntersecting);
    }, { threshold: 0.4 }).observe(carousel);
  }

  // Estado inicial: primer proyecto visible
  slides[0].classList.add("is-active");
  updateControls();
}

/* ---------- Habilidades (Implantes) ---------- */
function renderSkills() {
  const container = document.getElementById("skills-container");
  if (!container || typeof PORTFOLIO_SKILLS === "undefined") return;

  container.innerHTML = PORTFOLIO_SKILLS.map((group, i) => `
    <article class="skill-group">
      <header class="skill-group__head">
        <h3 class="skill-group__title">${group.category}</h3>
        <span class="skill-group__slot">SLOT ${pad(i + 1)}</span>
      </header>
      <ul class="tag-list">${group.items.map((name) => `<li class="skill-chip">${name}</li>`).join("")}</ul>
    </article>`).join("");
}

/* ---------- Formulario de contacto ---------- */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  // La pista del mensaje cambia según quién escribe
  const message = document.getElementById("contact-message");
  const defaultHint = message ? message.placeholder : "";
  const hints = {
    "Reclutador/a": "Cuéntame del cargo, la empresa y la modalidad…",
    "Proyecto": "¿Qué quieres construir y para cuándo lo necesitas?"
  };

  form.querySelectorAll('input[name="estado"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      if (message) message.placeholder = hints[radio.value] || defaultHint;
    });
  });

  // Al limpiar el formulario vuelve la pista de siempre
  form.addEventListener("reset", () => {
    if (message) message.placeholder = defaultHint;
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault(); // evita recargar la página

    // Si aún no configuraste Formspree, avisa en vez de fingir que se envió
    if (form.action.includes("TU_ID")) {
      setStatus("El formulario aún no está conectado. Mientras tanto, búscame en GitHub.", "error");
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
      setStatus("No se pudo enviar. Intenta de nuevo en un momento.", "error");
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