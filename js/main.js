/* ============================================================
   El Diablo de Riosucio · interacciones de la página principal
   ============================================================ */

  const CONFIG = {
    whatsapp: "525619219350",
    email: "diabloderiosucio@gmail.com",
    instagram: "https://www.instagram.com/eldiabloderiosucio/"
  };

  // ===== Analítica ligera =====
  // Los eventos quedan en window.dataLayer y en el evento "dd:track".
  // Si instalas GA4 (gtag), GTM, Plausible o Cloudflare Web Analytics, se conectan solos.
  window.dataLayer = window.dataLayer || [];
  const track = (event, params) => {
    const payload = Object.assign({ event }, params || {});
    window.dataLayer.push(payload);
    if (typeof window.gtag === "function") window.gtag("event", event, payload);
    if (typeof window.plausible === "function") window.plausible(event, { props: params || {} });
    document.dispatchEvent(new CustomEvent("dd:track", { detail: payload }));
  };
  window.ddTrack = track;

  // Enlaces de WhatsApp con mensaje precargado + medición de clics
  document.querySelectorAll("[data-wa]").forEach(el => {
    el.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(el.dataset.wa || "Hola, me interesan sus servicios.");
    el.addEventListener("click", () => {
      const seccion = el.closest("section")?.id || (el.closest("footer") ? "footer" : el.classList.contains("wa-float") ? "flotante" : "general");
      track("whatsapp_click", { label: el.dataset.waLabel || (el.textContent || "").trim().slice(0, 60), section: seccion });
    });
  });

  // Demos, correo y teléfono
  document.querySelectorAll("[data-demo]").forEach(el => {
    el.addEventListener("click", () => track("demo_open", { demo: el.dataset.demo || "desconocido" }));
  });
  document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
    el.addEventListener("click", () => track("email_click", { section: el.closest("section")?.id || "general" }));
  });
  document.querySelectorAll('a[href^="tel:"]').forEach(el => {
    el.addEventListener("click", () => track("call_click", {}));
  });

  // Profundidad de scroll (50 % y 90 %)
  const scrollMarks = { 50: false, 90: false };
  window.addEventListener("scroll", () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (total <= 0) return;
    const pct = Math.round((window.scrollY / total) * 100);
    [50, 90].forEach(m => {
      if (!scrollMarks[m] && pct >= m) { scrollMarks[m] = true; track("scroll_depth", { percent: m }); }
    });
  }, { passive: true });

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
    const slidesWrap = carousel.querySelector(".slides");
    const heroSection = carousel.closest(".hero");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = 0, timer = null, userPaused = false, hovering = false, keyFocus = false;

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
      if (heroSection) heroSection.classList.toggle("hero--boda", current === 0);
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

  // ===== Video del taller (Personalización) =====
  const tallerVideo = document.getElementById("tallerVideo");
  if (tallerVideo) {
    const tallerFrame = tallerVideo.closest(".taller-frame");
    const tallerToggle = document.getElementById("tallerToggle");
    const tallerBar = document.getElementById("tallerBar");
    const tallerTime = document.getElementById("tallerTime");
    const tallerSteps = Array.from(document.querySelectorAll(".taller-step"));
    const tallerReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tallerRaf = 0, tallerVisible = false;

    const fmtTime = (s) => {
      const v = Math.max(0, Math.floor(Number.isFinite(s) ? s : 0));
      return String(Math.floor(v / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0");
    };

    function syncTaller() {
      const dur = Number.isFinite(tallerVideo.duration) && tallerVideo.duration > 0 ? tallerVideo.duration : 24.4;
      if (tallerBar) tallerBar.style.width = Math.min(100, (tallerVideo.currentTime / dur) * 100) + "%";
      if (tallerTime) tallerTime.textContent = fmtTime(tallerVideo.currentTime) + " / " + fmtTime(dur);
      tallerSteps.forEach((step) => {
        const a = Number(step.dataset.start) || 0;
        const b = Number(step.dataset.end) || 0;
        const active = tallerVideo.currentTime >= a && tallerVideo.currentTime < b;
        step.classList.toggle("is-active", active);
        if (active) step.setAttribute("aria-current", "step");
        else step.removeAttribute("aria-current");
      });
    }

    function markTallerPaused(paused) {
      if (tallerFrame) tallerFrame.classList.toggle("is-paused", paused);
      if (tallerToggle) {
        tallerToggle.setAttribute("aria-pressed", paused ? "true" : "false");
        tallerToggle.setAttribute("aria-label", paused ? "Reproducir video del proceso" : "Pausar video del proceso");
      }
    }

    function loopTaller() {
      syncTaller();
      if (!tallerVideo.paused) tallerRaf = requestAnimationFrame(loopTaller);
    }

    function playTaller() {
      const p = tallerVideo.play();
      if (p && typeof p.catch === "function") p.catch(() => { markTallerPaused(true); });
    }

    tallerVideo.addEventListener("play", () => {
      markTallerPaused(false);
      cancelAnimationFrame(tallerRaf);
      tallerRaf = requestAnimationFrame(loopTaller);
      if (!tallerVideo.dataset.tracked) {
        tallerVideo.dataset.tracked = "1";
        track("taller_video_play", { section: "personalizacion" });
      }
    });
    tallerVideo.addEventListener("pause", () => {
      markTallerPaused(true);
      cancelAnimationFrame(tallerRaf);
      syncTaller();
    });
    tallerVideo.addEventListener("timeupdate", syncTaller);
    tallerVideo.addEventListener("loadedmetadata", syncTaller);

    if (tallerToggle) {
      tallerToggle.addEventListener("click", () => {
        if (tallerVideo.paused) playTaller();
        else tallerVideo.pause();
      });
    }

    tallerSteps.forEach((step) => {
      step.addEventListener("click", () => {
        const start = Number(step.dataset.start) || 0;
        try { tallerVideo.currentTime = start + 0.02; } catch (_) {}
        syncTaller();
        playTaller();
      });
    });

    if ("IntersectionObserver" in window) {
      const tallerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          tallerVisible = entry.isIntersecting;
          if (tallerReduce.matches) { tallerVideo.pause(); return; }
          if (tallerVisible) playTaller();
          else tallerVideo.pause();
        });
      }, { threshold: 0.35 });
      tallerObserver.observe(tallerFrame || tallerVideo);
    } else if (!tallerReduce.matches) {
      playTaller();
    }

    const onTallerMotionChange = () => {
      if (tallerReduce.matches) { tallerVideo.pause(); }
      else if (tallerVisible) playTaller();
    };
    if (tallerReduce.addEventListener) tallerReduce.addEventListener("change", onTallerMotionChange);
    else if (tallerReduce.addListener) tallerReduce.addListener(onTallerMotionChange);

    if (tallerReduce.matches) tallerVideo.pause();
    markTallerPaused(tallerVideo.paused);
    syncTaller();
  }

  // Mini brief → WhatsApp (con validación y medición)
  const form = document.getElementById("briefForm");
  if (form) {
    const out = document.getElementById("briefOut");
    const nameInput = document.getElementById("briefName");
    const typeSelect = document.getElementById("briefType");
    const dateInput = document.getElementById("briefDate");
    const hp = document.getElementById("briefCompany");

    nameInput.setAttribute("aria-describedby", "briefOut");

    form.addEventListener("submit", e => {
      e.preventDefault();
      if (hp && hp.value.trim()) return; // trampa para bots
      const name = nameInput.value.trim();
      if (name.length < 2) {
        nameInput.setAttribute("aria-invalid", "true");
        out.className = "brief-out is-error";
        out.textContent = "Escribe tu nombre para armar tu mensaje.";
        nameInput.focus();
        return;
      }
      nameInput.removeAttribute("aria-invalid");
      const type = typeSelect.value;
      const date = dateInput.value;
      let msg = "Hola, soy " + name + ". Me interesa: " + type;
      if (date) {
        const [y, m, d] = date.split("-");
        msg += " para el " + d + "/" + m + "/" + y;
      }
      msg += ". ¿Me pasan informes y disponibilidad?";
      const url = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);

      out.className = "brief-out";
      out.textContent = "";
      const strong = document.createElement("strong");
      strong.textContent = "Mensaje listo. ";
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Si no se abrió WhatsApp, toca aquí.";
      out.append(strong, "Se abrió WhatsApp con tu texto; tú decides si lo envías. ", link);

      track("lead_whatsapp_open", { service: type, has_date: Boolean(date) });
      window.open(url, "_blank", "noopener");
    });

    nameInput.addEventListener("input", () => {
      if (nameInput.getAttribute("aria-invalid")) {
        nameInput.removeAttribute("aria-invalid");
        out.className = "brief-out";
        out.textContent = "";
      }
    });
  }
