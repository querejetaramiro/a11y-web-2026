
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("[data-search-form]");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const value = form.querySelector("input").value.trim();
    const status = form.querySelector("[role=status]");
    status.textContent = value ? `Búsqueda de ejemplo: ${value}. En esta maqueta no se consulta un servidor.` : "Ingresá un término para buscar.";
  });

  document.querySelectorAll("[data-carousel]").forEach(carousel => {
    const slides = [...carousel.querySelectorAll("[data-slide]")];
    const prev = carousel.querySelector("[data-prev]");
    const next = carousel.querySelector("[data-next]");
    const live = carousel.querySelector("[data-slide-status]");
    let index = 0;
    const show = (announce = true) => {
      slides.forEach((slide, i) => slide.hidden = i !== index);
      if (announce) live.textContent = `Elemento ${index + 1} de ${slides.length}`;
    };
    prev.addEventListener("click", () => { index = (index - 1 + slides.length) % slides.length; show(); });
    next.addEventListener("click", () => { index = (index + 1) % slides.length; show(); });
    show(false);
  });

  const contact = document.querySelector("[data-contact-form]");
  if (contact) contact.addEventListener("submit", e => {
    e.preventDefault();
    contact.querySelector("[role=status]").textContent = "Formulario validado localmente. Esta demostración no envía datos.";
  });
});
