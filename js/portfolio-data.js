// Datos del portafolio
// Para agregar un proyecto o una habilidad, copia un objeto y cambia los valores.

const PORTFOLIO_PROJECTS = [
  {
    tag: "Reservas · Full-Stack",          // categoria corta que va arriba del título
    status: "wip",                        // "done" = Cerrado, "wip" = En curso
    title: "ParcheGol",
    subtitle: "Que dos equipos no lleguen a la misma cancha a la misma hora.",
    problem:
      "Muchas canchas manejan las reservas por chat y cuaderno, y un cruce de horario es un cliente molesto y una hora perdida.",
    solution:
      "El jugador ve qué horas están libres y reserva con su cuenta. El sistema rechaza choques y el dueño gestiona la agenda desde un panel.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "JavaScript", "Bootstrap 5"],
    image: "assets/images/projects/parchegol.jpg", // imagen pendiente por definir
    demoUrl: "",                           // vacio = ("Demo pronto")
    repoUrl: "https://github.com/JEPH204"  // Enlace directo al repositorio (aun por cuadrar)
  },
  {
    tag: "Productividad · Frontend",
    status: "wip",
    title: "Administrador de tareas",
    subtitle: "Una agenda que no se borra al cerrar la pestaña.",
    problem:                               // si se  quiere omitir al gun detalle se deja vacío ("")
      "Una lista suelta de pendientes no dice qué toca hoy ni qué se vence mañana, y es fácil borrar algo por error.",
    solution:
      "Organiza las tareas por fecha en un calendario, pide confirmación antes de eliminar y guarda todo en el navegador, sin cuenta ni servidor.",
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    image: "assets/images/projects/tareas.jpg",
    demoUrl: "",
    repoUrl: "https://github.com/JEPH204"  //
  }
];

// Habilidades por categoría: para agregar una, basta con escribir su nombre en la lista
const PORTFOLIO_SKILLS = [
  {
    category: "Front-End",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap 5", "Figma"]
  },
  {
    category: "Back-End & Datos",
    items: ["Java", "Spring Boot", "Python", "Flask", "PostgreSQL"]
  },
  {
    category: "Inteligencia Artificial",
    items: ["OpenAI GPT", "LangChain", "RAG", "Prompt Engineering", "Embeddings", "Pinecone"]
  },
  {
    category: "Herramientas & Métodos",
    items: [
      "Git & GitHub", "Scrum", "Extreme Programming (XP)", "Power Apps", "Power Automate",
      "SharePoint", "Power BI", "BPMN", "Levantamiento AS-IS", "Vistas de Arquitectura"
    ]
  }
];