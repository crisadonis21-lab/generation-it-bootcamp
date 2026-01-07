(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Año en footer
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menú móvil
  const toggle = $(".nav-toggle");
  const nav = $("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Cerrar menú al hacer click en un link (móvil)
    $$("#site-nav a").forEach(a => {
      a.addEventListener("click", () => {
        if (nav.classList.contains("open")) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // Link activo según la URL
  const path = (location.pathname || "").split("/").pop() || "index.html";
  $$("#site-nav a").forEach(a => {
    const href = (a.getAttribute("href") || "").split("/").pop();
    if (href === path) a.classList.add("active");
  });

  // Back to top
  const toTop = $(".to-top");
  if (toTop) {
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // "Descargar" demo (genera un archivo de texto)
  const dlBtn = document.querySelector("[data-download='temario']");
  if (dlBtn) {
    dlBtn.addEventListener("click", () => {
      const content = [
        "Generation - Bootcamp Soporte IT (Temario - Demo)",
        "",
        "• Fundamentos de soporte y troubleshooting",
        "• Sistemas operativos (Windows/Linux básico)",
        "• Redes (IP, DNS, DHCP, Wi-Fi)",
        "• Ticketing, SLAs y documentación",
        "• Atención al usuario y comunicación",
        "",
        "Este archivo es una demostración generada con JavaScript."
      ].join("\n");

      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "temario-generation-soporte-it.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  // Acordeón FAQ
  $$(".ac-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".ac-item");
      if (!item) return;
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // Filtro de módulos (curriculum)
  const pills = $$(".pill");
  const moduleCards = $$(".module");
  if (pills.length && moduleCards.length) {
    pills.forEach(p => {
      p.addEventListener("click", () => {
        pills.forEach(x => x.classList.remove("active"));
        p.classList.add("active");
        const filter = p.dataset.filter;

        moduleCards.forEach(card => {
          const cat = card.dataset.cat;
          const show = filter === "all" || filter === cat;
          card.style.display = show ? "" : "none";
        });
      });
    });
  }

  // Formulario contacto (validación simple)
  const form = $("#contact-form");
  if (form) {
    const status = $("#form-status");
    const setError = (id, msg) => {
      const el = $("#" + id);
      if (el) el.textContent = msg || "";
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = $("#name")?.value.trim() || "";
      const email = $("#email")?.value.trim() || "";
      const topic = $("#topic")?.value || "";
      const message = $("#message")?.value.trim() || "";

      let ok = true;

      setError("err-name", "");
      setError("err-email", "");
      setError("err-topic", "");
      setError("err-message", "");
      if (status) status.innerHTML = "";

      if (name.length < 2) { ok = false; setError("err-name", "Escribe tu nombre (mínimo 2 caracteres)."); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { ok = false; setError("err-email", "Escribe un correo válido."); }
      if (!topic) { ok = false; setError("err-topic", "Selecciona un tema."); }
      if (message.length < 10) { ok = false; setError("err-message", "Cuéntanos más (mínimo 10 caracteres)."); }

      if (!ok) return;

      // Simulación de envío (sin backend)
      const summary = `
        <div class="success" role="status">
          <strong>¡Mensaje enviado!</strong><br/>
          Gracias, ${escapeHtml(name)}. Te responderemos pronto al correo <strong>${escapeHtml(email)}</strong>.
        </div>`;
      if (status) status.innerHTML = summary;

      form.reset();
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    }[m]));
  }
})();