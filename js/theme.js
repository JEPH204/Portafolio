// ===== Modo oscuro / claro =====
// El tema guardado ya se aplicó en el <head> (index.html) para evitar el parpadeo.
// Este archivo solo gestiona el botón. Los íconos luna y sol los alterna el CSS.

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  if (!button) return;

  // Refleja el estado actual en el botón (aria-pressed = modo claro activo)
  const sync = () => button.setAttribute("aria-pressed", String(root.dataset.theme === "light"));
  sync();

  button.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch (e) { /* sin almacenamiento: no se recuerda */ }
    sync();
  });
});