// Resalta la seccion activa en el dock con efecto glass sin modificar su tamano

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".dock-link");
  const sections = document.querySelectorAll("section[id]");

  if (!navLinks.length || !sections.length) return;

  // Marca el enlace correspondiente a la seccion visible en pantalla
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -45% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
});