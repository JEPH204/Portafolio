// Cambio entre modo oscuro y modo claro con persistencia en el navegador

document.addEventListener("DOMContentLoaded", () => {
  const htmlElement = document.documentElement;
  const toggleButton = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  // Recupera el tema guardado si existe o inicia en oscuro
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  if (!toggleButton) return;

  // Alterna entre modo oscuro y claro al pulsar el boton central del dock
  toggleButton.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  // Aplica el tema y actualiza el icono de luna o sol
  function applyTheme(theme) {
    htmlElement.setAttribute("data-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☾" : "☀";
    }
  }
});