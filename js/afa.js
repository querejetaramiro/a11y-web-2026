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

  // Destacados: sin avance automático; se elige con la lista de la derecha.
  const hero = document.querySelector("[data-hero]");
  if (hero) {
    const slides = [...hero.querySelectorAll("[data-slide]")];
    const picks = [...hero.querySelectorAll("[data-pick]")];
    const live = hero.querySelector("[data-slide-status]");
    const show = (index, announce = true) => {
      slides.forEach((s, n) => { s.hidden = n !== index; });
      picks.forEach((p, n) => p.setAttribute("aria-current", String(n === index)));
      if (announce) {
        const title = slides[index].querySelector("h3").textContent;
        live.textContent = `Destacado ${index + 1} de ${slides.length}: ${title}`;
      }
    };
    picks.forEach((p, n) => p.addEventListener("click", () => show(n)));
    show(0, false);
  }

  // Carriles horizontales: los botones desplazan una "página" de tarjetas.
  document.querySelectorAll("[data-rail]").forEach(rail => {
    const track = rail.querySelector("[data-rail-track]");
    const prev = rail.querySelector("[data-rail-prev]");
    const next = rail.querySelector("[data-rail-next]");
    const update = () => {
      prev.setAttribute("aria-disabled", String(track.scrollLeft <= 8));
      next.setAttribute("aria-disabled", String(track.scrollLeft + track.clientWidth >= track.scrollWidth - 8));
    };
    const page = dir => track.scrollBy({ left: dir * track.clientWidth, behavior: "smooth" });
    prev.addEventListener("click", () => page(-1));
    next.addEventListener("click", () => page(1));
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
});
