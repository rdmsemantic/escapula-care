/* =============================================================
   EscápulaCare — Renderizado dinámico (nav, secciones, tarjetas,
   filtros, acordeones y multimedia). Funciones globales usadas
   por app.js. Depende de las constantes definidas en data.js.
   ============================================================= */

/* Escape básico de HTML para insertar texto de forma segura. */
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* Envuelve un texto en líneas de como máximo `max` caracteres. */
function wrapText(text, max) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const candidate = cur ? cur + " " + w : w;
    if (candidate.length > max && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = candidate;
    }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [String(text)];
}

/* Genera una imagen SVG (data URI) como marcador de posición. */
function placeholderURI(label) {
  const safe = esc(label || "Multimedia");
  const lines = wrapText(safe, 30);
  const y0 = 200 - ((lines.length - 1) * 14);
  const tspans = lines
    .map(function (l, i) {
      return '<tspan x="320" y="' + (y0 + i * 30) + '">' + l + "</tspan>";
    })
    .join("");
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">' +
    '<rect width="640" height="400" fill="#eef3f7"/>' +
    '<rect x="2" y="2" width="636" height="396" fill="none" stroke="#c6d4df" stroke-width="2"/>' +
    '<circle cx="320" cy="110" r="46" fill="none" stroke="#9fb2c2" stroke-width="4"/>' +
    '<path d="M320 84 v52 M294 110 h52" stroke="#9fb2c2" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<text font-family="system-ui, sans-serif" font-size="24" fill="#5b6b7a" text-anchor="middle">' +
    tspans +
    "</text></svg>";
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

/* ---------- Navegación inferior ---------- */
function renderNavBar(active) {
  return SECCIONES.map(function (s) {
    return (
      '<button type="button" class="nav-btn ' + (s.id === active ? "is-active" : "") + '" data-section="' + esc(s.id) + '" aria-label="' + esc(s.titulo) + '">' +
      '<span class="nav-btn__icon" aria-hidden="true">' + s.icon + "</span>" +
      '<span class="nav-btn__label">' + esc(s.titulo) + "</span>" +
      "</button>"
    );
  }).join("");
}

/* ---------- Utilidades de render ---------- */
function renderList(arr) {
  return "<ul>" + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
}

function renderPautas() {
  return (
    '<ul class="pautas">' +
    PAUTAS.map(function (p) {
      return "<li><strong>" + esc(p.k) + ":</strong> " + esc(p.v) + "</li>";
    }).join("") +
    "</ul>"
  );
}

function renderAccordion(id, titulo, bodyHtml) {
  return (
    '<div class="accordion">' +
    '<button type="button" class="accordion__toggle" aria-expanded="false" aria-controls="acc-' + esc(id) + '">' +
    "<span>" + esc(titulo) + '</span><span class="accordion__chevron" aria-hidden="true">▾</span>' +
    "</button>" +
    '<div class="accordion__body" id="acc-' + esc(id) + '" hidden>' + bodyHtml + "</div>" +
    "</div>"
  );
}

function renderRedFlags() {
  return (
    '<div class="redflags">' +
    '<button type="button" class="redflags__toggle accordion__toggle" aria-expanded="true" aria-controls="redflags-body">' +
    '<span>🚨 Señales de alarma — para y consulta si…</span><span class="accordion__chevron" aria-hidden="true">▾</span>' +
    "</button>" +
    '<div class="redflags__body" id="redflags-body">' + renderList(RED_FLAGS) + "</div>" +
    "</div>"
  );
}

/* Músculos presentes en los ejercicios de una categoría. */
function musclesFor(categoria) {
  const set = new Set();
  EJERCICIOS.forEach(function (e) {
    if (e.categoria !== categoria) return;
    e.musculosPrincipales.forEach(function (m) { set.add(m); });
    e.musculosSecundarios.forEach(function (m) { set.add(m); });
  });
  return MUSCULOS.filter(function (m) { return set.has(m); });
}

function renderChips(categoria, selected) {
  const muscles = musclesFor(categoria);
  if (!muscles.length) return "";
  const all =
    '<button type="button" class="chip ' + (selected.size === 0 ? "is-active" : "") + '" data-musculo="*">Todos</button>';
  const rest = muscles
    .map(function (m) {
      return (
        '<button type="button" class="chip ' + (selected.has(m) ? "is-active" : "") + '" data-musculo="' + esc(m) + '">' + esc(m) + "</button>"
      );
    })
    .join("");
  return (
    '<div class="chips" role="group" aria-label="Filtrar por músculo" data-cat="' + esc(categoria) + '">' + all + rest + "</div>"
  );
}

/* ---------- Tarjetas de ejercicio ---------- */
function entornoTag(e) {
  if (e.categoria === "fortalecimiento") {
    return e.subcategoria === "gimnasio" ? { label: "Gimnasio", cls: "tag--gimnasio" } : { label: "Banda", cls: "tag--casa" };
  }
  if (e.categoria === "movilidad") return { label: "Movilidad", cls: "tag--movilidad" };
  return { label: "Estiramiento", cls: "tag--estiramiento" };
}

function renderMedia(e) {
  const hasYt = !!e.media.youtubeId && !/^PENDIENTE/.test(String(e.media.youtubeId));
  const hasGif = !!e.media.gifLocal;
  const hasVideo = !!e.media.videoMp4;
  const poster = placeholderURI(e.titulo);
  const localFile = window.location.protocol === "file:";

  const tabs =
    '<button type="button" class="media-tab is-active" role="tab" aria-selected="true" data-tab="ilustracion">Ilustración</button>' +
    (hasGif
      ? '<button type="button" class="media-tab" role="tab" aria-selected="false" data-tab="animacion">Animación</button>'
      : "") +
    (hasVideo
      ? '<button type="button" class="media-tab" role="tab" aria-selected="false" data-tab="video">Vídeo local</button>'
      : "") +
    (hasYt
      ? '<button type="button" class="media-tab" role="tab" aria-selected="false" data-tab="youtube">Vídeo guía</button>'
      : "");

  const gifPane = hasGif
    ? '<div class="media-pane" data-pane="animacion" hidden>' +
      '<img class="media-gif" data-label="' + esc(e.titulo) + '" src="' + esc(e.media.gifLocal) + '" alt="Animación de ' + esc(e.titulo) + '" loading="lazy">' +
      "</div>"
    : "";

  const videoPane = hasVideo
    ? '<div class="media-pane" data-pane="video" hidden>' +
      '<video class="exercise-video" controls loop muted playsinline preload="none" poster="' + esc(e.media.imagenLocal) + '" style="background-image:url(\'' + poster + '\');background-size:cover;background-position:center;">' +
      '<source src="' + esc(e.media.videoMp4) + '" type="video/mp4">' +
      "Tu navegador no soporta la reproducción de vídeo HTML5." +
      "</video>" +
      '<p class="media-note">Vídeo local pendiente de añadir en <code>assets/videos/</code>.</p>' +
      "</div>"
    : "";

  let ytPane = "";
  if (hasYt) {
    const id = esc(e.media.youtubeId);
    const directUrl = "https://www.youtube.com/watch?v=" + id;
    if (localFile) {
      ytPane =
        '<div class="media-pane" data-pane="youtube" hidden>' +
        '<div class="yt-notice">' +
        '<p><strong>El vídeo no se puede incrustar abriendo el archivo localmente.</strong></p>' +
        '<p>YouTube requiere que la web se sirva por HTTP. Abre esta carpeta con un servidor local (por ejemplo <code>python -m http.server</code> o <code>npx serve</code>) o reproduce el vídeo directamente en YouTube.</p>' +
        '<a class="yt-link" href="' + directUrl + '" target="_blank" rel="noopener">▶ Ver vídeo en YouTube</a>' +
        "</div></div>";
    } else {
      ytPane =
        '<div class="media-pane" data-pane="youtube" hidden>' +
        '<div class="yt-facade" data-youtube-id="' + id + '" data-title="' + esc(e.titulo) + '">' +
        '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="Miniatura del vídeo de referencia" loading="lazy">' +
        '<button type="button" class="yt-play" aria-label="Reproducir vídeo de YouTube">▶</button>' +
        "</div></div>";
    }
  }

  return (
    '<div class="media">' +
    '<div class="media-tabs" role="tablist" aria-label="Vista multimedia">' + tabs + "</div>" +
    '<div class="media-panes">' +
    '<div class="media-pane is-active" data-pane="ilustracion">' +
    '<img class="media-img" data-img="' + esc(e.media.imagenLocal) + '" data-label="' + esc(e.titulo) + '" src="' + esc(e.media.imagenLocal) + '" alt="Ilustración de ' + esc(e.titulo) + '" loading="lazy">' +
    "</div>" +
    gifPane +
    videoPane +
    ytPane +
    "</div></div>"
  );
}

function renderPills(e) {
  const d = e.dosificacion;
  const lines2 = [];
  if (d.descanso) lines2.push(d.descanso);
  if (d.tempo) lines2.push(d.tempo);
  if (!lines2.length) lines2.push("—");
  return (
    '<div class="pills">' +
    '<div class="pill"><span class="pill__label">Series × Reps</span>' +
    '<span class="pill__value">' + esc(d.series) + "</span>" +
    '<span class="pill__value">' + esc(d.repeticiones) + "</span></div>" +
    '<div class="pill"><span class="pill__label">Descanso · Tempo</span>' +
    lines2.map(function (l) { return '<span class="pill__value">' + esc(l) + "</span>"; }).join("") +
    "</div>" +
    '<div class="pill"><span class="pill__label">Tiempo · RPE</span>' +
    '<span class="pill__value">~' + esc(String(d.tiempoEstimadoMin)) + " min</span>" +
    '<span class="pill__value">' + esc(d.rpe || "—") + "</span></div>" +
    "</div>"
  );
}

function renderMuscles(e) {
  const main = e.musculosPrincipales
    .map(function (m) { return '<span class="mtag mtag--main">' + esc(m) + "</span>"; })
    .join("");
  let html =
    '<div class="muscle-row"><span class="muscle-kind muscle-kind--main">Principales</span><div class="muscle-tags">' + main + "</div></div>";
  if (e.musculosSecundarios && e.musculosSecundarios.length) {
    const sec = e.musculosSecundarios
      .map(function (m) { return '<span class="mtag mtag--sec">' + esc(m) + "</span>"; })
      .join("");
    html += '<div class="muscle-row"><span class="muscle-kind">Secundarios</span><div class="muscle-tags">' + sec + "</div></div>";
  }
  return '<div class="card__muscles">' + html + "</div>";
}

function renderExerciseCard(e) {
  const tag = entornoTag(e);
  const steps = e.pasos.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
  const bodyId = "card-body-" + e.id;
  return (
    '<article class="card" data-id="' + esc(e.id) + '" data-categoria="' + esc(e.categoria) + '">' +
    '<header class="card__head">' +
    '<h3 class="card__title">' + esc(e.titulo) + "</h3>" +
    '<div class="card__actions">' +
    '<span class="tag ' + tag.cls + '">' + tag.label + "</span>" +
    '<button type="button" class="card__toggle" aria-expanded="false" aria-controls="' + bodyId + '" ' +
    'data-titulo="' + esc(e.titulo) + '" aria-label="Expandir ' + esc(e.titulo) + '">' +
    '<span class="card__chevron" aria-hidden="true">▾</span>' +
    "</button>" +
    "</div>" +
    "</header>" +
    '<div class="card__body" id="' + bodyId + '" hidden>' +
    renderMedia(e) +
    renderPills(e) +
    renderMuscles(e) +
    '<h4 class="card__sub">Ejecución paso a paso</h4>' +
    '<ol class="steps">' + steps + "</ol>" +
    '<div class="clave"><span class="clave__icon" aria-hidden="true">💡</span><p class="clave__text">' + esc(e.claveTecnica) + "</p></div>" +
    "</div>" +
    "</article>"
  );
}

function renderCards(categoria, sub, selected) {
  const filtered = EJERCICIOS.filter(function (e) {
    if (e.categoria !== categoria) return false;
    if (categoria === "fortalecimiento" && e.subcategoria !== sub) return false;
    if (selected && selected.size) {
      const muscles = new Set(e.musculosPrincipales.concat(e.musculosSecundarios));
      for (const m of selected) if (muscles.has(m)) return true;
      return false;
    }
    return true;
  });
  if (!filtered.length) {
    return '<p class="empty">No hay ejercicios que coincidan con el filtro seleccionado.</p>';
  }
  return filtered.map(renderExerciseCard).join("");
}

/* ---------- Secciones ---------- */
function renderDiagBody(item) {
  if (item.tipo === "parrafos") {
    return item.contenido.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }
  if (item.tipo === "items") {
    return (
      '<ul class="causas">' +
      item.contenido
        .map(function (c) {
          return "<li><strong>" + esc(c.titulo) + "</strong><span>" + esc(c.texto) + "</span></li>";
        })
        .join("") +
      "</ul>"
    );
  }
  return renderList(item.contenido);
}

function renderDiagnostico() {
  const acordeones = DIAGNOSTICO.map(function (item) {
    return renderAccordion(item.id, item.titulo, renderDiagBody(item));
  }).join("");
  return (
    '<section class="section" data-section="diagnostico">' +
    '<div class="section-head">' +
    "<h2>Diagnóstico Orientativo</h2>" +
    '<p class="section-lead">Entiende por qué los puntos gatillo en trapecios y romboides reaparecen días después de la fisioterapia o la punción seca, y qué pautas preventivas aplicar.</p>' +
    "</div>" +
    renderRedFlags() +
    '<div class="accordion-group">' + acordeones + "</div>" +
    "</section>"
  );
}

function renderFortalecimiento(sub, selected) {
  return (
    '<section class="section" data-section="fortalecimiento">' +
    '<div class="section-head">' +
    "<h2>Fortalecimiento Escapular</h2>" +
    '<p class="section-lead">Entrena fuerza y resistencia para descargar el trapecio superior. Tiempo por sesión: ~18–22 min (gimnasio) / ~15–18 min (casa), sin contar el calentamiento.</p>' +
    "</div>" +
    renderRedFlags() +
    '<div class="segmented" role="tablist" aria-label="Entorno de entrenamiento">' +
    '<button type="button" class="seg-btn ' + (sub === "gimnasio" ? "is-active" : "") + '" role="tab" aria-selected="' + (sub === "gimnasio") + '" data-sub="gimnasio">Gimnasio</button>' +
    '<button type="button" class="seg-btn ' + (sub === "casa" ? "is-active" : "") + '" role="tab" aria-selected="' + (sub === "casa") + '" data-sub="casa">Casa (Banda)</button>' +
    "</div>" +
    renderChips("fortalecimiento", selected) +
    '<div class="accordion-group">' +
    renderAccordion("pautas", "Pautas generales", renderPautas()) +
    renderAccordion("calentamiento", "Calentamiento previo (3–5 min)", renderList(CALENTAMIENTO)) +
    renderAccordion("progresion", "Cómo progresar", renderList(PROGRESION)) +
    "</div>" +
    '<h3 class="cards-title">Ejercicios</h3>' +
    '<div class="cards" id="cards-fortalecimiento">' + renderCards("fortalecimiento", sub, selected) + "</div>" +
    "</section>"
  );
}

function renderMovilidad(selected) {
  return (
    '<section class="section" data-section="movilidad">' +
    '<div class="section-head">' +
    "<h2>Movilidad Torácica y Apertura Anterior</h2>" +
    '<p class="section-lead">Recupera rotación y extensión de la columna dorsal y libera el pectoral para reducir la tensión compensatoria. Tiempo del bloque: 4–6 min.</p>' +
    "</div>" +
    renderRedFlags() +
    renderChips("movilidad", selected) +
    '<h3 class="cards-title">Ejercicios</h3>' +
    '<div class="cards" id="cards-movilidad">' + renderCards("movilidad", null, selected) + "</div>" +
    "</section>"
  );
}

function renderEstiramiento(selected) {
  return (
    '<section class="section" data-section="estiramiento">' +
    '<div class="section-head">' +
    "<h2>Estiramientos y Descarga Muscular</h2>" +
    '<p class="section-lead">Alivia la tensión residual de trapecios y romboides. Tensión suave (nunca dolor punzante), respiración lenta y mantenimiento de 20–30 s. Tiempo del bloque: 5–7 min.</p>' +
    "</div>" +
    renderRedFlags() +
    renderChips("estiramiento", selected) +
    '<h3 class="cards-title">Ejercicios</h3>' +
    '<div class="cards" id="cards-estiramiento">' + renderCards("estiramiento", null, selected) + "</div>" +
    "</section>"
  );
}

function renderSection(id, ctx) {
  ctx = ctx || {};
  const selected = ctx.selected || new Set();
  switch (id) {
    case "diagnostico":
      return renderDiagnostico();
    case "fortalecimiento":
      return renderFortalecimiento(ctx.sub || "gimnasio", selected);
    case "movilidad":
      return renderMovilidad(selected);
    case "estiramiento":
      return renderEstiramiento(selected);
    default:
      return "";
  }
}
