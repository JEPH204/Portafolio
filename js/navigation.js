// ===== Menú inferior: marca la sección visible =====

document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".dock__link");
  const sections = document.querySelectorAll("main section[id]");
  if (!links.length || !sections.length) return;

  // Activa el enlace cuyo href coincide con el id de la sección
  function setActive(id) {
    links.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "true"); // para lectores de pantalla
      else link.removeAttribute("aria-current");
    });
  }

  // Observa qué sección ocupa la franja central de la pantalla
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" } // franja angosta en el centro de la pantalla
  );

  sections.forEach((section) => observer.observe(section));
});