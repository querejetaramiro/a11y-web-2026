document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  // Menú principal en pantallas angostas (botón "Menú")
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  const setMenu = open => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));

  // Submenús: patrón de "disclosure" (botón + lista), no menú ARIA
  const subToggles = [...document.querySelectorAll("[data-sub-toggle]")];
  const closeSub = btn => {
    btn.setAttribute("aria-expanded", "false");
    document.getElementById(btn.getAttribute("aria-controls")).hidden = true;
  };
  subToggles.forEach(btn => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      subToggles.forEach(other => other !== btn && closeSub(other));
      btn.setAttribute("aria-expanded", String(open));
      document.getElementById(btn.getAttribute("aria-controls")).hidden = !open;
    });
  });

  // Escape cierra el submenú abierto (o el menú móvil) y devuelve el foco
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const openSub = subToggles.find(b => b.getAttribute("aria-expanded") === "true");
    if (openSub) { closeSub(openSub); openSub.focus(); return; }
    if (toggle.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
  });

  // Clic fuera o foco fuera de la navegación cierra los submenús
  document.addEventListener("click", e => {
    if (!e.target.closest(".cad-nav")) subToggles.forEach(closeSub);
  });
  menu.addEventListener("focusout", e => {
    if (!menu.contains(e.relatedTarget)) subToggles.forEach(closeSub);
  });

  // Buscador de ejemplo
  const search = document.querySelector("[data-search-form]");
  search.addEventListener("submit", e => {
    e.preventDefault();
    const value = search.querySelector("input").value.trim();
    search.querySelector("[role=status]").textContent = value
      ? `Búsqueda de ejemplo: ${value}. En esta maqueta no se consulta un servidor.`
      : "Ingresá un término para buscar.";
  });

  // Carril de destacadas: sin avance automático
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

  // Suscripción: validación accesible; cada error queda asociado a su campo
  // (aria-describedby + aria-invalid) y el foco va al primer campo con error.
  const sub = document.querySelector("[data-subscribe-form]");
  const status = sub.querySelector("[role=status]");
  const checks = [
    { input: sub.querySelector("#sus-nombre"), error: sub.querySelector("#sus-nombre-error"),
      test: el => el.value.trim() ? "" : "Error: ingresá tu nombre." },
    { input: sub.querySelector("#sus-email"), error: sub.querySelector("#sus-email-error"),
      test: el => !el.value.trim() ? "Error: ingresá tu correo electrónico."
        : !el.validity.valid ? "Error: el correo no tiene un formato válido. Ejemplo: nombre@dominio.com" : "" }
  ];
  sub.addEventListener("submit", e => {
    e.preventDefault();
    status.textContent = "";
    let first = null;
    checks.forEach(({ input, error, test }) => {
      const msg = test(input);
      error.textContent = msg;
      error.hidden = !msg;
      if (msg) { input.setAttribute("aria-invalid", "true"); first = first || input; }
      else input.removeAttribute("aria-invalid");
    });
    if (first) { first.focus(); return; }
    status.textContent = "Suscripción simulada: en esta maqueta no se envían datos.";
    sub.reset();
  });
});
