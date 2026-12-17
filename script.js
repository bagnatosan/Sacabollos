/* =========================================================
   CONFIGURACIÓN FÁCIL DEL SITIO
   Editá estos valores para actualizar WhatsApp, marca o redes.
========================================================= */
const SITE_CONFIG = {
  brandName: "SACABOLLOS",
  whatsappNumber: "5491123785347", // Formato internacional sin + ni espacios
  whatsappDisplay: "+54 9 11 2378-5347",
  whatsappMessage: "Hola, quiero cotizar un trabajo para mi auto. ¿Me pasás info?",
  instagramHandle: "santi_bagnato",
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Año actual automático en el footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Aplicar configuración de WhatsApp, marca e Instagram
  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage
  )}`;

  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.setAttribute("href", waUrl);
  });

  document.querySelectorAll("[data-phone-link]").forEach((el) => {
    el.setAttribute("href", `tel:+${SITE_CONFIG.whatsappNumber}`);
    el.textContent = SITE_CONFIG.whatsappDisplay;
  });

  document.querySelectorAll("[data-instagram-link]").forEach((el) => {
    el.setAttribute("href", `https://www.instagram.com/${SITE_CONFIG.instagramHandle}/`);
    el.textContent = `Instagram @${SITE_CONFIG.instagramHandle}`;
  });

  document.querySelectorAll("[data-config-brand]").forEach((el) => {
    el.textContent = SITE_CONFIG.brandName;
  });

  // 3. Navbar: fondo con blur al scrollear + Parallax suave en el Hero
  const header = document.querySelector(".site-header");
  const heroBg = document.querySelector(".hero-bg");
  let ticking = false;

  const updateOnScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", y > 24);
    }
    if (heroBg && y < window.innerHeight * 1.2) {
      heroBg.style.transform = `translate3d(0, ${y * 0.28}px, 0)`;
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();

  // 4. Menú hamburguesa mobile
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (navToggle && mobileMenu) {
    const toggleMenu = (open) => {
      const isOpen = typeof open === "boolean" ? open : mobileMenu.hasAttribute("hidden");
      if (isOpen) {
        mobileMenu.removeAttribute("hidden");
        navToggle.setAttribute("aria-expanded", "true");
        navToggle.setAttribute("aria-label", "Cerrar menú");
      } else {
        mobileMenu.setAttribute("hidden", "");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Abrir menú");
      }
    };

    navToggle.addEventListener("click", () => toggleMenu());

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleMenu(false));
    });
  }
});
