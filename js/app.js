/* =============================================================
   EscápulaCare — Control de la aplicación (navegación, filtros,
   acordeones, pestañas multimedia y carga diferida de YouTube).
   Sin dependencias. Depende de data.js y components.js.
   ============================================================= */
(function () {
  "use strict";

  const state = {
    section: SECCIONES[0].id,
    sub: "gimnasio",
    muscle: {
      fortalecimiento: new Set(),
      movilidad: new Set(),
      estiramiento: new Set()
    }
  };

  const appEl = document.getElementById("app");
  const navEl = document.getElementById("bottomNav");
  const disTgl = document.getElementById("disclaimerToggle");
  const disBody = document.getElementById("disclaimerBody");

  function renderNav() {
    navEl.innerHTML = renderNavBar(state.section);
  }

  function renderContent() {
    appEl.innerHTML = renderSection(state.section, {
      sub: state.sub,
      selected: state.muscle[state.section] || new Set()
    });
    attachMediaErrorHandlers();
  }

  function refresh() {
    renderNav();
    renderContent();
  }

  function switchSection(id) {
    state.section = id;
    renderNav();
    renderContent();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function setSub(sub) {
    state.sub = sub;
    syncSegControl();
    updateCards("fortalecimiento");
  }

  function toggleMuscle(m, cat) {
    const set = state.muscle[cat];
    if (!set) return;
    if (m === "*") set.clear();
    else if (set.has(m)) set.delete(m);
    else set.add(m);
    syncChips(cat);
    updateCards(cat);
  }

  function syncSegControl() {
    document.querySelectorAll(".seg-btn").forEach(function (b) {
      const on = b.dataset.sub === state.sub;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  function syncChips(cat) {
    const set = state.muscle[cat];
    document.querySelectorAll('.chips[data-cat="' + cat + '"] .chip').forEach(function (c) {
      const on = c.dataset.musculo === "*" ? set.size === 0 : set.has(c.dataset.musculo);
      c.classList.toggle("is-active", on);
    });
  }

  function updateCards(cat) {
    const container = document.getElementById("cards-" + cat);
    if (!container) return;
    container.innerHTML = renderCards(cat, state.sub, state.muscle[cat]);
    attachMediaErrorHandlers();
  }

  function attachMediaErrorHandlers() {
    document.querySelectorAll(".media-img").forEach(function (img) {
      img.addEventListener("error", function () {
        if (this.dataset.fallback) return;
        this.dataset.fallback = "1";
        this.src = placeholderURI(this.dataset.label);
      });
    });

    document.querySelectorAll(".media-gif").forEach(function (gif) {
      gif.addEventListener("error", function () {
        const media = this.closest(".media");
        if (!media) return;
        const tab = media.querySelector('.media-tab[data-tab="animacion"]');
        const pane = media.querySelector('.media-pane[data-pane="animacion"]');
        if (tab) tab.remove();
        if (pane) pane.remove();
        const ilTab = media.querySelector('.media-tab[data-tab="ilustracion"]');
        if (ilTab) {
          media.querySelectorAll(".media-tab").forEach(function (t) {
            const on = t === ilTab;
            t.classList.toggle("is-active", on);
            t.setAttribute("aria-selected", on ? "true" : "false");
          });
          media.querySelectorAll(".media-pane").forEach(function (p) {
            const on = p.dataset.pane === "ilustracion";
            p.classList.toggle("is-active", on);
            p.hidden = !on;
          });
        }
      });
    });
  }

  function toggleAccordion(btn) {
    const targetId = btn.getAttribute("aria-controls");
    const body = document.getElementById(targetId);
    if (!body) return;
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", expanded ? "false" : "true");
    body.hidden = expanded;
  }

  function switchMediaTab(tab) {
    const media = tab.closest(".media");
    if (!media) return;
    media.querySelectorAll(".media-tab").forEach(function (t) {
      const on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    media.querySelectorAll(".media-pane").forEach(function (p) {
      const on = p.dataset.pane === tab.dataset.tab;
      p.classList.toggle("is-active", on);
      p.hidden = !on;
    });
  }

  function toggleCard(btn) {
    const targetId = btn.getAttribute("aria-controls");
    const body = document.getElementById(targetId);
    if (!body) return;
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const next = !expanded;
    btn.setAttribute("aria-expanded", next ? "true" : "false");
    btn.setAttribute("aria-label", (next ? "Contraer " : "Expandir ") + btn.dataset.titulo);
    body.hidden = !next;
  }

  function loadYouTube(btn) {
    const facade = btn.closest(".yt-facade");
    if (!facade) return;
    const id = facade.dataset.youtubeId;
    const title = facade.dataset.title;
    const iframe = document.createElement("iframe");
    iframe.className = "yt-iframe";
    iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    iframe.title = title;
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    iframe.setAttribute("frameborder", "0");
    iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
    iframe.setAttribute("allowfullscreen", "");

    const wrapper = document.createElement("div");
    wrapper.className = "yt-player";
    wrapper.appendChild(iframe);

    const link = document.createElement("a");
    link.className = "yt-fallback";
    link.href = "https://www.youtube.com/watch?v=" + id;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "¿No se reproduce? Ver en YouTube";
    wrapper.appendChild(link);

    facade.replaceWith(wrapper);
  }

  document.addEventListener("click", function (e) {
    const nav = e.target.closest(".nav-btn");
    if (nav) {
      switchSection(nav.dataset.section);
      return;
    }
    const seg = e.target.closest(".seg-btn");
    if (seg) {
      setSub(seg.dataset.sub);
      return;
    }
    const chip = e.target.closest(".chip");
    if (chip) {
      const group = chip.closest(".chips");
      toggleMuscle(chip.dataset.musculo, group.dataset.cat);
      return;
    }
    const acc = e.target.closest(".accordion__toggle");
    if (acc) {
      toggleAccordion(acc);
      return;
    }
    const cardToggle = e.target.closest(".card__toggle");
    if (cardToggle) {
      toggleCard(cardToggle);
      return;
    }
    const tab = e.target.closest(".media-tab");
    if (tab) {
      switchMediaTab(tab);
      return;
    }
    const play = e.target.closest(".yt-play");
    if (play) {
      loadYouTube(play);
      return;
    }
  });

  disTgl.addEventListener("click", function () {
    const expanded = disTgl.getAttribute("aria-expanded") === "true";
    disTgl.setAttribute("aria-expanded", expanded ? "false" : "true");
    disBody.hidden = expanded;
  });

  refresh();
})();
