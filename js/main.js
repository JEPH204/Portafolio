// Renderizado dinamico de proyectos, habilidades, preloader y formulario de contacto

document.addEventListener("DOMContentLoaded", () => {
  initBootLoader();
  renderProjects();
  renderSkills();
  setupContactForm();
});

function initBootLoader() {
  const loader = document.getElementById("boot-loader");
  const loaderText = document.getElementById("boot-loader-text");
  const loaderBar = document.getElementById("boot-loader-bar");
  const loaderSymbol = loader ? loader.querySelector(".boot-loader__symbol") : null;

  if (!loader) return;

  if (sessionStorage.getItem("portfolioBooted")) {
    loader.remove();
    return;
  }

  sessionStorage.setItem("portfolioBooted", "true");

  const steps = [
    { delay: 80, width: "35%", text: "cargando módulos UI...", symbol: "<..>" },
    { delay: 520, width: "72%", text: "montando proyectos & stack...", symbol: "</>" },
    { delay: 980, width: "100%", text: "build listo.", symbol: ">_" }
  ];

  steps.forEach(({ delay, width, text, symbol }) => {
    setTimeout(() => {
      if (loaderBar) loaderBar.style.width = width;
      if (loaderText) loaderText.textContent = text;
      if (loaderSymbol) loaderSymbol.textContent = symbol;
    }, delay);
  });

  setTimeout(() => {
    loader.classList.add("is-hidden");
    setTimeout(() => loader.remove(), 480);
  }, 1450);
}

// Construye las tarjetas de la seccion Proyectos con botones de Demo y GitHub
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid || typeof PORTFOLIO_PROJECTS === "undefined") return;

  grid.innerHTML = PORTFOLIO_PROJECTS.map(
    (project) => `
      <article class="project-card">
        <div class="project-thumb">
          <img src="${project.image}" alt="Vista previa de ${project.title}" loading="lazy" />
        </div>

        <div class="project-body">
          <span class="project-tag">${project.tag}</span>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-subtitle">${project.subtitle}</p>
          <p class="project-desc">${project.description}</p>

          <ul class="project-tech">
            ${project.tech.map((item) => `<li>${item}</li>`).join("")}
          </ul>

          <div class="project-actions">
            <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">
              <span>Ver Demo</span>
              <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
            </a>
            <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">
              <span>GitHub</span>
              <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </article>
    `
  ).join("");
}

// Construye las tarjetas de habilidades con icono y barras visuales sin numeros
function renderSkills() {
  const container = document.getElementById("skills-container");
  if (!container || typeof PORTFOLIO_SKILLS === "undefined") return;

  container.innerHTML = PORTFOLIO_SKILLS.map(
    (group) => `
      <article class="skill-card">
        <div class="skill-card-header">
          <h3>
            <i class="bi ${group.icon}" aria-hidden="true"></i>
            <span>${group.category}</span>
          </h3>
          <p>${group.description}</p>
        </div>

        <ul class="skill-list">
          ${group.items
            .map(
              (skill) => `
                <li class="skill-item">
                  <span class="skill-name">${skill.name}</span>
                  <div class="skill-bar-track" aria-hidden="true">
                    <div class="skill-bar-fill" style="width: ${skill.level}%"></div>
                  </div>
                </li>
              `
            )
            .join("")}
        </ul>
      </article>
    `
  ).join("");
}

// Muestra confirmacion limpia al enviar el formulario
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    status.textContent = `Gracias ${name}, tu mensaje quedo listo para enviarse.`;
    form.reset();
  });
}