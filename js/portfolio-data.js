// ===== Datos del portafolio =====
// Para agregar un proyecto o una habilidad, copia un objeto y cambia los valores.
// main.js lee estas dos constantes y genera las tarjetas.

const PORTFOLIO_PROJECTS = [
  {
    tag: "Reservas · Full-Stack",          // categoría corta que va arriba del título
    status: "done",                        // "done" = Cerrado, "wip" = En curso
    title: "ParcheGol",
    subtitle: "Que dos equipos no lleguen a la misma cancha a la misma hora.",
    problem:
      "Muchas canchas manejan las reservas por chat y cuaderno, y un cruce de horario es un cliente molesto y una hora perdida.",
    solution:
      "El jugador ve qué horas están libres y reserva con su cuenta. El sistema rechaza choques y el dueño gestiona la agenda desde un panel.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "JavaScript", "Bootstrap 5"],
    image: "assets/images/projects/parchegol.jpg",
    demoUrl: "",                           // vacío = no se muestra el botón "Ver demo"
    repoUrl: "https://github.com/JEPH204",  // TODO: enlace directo al repositorio
    featured: true                         // true = tarjeta grande con imagen
  },
  {
    tag: "Productividad · Frontend",
    status: "done",
    title: "Administrador de tareas",
    subtitle: "Una agenda que no se borra al cerrar la pestaña.",
    problem:
      "Una lista suelta de pendientes no dice qué toca hoy ni qué se vence mañana, y es fácil borrar algo por error.",
    solution:
      "Organiza las tareas por fecha en un calendario, pide confirmación antes de eliminar y guarda todo en el navegador, sin cuenta ni servidor.",
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    image: "assets/images/projects/tareas.jpg",
    demoUrl: "",
    repoUrl: "https://github.com/JEPH204",
    featured: false
  },
  {
    tag: "Marca personal · Frontend",
    status: "wip",
    title: "Este portafolio",
    subtitle: "Hecho a mano, sin plantillas ni frameworks.",
    problem: "",                           // vacío = la tarjeta muestra solo la solución
    solution:
      "HTML, CSS y JavaScript puros, con los datos separados de la vista, modo claro y oscuro con variables y un menú que marca la sección activa.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "",
    demoUrl: "",
    repoUrl: "https://github.com/JEPH204/Portafolio",
    featured: false
  }
];

// Habilidades por categoría: qué hice con cada tecnología (use) y dónde (where)
const PORTFOLIO_SKILLS = [
  {
    category: "Front-End",
    items: [
      { name: "HTML5 & CSS3", use: "Maquetación responsive con Grid y Flexbox, sin plantillas.", where: "Este portafolio" },
      { name: "JavaScript (ES6+)", use: "Lógica del calendario, validaciones y guardado en LocalStorage.", where: "Tareas" },
      { name: "Bootstrap 5", use: "Panel administrativo y formularios de reserva.", where: "ParcheGol" }
    ]
  },
  {
    category: "Back-End",
    items: [
      { name: "Java", use: "Entidades y reglas de negocio con programación orientada a objetos.", where: "ParcheGol" },
      { name: "Spring Boot", use: "Autenticación de usuarios y validación que impide reservas cruzadas.", where: "ParcheGol" },
      { name: "Node.js", use: "Servidores y APIs REST sencillas en ejercicios prácticos.", where: "Bootcamp" } // TODO: verifica
    ]
  },
  {
    category: "Bases de datos",
    items: [
      { name: "PostgreSQL", use: "Persistencia de usuarios, canchas y reservas.", where: "ParcheGol" },
      { name: "Modelado relacional & SQL", use: "Diseño de tablas y consultas de disponibilidad por horario.", where: "ParcheGol" }
    ]
  },
  {
    category: "Herramientas & IA",
    items: [
      { name: "Git & GitHub", use: "Control de versiones y repositorio público de cada proyecto.", where: "Todos" },
      { name: "Scrum", use: "Trabajo por sprints con tablero de tareas en equipo.", where: "Bootcamp" },            // TODO: verifica
      { name: "IA aplicada al desarrollo", use: "Asistentes para depurar y comparar soluciones; reviso lo que entra al código.", where: "Todos" } // TODO: verifica
    ]
  }
];