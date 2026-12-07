// Datos centrales del portafolio para proyectos y habilidades

const PORTFOLIO_PROJECTS = [
  {
    id: "parchegol",
    tag: "FULL-STACK · RESERVA DE CANCHAS",
    title: "ParcheGol",
    subtitle: "Reserva y gestión de canchas sintéticas.",
    description:
      "Plataforma web para reservar canchas evitando cruces de horario, con autenticación de usuarios, panel administrativo y persistencia en PostgreSQL.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "JavaScript", "Bootstrap 5"],
    image: "assets/images/projects/parchegol.jpg",
    demoUrl: "#",
    repoUrl: "https://github.com/JEPH204"
  },
  {
    id: "tareas",
    tag: "FRONTEND · GESTIÓN DE TAREAS",
    title: "Administrador de Tareas",
    subtitle: "Gestión diaria con calendario y persistencia local.",
    description:
      "Aplicación web para organizar pendientes por fecha con vista de calendario, alertas de confirmación y almacenamiento persistente en el navegador mediante LocalStorage.",
    tech: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
    image: "assets/images/projects/tareas.jpg",
    demoUrl: "#",
    repoUrl: "https://github.com/JEPH204"
  }
];

// Categorias de habilidades con icono de Bootstrap y porcentaje interno para el ancho visual
const PORTFOLIO_SKILLS = [
  {
    category: "Front-End",
    icon: "bi-window-sidebar",
    description: "Interfaces accesibles, claras y adaptables.",
    items: [
      { name: "HTML5 & CSS3", level: 85 },
      { name: "JavaScript (ES6+)", level: 78 },
      { name: "Bootstrap 5", level: 80 }
    ]
  },
  {
    category: "Back-End",
    icon: "bi-server",
    description: "La lógica detrás de la experiencia.",
    items: [
      { name: "Java", level: 75 },
      { name: "Spring Boot", level: 70 },
      { name: "Node.js", level: 65 }
    ]
  },
  {
    category: "Bases de Datos",
    icon: "bi-database",
    description: "Datos organizados, decisiones con contexto.",
    items: [
      { name: "PostgreSQL", level: 75 },
      { name: "Modelado Relacional & SQL", level: 78 }
    ]
  },
  {
    category: "Herramientas & IA",
    icon: "bi-cpu",
    description: "Un flujo de trabajo para experimentar mejor.",
    items: [
      { name: "Git & GitHub", level: 82 },
      { name: "Scrum & Metodologías Ágiles", level: 80 },
      { name: "IA aplicada al desarrollo", level: 85 }
    ]
  }
];