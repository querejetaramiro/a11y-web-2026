
document.addEventListener("DOMContentLoaded", () => {
  // Buscador de ejemplo de la maqueta AFA: informa el resultado en una región de estado
  const form = document.querySelector("[data-search-form]");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const value = form.querySelector("input").value.trim();
    const status = form.querySelector("[role=status]");
    status.textContent = value ? `Búsqueda de ejemplo: ${value}. En esta maqueta no se consulta un servidor.` : "Ingresá un término para buscar.";
  });
});
