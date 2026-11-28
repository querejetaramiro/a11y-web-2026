document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  // Menú desplegable (solo se oculta en pantallas angostas, ver afa.css)
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  if (toggle && menu) {
    const setOpen = open => {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Slider de destacados: sin avance automático, controles por botón.
  const slider = document.querySelector("[data-slider]");
  if (slider) {
    const slides = [...slider.querySelectorAll("[data-slide]")];
    const dots = [...slider.querySelectorAll("[data-dot]")];
    const live = slider.querySelector("[data-slide-status]");
    let index = 0;
    const show = (i, announce = true) => {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, n) => { s.hidden = n !== index; });
      dots.forEach((d, n) => d.setAttribute("aria-current", String(n === index)));
      if (announce) {
        const title = slides[index].querySelector("h3").textContent;
        live.textContent = `Destacado ${index + 1} de ${slides.length}: ${title}`;
      }
    };
    slider.querySelector("[data-prev]").addEventListener("click", () => show(index - 1));
    slider.querySelector("[data-next]").addEventListener("click", () => show(index + 1));
    dots.forEach((d, n) => d.addEventListener("click", () => show(n)));
    show(0, false);
  }
});
