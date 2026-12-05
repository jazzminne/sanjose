/* =========================================================
   ✏️ CONFIGURACIÓN: edita solo este bloque
   ========================================================= */
const CONFIG = {
  // WhatsApp: código de país + número, sin espacios ni signos (México: 52 + 10 dígitos)
  whatsapp: "529995165774",
  whatsappVisible: "999 516 5774",
  // Teléfono para llamadas
  telefono: "+529995165774",
  telefonoVisible: "999 516 5774",
  // Mensaje por defecto si un botón no trae uno propio
  mensaje: "Hola, quiero información",
  // Página de Facebook (pega la dirección completa; vacío = el enlace lleva a Contacto)
  facebook: "https://www.facebook.com/profile.php?id=61585059194006",
};

document.querySelectorAll("[data-facebook]").forEach((a) => {
  if (!CONFIG.facebook) return;
  a.href = CONFIG.facebook;
  a.target = "_blank";
  a.rel = "noopener";
});

/* ---------- Enlaces de WhatsApp y teléfono ---------- */
document.querySelectorAll("[data-wa]").forEach((a) => {
  const texto = a.dataset.wa || CONFIG.mensaje;
  a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
  a.target = "_blank";
  a.rel = "noopener";
});
document.querySelectorAll("[data-tel]").forEach((a) => (a.href = `tel:${CONFIG.telefono}`));
document.querySelectorAll("[data-tel-texto]").forEach((el) => (el.textContent = CONFIG.telefonoVisible));
document.querySelectorAll("[data-wa-texto]").forEach((el) => (el.textContent = CONFIG.whatsappVisible));

/* ---------- Menú en celular ---------- */
const menuBtn = document.getElementById("menuBtn");
const cerrarMenu = () => {
  document.body.classList.remove("menu-abierto");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Abrir menú");
};
menuBtn.addEventListener("click", () => {
  const abierto = document.body.classList.toggle("menu-abierto");
  menuBtn.setAttribute("aria-expanded", String(abierto));
  menuBtn.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});
document.querySelectorAll("#nav a").forEach((a) => a.addEventListener("click", cerrarMenu));
document.addEventListener("keydown", (e) => e.key === "Escape" && cerrarMenu());

/* ---------- Sombra del encabezado y barra móvil ---------- */
const header = document.getElementById("header");
const barra = document.getElementById("barraMovil");
const heroBotones = document.querySelector(".hero__botones");
const alDesplazar = () => {
  header.classList.toggle("con-sombra", window.scrollY > 10);
  const fondoHero = heroBotones.getBoundingClientRect().bottom;
  const contacto = document.getElementById("contacto").getBoundingClientRect();
  const enContacto = contacto.top < window.innerHeight * 0.6 && contacto.bottom > 0;
  barra.classList.toggle("visible", fondoHero < 0 && !enContacto);
};
window.addEventListener("scroll", alDesplazar, { passive: true });
alDesplazar();

/* ---------- Menú: marcar la sección visible ---------- */
const enlaces = [...document.querySelectorAll('.nav a[href^="#"]:not(.btn)')];
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((en) => {
      if (!en.isIntersecting) return;
      enlaces.forEach((a) => a.classList.toggle("activo", a.getAttribute("href") === `#${en.target.id}`));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => observador.observe(s));

/* ---------- Horario: resaltar el día de hoy ---------- */
const hoy = new Date().getDay();
document.querySelectorAll(".horario [data-dias]").forEach((fila) => {
  if (fila.dataset.dias.split(",").map(Number).includes(hoy)) fila.classList.add("hoy");
});

document.getElementById("anio").textContent = new Date().getFullYear();
