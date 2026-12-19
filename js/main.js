/* ============================================================
   El Diablo de Riosucio · interacciones de la página principal
   ============================================================ */

  const CONFIG = {
    whatsapp: "525619219350",
    email: "diabloderiosucio@gmail.com",
    instagram: "https://www.instagram.com/eldiabloderiosucio/"
  };

  // Enlaces de WhatsApp con mensaje precargado
  document.querySelectorAll("[data-wa]").forEach(el => {
    el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(el.dataset.wa || "Hola, me interesan sus servicios.");
  });

  // Cintillo: duplicar cada juego de palabras para el bucle sin costura
  document.querySelectorAll(".marq").forEach(m => { m.innerHTML += m.innerHTML; });

  // Año dinámico
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ===== Carrusel del hero (4 presentaciones) =====
  const carousel = document.getElementById("heroCarousel");
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".slide"));
    const tabs = Array.from(carousel.querySelectorAll(".tab"));
    const prevBtn = document.getElementById("carouselPrev");
    const nextBtn = document.getElementById("carouselNext");
    const pauseBtn = document.getElementById("carouselPause");
    const counter = document.getElementById("carouselCounter");
    const slidesWrap = carousel.querySelector(".slides");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = 0, timer = null, userPaused = false, hovering = false, keyFocus = false;

    const pad = n => (n < 10 ? "0" : "") + n;

    function isPaused() {
      return reduceMotion.matches || userPaused || hovering || keyFocus || document.hidden;
    }

    function syncUi() {
      carousel.classList.toggle("is-paused", isPaused());
      if (pauseBtn) {
        pauseBtn.hidden = reduceMotion.matches;
        pauseBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
        pauseBtn.setAttribute("aria-label", userPaused ? "Reanudar carrusel automático" : "Pausar carrusel automático");
        pauseBtn.title = userPaused ? "Reanudar" : "Pausar";
        pauseBtn.textContent = userPaused ? "▶" : "❚❚";
      }
    }

    function schedule() {
      clearTimeout(timer);
      syncUi();
      if (isPaused()) return;
      timer = setTimeout(() => go(current + 1), Number(tabs[current].dataset.dwell) || 9000);
    }

    function go(i, moveFocus) {
      current = (i + slides.length) % slides.length;
      slides.forEach((s, n) => {
        const on = n === current;
        s.classList.toggle("is-active", on);
        s.hidden = !on;
      });
      tabs.forEach((t, n) => {
        const on = n === current;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        if (on) {
          t.style.setProperty("--dwell", (Number(t.dataset.dwell) || 9000) + "ms");
          const bar = t.querySelector(".tab-bar i");
          if (bar) {
            bar.style.animation = "none";
            void bar.offsetWidth;
            bar.style.animation = "";
          }
        }
      });
      if (counter) counter.innerHTML = "<b>" + pad(current + 1) + "</b> / " + pad(slides.length);
      if (moveFocus) tabs[current].focus();
      schedule();
    }

    tabs.forEach((t, n) => {
      t.addEventListener("click", () => go(n));
      t.addEventListener("keydown", e => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          e.stopPropagation();
          go(n + (e.key === "ArrowRight" ? 1 : -1), true);
        } else if (e.key === "Home") {
          e.preventDefault(); e.stopPropagation(); go(0, true);
        } else if (e.key === "End") {
          e.preventDefault(); e.stopPropagation(); go(tabs.length - 1, true);
        }
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", () => go(current - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => go(current + 1));
    if (pauseBtn) pauseBtn.addEventListener("click", () => { userPaused = !userPaused; schedule(); });

    // Pausa al pasar el ratón (solo mouse, para no dejar pausado el carrusel en táctil)
    carousel.addEventListener("pointerenter", e => {
      if (e.pointerType !== "mouse") return;
      hovering = true; clearTimeout(timer); syncUi();
    });
    carousel.addEventListener("pointerleave", e => {
      if (e.pointerType !== "mouse") return;
      hovering = false; schedule();
    });

    // Pausa con foco de teclado dentro del carrusel
    carousel.addEventListener("focusin", e => {
      let visible = false;
      try { visible = e.target.matches(":focus-visible"); } catch (_) {}
      if (visible) { keyFocus = true; clearTimeout(timer); syncUi(); }
    });
    carousel.addEventListener("focusout", e => {
      if (keyFocus && !carousel.contains(e.relatedTarget)) { keyFocus = false; schedule(); }
    });

    // Flechas del teclado en cualquier parte del carrusel
    carousel.addEventListener("keydown", e => {
      if (e.target.closest && e.target.closest(".tab")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
    });

    // Swipe táctil horizontal
    let sx = 0, sy = 0, tracking = false;
    slidesWrap.addEventListener("touchstart", e => {
      if (e.touches.length !== 1) { tracking = false; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
    }, { passive: true });
    slidesWrap.addEventListener("touchend", e => {
      if (!tracking) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) go(current + (dx < 0 ? 1 : -1));
    }, { passive: true });

    const onMotionChange = () => { if (reduceMotion.matches) clearTimeout(timer); schedule(); };
    if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", onMotionChange);
    else if (reduceMotion.addListener) reduceMotion.addListener(onMotionChange);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { clearTimeout(timer); syncUi(); }
      else schedule();
    });

    go(0);
  }

  // ===== Demos de invitaciones: abrir el iframe dentro del móvil =====
  document.querySelectorAll("[data-demo]").forEach(card => {
    const frame = card.querySelector(".demo-frame");
    const screen = card.querySelector(".phone-screen");
    const launch = card.querySelector(".demo-launch");
    const closeBtn = card.querySelector(".demo-close");
    if (!frame || !screen || !launch) return;

    launch.setAttribute("aria-expanded", "false");

    function fitFrame() {
      if (!card.classList.contains("is-open")) return;
      const scale = screen.clientWidth / 390;
      frame.style.transform = "scale(" + scale + ")";
    }

    function openDemo() {
      if (card.classList.contains("is-open")) return;
      if (!frame.getAttribute("src")) frame.setAttribute("src", frame.dataset.src);
      card.classList.add("is-open");
      launch.setAttribute("aria-expanded", "true");
      fitFrame();
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function closeDemo() {
      if (!card.classList.contains("is-open")) return;
      card.classList.remove("is-open");
      launch.setAttribute("aria-expanded", "false");
      launch.focus({ preventScroll: true });
    }

    launch.addEventListener("click", openDemo);
    if (closeBtn) closeBtn.addEventListener("click", closeDemo);
    window.addEventListener("resize", fitFrame);
    if (window.ResizeObserver) new ResizeObserver(fitFrame).observe(screen);
  });

  // Mini brief → WhatsApp
  const form = document.getElementById("briefForm");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("briefName").value.trim();
      const type = document.getElementById("briefType").value;
      const date = document.getElementById("briefDate").value;
      let msg = "Hola, soy " + (name || "un vecino de Riosucio") + ". Me interesa: " + type;
      if (date) {
        const [y, m, d] = date.split("-");
        msg += " para el " + d + "/" + m + "/" + y;
      }
      msg += ". ¿Me pasan informes y disponibilidad?";
      document.getElementById("briefOut").textContent = "Mensaje listo: " + msg;
      window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
  }
