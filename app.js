// ==========================================================================
// INYECCIÓN DE ESTILOS PROFESIONALES (HUB INICIO + ASESORÍA + MAPA + 07/08)
// ==========================================================================
(function inyectarEstilosUnipath() {
  if (document.getElementById("unipath-pro-styles")) return;
  const style = document.createElement("style");
  style.id = "unipath-pro-styles";
  style.textContent = `
    /* ======================================================================
       UNIPATH · ESTILOS INYECTADOS · SISTEMA DE DISEÑO APPLE
       Un único acento (Action Blue), superficies blancas / pergamino,
       bordes de 1px, botones tipo píldora, sin degradados decorativos.
       ====================================================================== */
    :root {
      --u-primary: #2997ff;
      --u-focus: #409cff;
      --u-sky: #64b5ff;
      --u-ink: #eef3ff;
      --u-ink2: #9fb0cc;
      --u-ink3: #7385a6;
      --u-canvas: #0c1424;
      --u-parch: #060b16;
      --u-pearl: #111b31;
    --u-fill: #0a6fd8;
    --u-raise: #131d33;
      --u-hair: #1f2d4a;
      --u-hair-soft: rgba(120, 160, 255, 0.14);
      --u-tile: #070c18;
      --u-ok: #5fdc8a;
      --u-warn: #ffb454;
      --u-danger: #ff7a70;
      --u-ease: cubic-bezier(0.16, 1, 0.3, 1);
      --u-font: "SF Pro Text", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Inter", system-ui, sans-serif;
    }

    /* Restos de la antigua intro / fondo cinemático: fuera */
    #intro-sky-overlay, #intro-canvas, #btn-skip-intro, #cielo-vivo, #capa-efectos,
    #campus-cine-intro, #unipath-bienvenida-top, #campus-cine-bg, #campus-fx-canvas {
      display: none !important;
    }

    /* ======================================================================
       INTRO MINIMALISTA (fade-up suave, sin bloquear la navegación)
       ====================================================================== */
    #intro-apple {
      position: fixed;
      inset: 0;
      z-index: 2600;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      text-align: center;
      background: var(--u-canvas);
      color: var(--u-ink);
      font-family: var(--u-font);
      pointer-events: none;
      animation: uIntroOut 0.9s var(--u-ease) 5.6s forwards;
    }
    #intro-apple.is-leaving { animation: uIntroOut 0.9s var(--u-ease) forwards; }
    #intro-apple.is-done { display: none; }
    .intro-apple__inner {
      max-width: 880px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.1rem;
    }
    .intro-apple__mark {
      width: 56px;
      height: 56px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--u-ink);
      color: #060b16;
      font-size: 1.5rem;
      font-weight: 600;
      letter-spacing: -0.02em;
    }
    .intro-apple__kicker {
      font-size: 0.8125rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      color: var(--u-ink2);
    }
    .intro-apple__title {
      margin: 0;
      font-size: clamp(2.4rem, 7vw, 5rem);
      font-weight: 600;
      line-height: 1.05;
      letter-spacing: -0.03em;
    }
    .intro-apple__title .u-word {
      display: inline-block;
      opacity: 0;
      animation: uFadeUp 1s var(--u-ease) both;
      animation-delay: calc(0.6s + var(--i, 0) * 0.09s);
    }
    .intro-apple__sub {
      margin: 0;
      font-size: clamp(1.05rem, 2.2vw, 1.5rem);
      font-weight: 400;
      line-height: 1.3;
      color: var(--u-ink2);
    }
    .intro-apple__rule {
      position: relative;
      width: 120px;
      height: 2px;
      margin-top: 0.8rem;
      border-radius: 2px;
      background: var(--u-hair);
      overflow: hidden;
    }
    .intro-apple__rule::after {
      content: "";
      position: absolute;
      inset: 0;
      background: var(--u-fill);
      transform-origin: left center;
      transform: scaleX(0);
      animation: uRule 4.4s cubic-bezier(0.45, 0, 0.2, 1) 0.8s forwards;
    }
    .u-reveal {
      opacity: 0;
      animation: uFadeUp 1s var(--u-ease) both;
      animation-delay: calc(var(--d, 0) * 1ms);
    }
    .intro-apple__skip {
      position: absolute;
      right: 2rem;
      bottom: 2rem;
      pointer-events: auto;
      padding: 0.5rem 1.1rem;
      border-radius: 9999px;
      border: 1px solid var(--u-primary);
      background: transparent;
      color: var(--u-primary);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 400;
      cursor: pointer;
      transition: transform 0.25s var(--u-ease), background 0.25s var(--u-ease);
    }
    .intro-apple__skip:hover { background: rgba(41, 151, 255, 0.06); }
    .intro-apple__skip:active { transform: scale(0.95); }
    .intro-apple__skip:focus-visible { outline: 2px solid var(--u-focus); outline-offset: 2px; }
    @keyframes uFadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes uRule { to { transform: scaleX(1); } }
    @keyframes uIntroOut { to { opacity: 0; visibility: hidden; } }
    @media (max-width: 720px) {
      .intro-apple__skip { right: 1rem; bottom: 5rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      #intro-apple { animation-delay: 1.6s; }
      .intro-apple__title .u-word, .u-reveal { animation-duration: 0.01s; animation-delay: 0s; }
      .intro-apple__rule::after { animation-duration: 0.01s; animation-delay: 0s; }
    }

    /* ======================================================================
       ASESORÍA · PASTILLAS · VEREDICTOS
       ====================================================================== */
    .asesoria-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.85rem;
      padding: 1rem 1.25rem;
      margin-bottom: 1.1rem;
      border-radius: 18px;
      background: var(--u-canvas);
      border: 1px solid var(--u-hair-soft);
      color: var(--u-ink);
    }
    .asesoria-pills { display: flex; flex-wrap: wrap; gap: 0.45rem; }
    .asesoria-pill-btn {
      padding: 0.45rem 1rem;
      border-radius: 9999px;
      font-family: inherit;
      font-size: 0.8125rem;
      font-weight: 400;
      cursor: pointer;
      border: 1px solid var(--u-hair);
      background: var(--u-canvas);
      color: var(--u-ink);
      box-shadow: none;
      transition: background 0.25s var(--u-ease), color 0.25s var(--u-ease), border-color 0.25s var(--u-ease), transform 0.2s var(--u-ease);
    }
    .asesoria-pill-btn:hover { border-color: var(--u-primary); color: var(--u-primary); transform: none; background: var(--u-canvas); }
    .asesoria-pill-btn:active { transform: scale(0.95); }
    .asesoria-pill-btn.active {
      background: var(--u-fill);
      border-color: var(--u-primary);
      color: #ffffff;
      box-shadow: none;
    }
    .verdict-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.2rem 0.65rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: -0.01em;
    }
    .verdict-ok { background: rgba(52, 199, 89, 0.14); color: #7ee2a0; border: 1px solid rgba(52, 199, 89, 0.35); }
    .verdict-warn { background: rgba(255, 159, 10, 0.14); color: #ffc470; border: 1px solid rgba(255, 159, 10, 0.38); }
    .verdict-risk { background: rgba(255, 59, 48, 0.1); color: #ff8a80; border: 1px solid rgba(255, 59, 48, 0.3); }
    .verdict-priv { background: var(--u-raise); color: var(--u-ink2); border: 1px solid var(--u-hair); }
    .criterio-mini-grid {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin: 0.75rem 0;
      padding: 0.8rem 0.9rem;
      border-radius: 11px;
      background: var(--u-raise);
      border: 0;
    }
    .criterio-row { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.78rem; }
    .criterio-row-top { display: flex; justify-content: space-between; color: var(--u-ink2); }
    .criterio-row-top strong { color: var(--u-ink); font-weight: 600; }
    .criterio-track { width: 100%; height: 4px; border-radius: 9999px; background: #1c2a44; overflow: hidden; }
    .criterio-fill { height: 100%; border-radius: 9999px; background: var(--u-fill); transition: width 0.45s var(--u-ease); }
    .criterio-fill-high { background: #34c759; }
    .criterio-fill-mid { background: #ff9f0a; }
    .criterio-fill-low { background: #ff3b30; }
    .diagnostico-box {
      font-size: 0.8125rem;
      line-height: 1.47;
      color: var(--u-ink);
      padding: 0.7rem 0.9rem;
      border-left: 2px solid var(--u-primary);
      background: rgba(41, 151, 255, 0.05);
      border-radius: 0 11px 11px 0;
      margin-bottom: 0.75rem;
    }
    .input-row-select {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 0.65rem !important;
      padding: 0.5rem 0.8rem !important;
      border-radius: 11px !important;
      background: var(--u-raise) !important;
      border: 0 !important;
    }
    .input-row-select select {
      flex: 1;
      min-width: 0;
      height: 36px;
      padding: 0 0.7rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--u-ink);
      background: var(--u-canvas);
      border: 1px solid var(--u-hair-soft);
      border-radius: 8px;
    }

    /* ======================================================================
       AUTOCOMPLETADO
       ====================================================================== */
    .autocomplete-wrapper { position: relative; width: 100%; }
    .autocomplete-dropdown {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      right: 0;
      max-height: 260px;
      overflow-y: auto;
      background: rgba(12, 20, 36, 0.92);
      border: 1px solid var(--u-hair-soft);
      border-radius: 14px;
      z-index: 9999;
      -webkit-backdrop-filter: saturate(180%) blur(20px);
      backdrop-filter: saturate(180%) blur(20px);
    }
    .autocomplete-item {
      padding: 0.65rem 0.95rem;
      cursor: pointer;
      border-bottom: 1px solid var(--u-hair-soft);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.6rem;
      font-size: 0.875rem;
      color: var(--u-ink);
      transition: background 0.2s var(--u-ease);
    }
    .autocomplete-item:last-child { border-bottom: none; }
    .autocomplete-item:hover { background: rgba(255, 255, 255, 0.06); }
    .autocomplete-meta { font-size: 0.75rem; color: var(--u-primary); white-space: nowrap; }

    /* ======================================================================
       PASO 5 · MAPAS (Leaflet en claro)
       ====================================================================== */
    #paso-5.active,
    #paso-5[style*="display: block"] {
      display: block !important;
      opacity: 1 !important;
      visibility: visible !important;
      transform: none !important;
      pointer-events: auto !important;
      position: relative !important;
      z-index: 5 !important;
    }
    #panel-mapa-fiesta-unipath {
      display: block !important;
      opacity: 1 !important;
      visibility: visible !important;
      width: 100% !important;
    }
    .osm-dark-tiles { filter: invert(100%) hue-rotate(188deg) brightness(0.92) contrast(0.95) saturate(0.7); }
    #mapa-leaflet, #mapa-fiesta-leaflet {
      width: 100% !important;
      height: 520px !important;
      min-height: 520px !important;
      background: #070c18 !important;
      border-radius: 14px;
      border: 1px solid var(--u-hair-soft);
      position: relative !important;
      z-index: 2 !important;
      display: block !important;
      overflow: hidden !important;
    }
    #mapa-detalle-fiesta-ciudad {
      width: 100% !important;
      height: 330px !important;
      min-height: 330px !important;
      background: #070c18 !important;
      border-radius: 14px;
      position: relative !important;
      z-index: 2 !important;
      border: 1px solid var(--u-hair-soft);
      display: block !important;
      overflow: hidden !important;
    }
    .leaflet-container { background: #070c18 !important; font-family: var(--u-font) !important; }
    .leaflet-tile-pane img { max-width: none !important; }
    .leaflet-overlay-pane svg path { mix-blend-mode: screen; }
    .unipath-div-icon, .unipath-meteo-icon { background: none !important; border: 0 !important; }
    .pin-uni-badge {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 26px;
      height: 26px;
      font-family: var(--u-font);
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0;
      cursor: pointer;
      transition: transform 0.25s var(--u-ease);
    }
    .pin-uni-badge:hover { transform: scale(1.18); z-index: 9999 !important; }
    .pin-publica {
      border-radius: 50%;
      background: var(--u-fill);
      color: #ffffff;
      border: 2px solid #ffffff;
      box-shadow: none;
    }
    .pin-privada {
      border-radius: 7px;
      background: var(--u-ink);
      color: #060b16;
      border: 2px solid #ffffff;
      box-shadow: none;
    }
    .pin-fiesta-rank {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--u-ink);
      color: #060b16;
      font-family: var(--u-font);
      font-size: 11px;
      font-weight: 600;
      border: 2px solid #ffffff;
      box-shadow: none;
      cursor: pointer;
      transition: transform 0.25s var(--u-ease);
    }
    .pin-fiesta-rank:hover { transform: scale(1.18); }
    .meteo-city-pin {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.22rem 0.65rem;
      border-radius: 9999px;
      background: rgba(12, 20, 36, 0.92);
      border: 1px solid var(--u-hair-soft);
      color: var(--u-ink);
      font-family: var(--u-font);
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
      transform: translate(-50%, -50%);
      cursor: pointer;
    }
    .leaflet-tooltip.unipath-map-tooltip {
      background: rgba(12, 20, 36, 0.9) !important;
      color: var(--u-ink) !important;
      border: 1px solid var(--u-hair-soft) !important;
      border-radius: 11px !important;
      padding: 0.6rem 0.85rem !important;
      font-size: 0.8125rem !important;
      box-shadow: none !important;
      -webkit-backdrop-filter: saturate(180%) blur(20px);
      backdrop-filter: saturate(180%) blur(20px);
    }
    .leaflet-tooltip-top.unipath-map-tooltip::before { border-top-color: rgba(12, 20, 36, 0.9) !important; }
    .map-type-pill {
      display: inline-block;
      padding: 1px 8px;
      border-radius: 9999px;
      font-size: 0.6875rem;
      font-weight: 600;
      letter-spacing: 0;
      margin-bottom: 3px;
    }
    .map-type-pub { background: rgba(41, 151, 255, 0.1); color: var(--u-primary); border: 1px solid rgba(41, 151, 255, 0.3); }
    .map-type-priv { background: var(--u-raise); color: var(--u-ink); border: 1px solid var(--u-hair); }
    .fiesta-rank-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.22rem 0.7rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      background: var(--u-raise);
      border: 1px solid var(--u-hair);
      color: var(--u-ink);
    }
    .fiesta-rank-top1 { background: var(--u-fill); border-color: var(--u-primary); color: #ffffff; }
    .fiesta-detalle-hero {
      position: relative;
      border-radius: 18px;
      overflow: hidden;
      min-height: 270px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      border: 0;
      margin-bottom: 1.15rem;
      background: var(--u-tile);
    }
    .fiesta-detalle-hero img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.7);
    }
    .fiesta-detalle-hero-overlay {
      position: relative;
      z-index: 2;
      padding: 1.75rem;
      background: linear-gradient(180deg, rgba(3, 8, 22, 0) 20%, rgba(3, 8, 22, 0.6) 100%);
      color: #ffffff;
    }
    .fiesta-detalle-hero-overlay .pill-tag {
      background: rgba(255, 255, 255, 0.2);
      border-color: rgba(255, 255, 255, 0.35);
      color: #ffffff;
    }

    /* ======================================================================
       HUB DE INICIO · fotografía primero, interfaz que se retira
       ====================================================================== */
    #unipath-hub-inicio {
      width: 100%;
      max-width: 1260px;
      margin: 0 auto;
      padding: 1.4rem 0.5rem 2.6rem;
      animation: unipathFadeSlideIn 0.7s var(--u-ease) both;
    }
    .hub-hero-header {
      position: relative;
      padding: 2.4rem 2.4rem;
      border-radius: 18px;
      background: var(--u-canvas);
      border: 1px solid var(--u-hair-soft);
      margin-bottom: 1.45rem;
      overflow: hidden;
      box-shadow: none;
      color: var(--u-ink);
    }
    .hub-hero-header h1 {
      color: var(--u-ink);
      font-weight: 600;
      letter-spacing: -0.02em;
    }
    .hub-hero-kicker {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.3rem 0.85rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      text-transform: none;
      color: var(--u-primary);
      background: rgba(41, 151, 255, 0.08);
      border: 0;
    }
    .hub-grid-principal { display: grid; grid-template-columns: repeat(12, 1fr); gap: 1.2rem; }
    .hub-card {
      position: relative;
      border-radius: 18px;
      overflow: hidden;
      min-height: 275px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      border: 0;
      background: var(--u-tile);
      cursor: pointer;
      transition: transform 0.5s var(--u-ease);
    }
    .hub-card:hover { transform: scale(1.01); border-color: transparent; box-shadow: none; }
    .hub-card:active { transform: scale(0.99); }
    .hub-card-featured { grid-column: span 7; min-height: 325px; }
    .hub-card-secondary { grid-column: span 5; min-height: 325px; }
    .hub-card-third { grid-column: span 4; min-height: 270px; }
    @media (max-width: 980px) {
      .hub-card-featured, .hub-card-secondary { grid-column: span 12; min-height: 270px; }
      .hub-card-third { grid-column: span 6; }
    }
    @media (max-width: 640px) {
      .hub-card-third { grid-column: span 12; min-height: 240px; }
    }
    .hub-card-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.72);
      transition: transform 1.1s var(--u-ease), filter 0.5s var(--u-ease);
    }
    .hub-card:hover .hub-card-bg { transform: scale(1.04); filter: brightness(0.8); }
    .hub-card-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(3, 8, 22, 0) 30%, rgba(3, 8, 22, 0.7) 100%);
    }
    .hub-card-content {
      position: relative;
      z-index: 2;
      padding: 1.5rem 1.6rem;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .hub-card-num { font-size: 0.75rem; font-weight: 600; letter-spacing: 0; text-transform: none; color: rgba(255, 255, 255, 0.72); }
    .hub-card-title { font-size: 1.5rem; font-weight: 600; color: #ffffff; line-height: 1.14; letter-spacing: -0.02em; margin: 0; }
    .hub-card-desc { font-size: 0.875rem; color: rgba(255, 255, 255, 0.82); line-height: 1.47; margin: 0; }
    .hub-card-cta { display: inline-flex; align-items: center; gap: 0.45rem; margin-top: 0.5rem; font-size: 0.9375rem; font-weight: 400; color: var(--u-sky); }
    .hub-card:hover .hub-card-cta { color: var(--u-sky); text-decoration: underline; }
    .map-switcher-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.85rem 1.1rem;
      border-radius: 18px;
      background: var(--u-canvas);
      border: 1px solid var(--u-hair-soft);
      margin-bottom: 1rem;
      color: var(--u-ink);
    }
    @keyframes unipathFadeSlideIn {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes metodoDetailEntrance {
      0% { opacity: 0; transform: translateY(26px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .metodo-detail-screen { animation: metodoDetailEntrance 0.7s var(--u-ease) both; }
  `;
  document.head.appendChild(style);
})();

// ==========================================================================
// 1. CONFIGURACIÓN DE MODALIDADES Y ESTRATEGIAS DE ASESORÍA
// ==========================================================================
const MODALIDADES = {
  "Ciencias y Tecnología": {
    tag: "Rama Técnica",
    badgeImg: "Ingeniería · IA · Arquitectura",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85",
    desc: "Ingenierías, Informática, Inteligencia Artificial, Física, Matemáticas y Arquitectura.",
    ramasAfines: ["Ingeniería y Arquitectura", "Ciencias"],
    troncalB1: "Matemáticas I",
    opcionesB1: [
      "Física y Química",
      "Dibujo Técnico I",
      "Tecnología e Ingeniería I",
      "Biología, Geología y Ciencias Ambientales"
    ],
    troncal: "Matemáticas II",
    optativas: ["Matemáticas II", "Física", "Dibujo Técnico II", "Tecnología e Ingeniería II", "Química"],
    bgClass: "bg-scene-tech",
    video: "./media/tecnologia.mp4",
    escenaTitulo: "El equipo de ingeniería analiza tu perfil",
    escenaSub: "Nuestros ingenieros calibran los grados de tecnología, IA y arquitectura..."
  },
  "Ciencias de la Salud": {
    tag: "Rama Biosanitaria",
    badgeImg: "Medicina · Biotecnología · Clínica",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=85",
    desc: "Medicina, Enfermería, Biotecnología, Psicología, Farmacia y Ciencias Biomédicas.",
    ramasAfines: ["Ciencias de la Salud", "Ciencias"],
    troncalB1: "Matemáticas I",
    opcionesB1: [
      "Biología, Geología y Ciencias Ambientales",
      "Física y Química",
      "Anatomía Aplicada",
      "Cultura Científica"
    ],
    troncal: "Matemáticas II",
    optativas: ["Biología", "Química", "Matemáticas II", "Física"],
    bgClass: "bg-scene-health",
    video: "./media/salud.mp4",
    escenaTitulo: "Todo el equipo médico te está mirando",
    escenaSub: "El equipo médico evalúa tu perfil biosanitario para Medicina, Enfermería y Biomedicina..."
  },
  "Humanidades y Ciencias Sociales": {
    tag: "Rama Jurídico-Social",
    badgeImg: "Empresa · Derecho · Economía",
    img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=85",
    desc: "ADE, Derecho, Economía, Comunicación, Filología, Traducción e Interpretación.",
    ramasAfines: ["Ciencias Sociales y Jurídicas", "Artes y Humanidades"],
    troncalB1: "Matemáticas Aplicadas a las CCSS I",
    opcionesB1: [
      "Economía",
      "Historia del Mundo Contemporáneo",
      "Latín I",
      "Griego I",
      "Literatura Universal"
    ],
    troncal: "Matemáticas Aplicadas CCSS II",
    optativas: ["Matemáticas Aplicadas CCSS II", "Empresa y Diseño de Modelos de Negocio", "Geografía", "Latín II", "Griego II", "Historia del Arte"],
    bgClass: "bg-scene-humanities",
    video: "./media/humanidades.mp4",
    escenaTitulo: "Construyendo Tu Estructura Académica",
    escenaSub: "Levantando los pilares de Empresa, Derecho, Economía y Ciencias Sociales..."
  },
  "Artes": {
    tag: "Rama Creativa",
    badgeImg: "Diseño · Bellas Artes · Audiovisual",
    img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1000&q=85",
    desc: "Bellas Artes, Diseño Industrial, Diseño Gráfico y Comunicación Audiovisual.",
    ramasAfines: ["Artes y Humanidades", "Ingeniería y Arquitectura"],
    troncalB1: "Dibujo Artístico I",
    opcionesB1: [
      "Volumen",
      "Cultura Audiovisual",
      "Dibujo Técnico Aplicado a las Artes Plásticas I",
      "Proyectos Artísticos",
      "Análisis Musical I"
    ],
    troncal: "Dibujo Artístico II",
    optativas: ["Dibujo Artístico II", "Historia del Arte", "Diseño"],
    bgClass: "bg-scene-arts",
    video: "./media/artes.mp4",
    escenaTitulo: "Clase de dibujo del natural",
    escenaSub: "Entrando al estudio de dibujo del natural, diseño y creación audiovisual..."
  }
};

const CONTINUIDAD_B1_B2 = {
  "Física y Química": ["Física", "Química"],
  "Dibujo Técnico I": ["Dibujo Técnico II"],
  "Tecnología e Ingeniería I": ["Tecnología e Ingeniería II"],
  "Biología, Geología y Ciencias Ambientales": ["Biología"],
  "Anatomía Aplicada": ["Biología"],
  "Cultura Científica": ["Biología", "Química"],
  "Economía": ["Empresa y Diseño de Modelos de Negocio"],
  "Historia del Mundo Contemporáneo": ["Geografía", "Historia del Arte"],
  "Latín I": ["Latín II"],
  "Griego I": ["Griego II"],
  "Literatura Universal": ["Historia del Arte"],
  "Volumen": ["Diseño"],
  "Cultura Audiovisual": ["Diseño", "Historia del Arte"],
  "Dibujo Técnico Aplicado a las Artes Plásticas I": ["Diseño"],
  "Proyectos Artísticos": ["Diseño"],
  "Análisis Musical I": ["Historia del Arte"]
};

const ESTRATEGIAS_ASESORIA = {
  equilibrado: {
    label: "Equilibrado",
    desc: "Cruza tus notas reales en asignaturas clave de cada ingeniería/grado con el corte oficial de Universidad Pública."
  },
  segura: {
    label: "Entrada Segura",
    desc: "Ordena primero los grados de Universidad Pública donde tu nota real entra hoy con margen positivo."
  },
  ambicion: {
    label: "Máxima Ambición",
    desc: "Prioriza grados de Universidad Pública de alta exigencia donde tus notas clave despuntan."
  },
  empleabilidad: {
    label: "Alta Empleabilidad",
    desc: "Prioriza carreras con máxima inserción laboral ajustadas a tu rendimiento real en sus materias base."
  }
};

const PALABRAS_ALTA_EMPLEABILIDAD = [
  "ingenieria", "informatica", "medicina", "enfermeria", "datos", "inteligencia artificial",
  "biotecnologia", "farmacia", "fisica", "matematicas", "administracion y direccion",
  "economia", "teleco", "industrial", "robotica", "ciberseguridad", "biomedica"
];

const FOTOS_CAMPUS_RAMA = {
  "Ingeniería y Arquitectura": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=85",
  "Ciencias de la Salud": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85",
  "Ciencias": "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1400&q=85",
  "Ciencias Sociales y Jurídicas": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85",
  "Artes y Humanidades": "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1400&q=85"
};

const CLAVE_ESTADO_LS = "unipath-estado-v16";
const CLAVE_FAV_LS = "unipath-favoritos-v16";

const state = {
  pasoActual: 0,
  pasoMaximoDesbloqueado: 1,
  hubInicialMostrado: false,
  modalidad: null,
  destino: "Todas",
  estrategiaAsesoria: "equilibrado",
  notasB1Comunes: {
    "Lengua Castellana I": 8.0,
    "Euskera y Literatura I": 7.5,
    "Inglés I": 8.5,
    "Filosofía": 8.0
  },
  notaTroncalB1: 8.25,
  eleccionesB1: [
    { asig: "", nota: 8.0 },
    { asig: "", nota: 8.0 }
  ],
  notasB2: {},
  nmb: 8.0,
  gradoElegido: null,
  provinciaElegida: null,
  verCatalogo: false,
  ramaActiva: "Todas",
  busquedaCatalogo: "",
  filtroTipoCatalogo: "Todas",
  filtroCorteMaxCatalogo: 14,
  notasObligatorias: {},
  optativasFijadas: {},
  favoritos: [],
  mapaLeaflet: null,
  marcadoresLayer: null,
  modoMapaPaso5: "fiesta",
  mapaFiestaLeaflet: null,
  sitioFiestaDetalleId: null,
  mapaCiudadFiestaInstancia: null
};

const $ = id => document.getElementById(id);

const normalizarTexto = txt =>
  String(txt || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const esUniversidadPublica = tipo => normalizarTexto(tipo).includes("public");

function claseBarraPorValor(val) {
  if (val >= 72) return "criterio-fill-high";
  if (val >= 45) return "criterio-fill-mid";
  return "criterio-fill-low";
}

let timerGuardarLS = null;
function guardarProgresoLocal() {
  clearTimeout(timerGuardarLS);
  timerGuardarLS = setTimeout(() => {
    try {
      const snapshot = {
        pasoMaximoDesbloqueado: state.pasoMaximoDesbloqueado,
        modalidad: state.modalidad,
        destino: state.destino,
        estrategiaAsesoria: state.estrategiaAsesoria,
        notasB1Comunes: state.notasB1Comunes,
        notaTroncalB1: state.notaTroncalB1,
        eleccionesB1: state.eleccionesB1,
        notasB2: state.notasB2,
        nmb: state.nmb,
        gradoElegido: state.gradoElegido,
        provinciaElegida: state.provinciaElegida,
        notasObligatorias: state.notasObligatorias,
        optativasFijadas: state.optativasFijadas
      };
      localStorage.setItem(CLAVE_ESTADO_LS, JSON.stringify(snapshot));
    } catch {}
  }, 300);
}

function cargarProgresoInicial() {
  try {
    const favs = JSON.parse(localStorage.getItem(CLAVE_FAV_LS));
    if (Array.isArray(favs)) state.favoritos = favs;
  } catch {}

  const params = new URLSearchParams(window.location.search);
  const modUrl = params.get("mod");
  const nmbUrl = parseFloat(params.get("nmb"));
  const gradoUrl = params.get("grado");

  if (modUrl && MODALIDADES[modUrl]) {
    state.hubInicialMostrado = true;
    state.modalidad = modUrl;
    state.pasoMaximoDesbloqueado = 4;
    if (!isNaN(nmbUrl) && nmbUrl >= 5 && nmbUrl <= 10) {
      state.nmb = nmbUrl;
      Object.keys(state.notasB1Comunes).forEach(k => (state.notasB1Comunes[k] = nmbUrl));
      state.notaTroncalB1 = nmbUrl;
      state.eleccionesB1.forEach(e => (e.nota = nmbUrl));
    }
    if (gradoUrl) state.gradoElegido = gradoUrl;
    setTimeout(() => irAPaso(4, true), 150);
    return;
  }

  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_ESTADO_LS));
    if (guardado && guardado.modalidad && MODALIDADES[guardado.modalidad]) {
      window.__expedienteGuardadoUnipath = guardado;
    }
  } catch {}

  abrirHubInicio();
}

// ==========================================================================
// PORTAL VISUAL DE INICIO (TRAS LA ANIMACIÓN DEL MONSTRUO)
// ==========================================================================
function abrirHubInicio() {
  state.hubInicialMostrado = true;
  state.pasoActual = 0;

  const vistaCustom0708 = document.getElementById("unipath-vista-0708");
  if (vistaCustom0708) vistaCustom0708.style.display = "none";

  if (dock) dock.classList.remove("open");

  const navLabel = $("nav-current-label");
  if (navLabel) navLabel.textContent = "Inicio · UNIPATH";

  document.querySelectorAll(".nav-drop-item").forEach(btn => {
    const p = parseInt(btn.dataset.step, 10);
    const stateTag = btn.querySelector(".step-state");
    btn.classList.remove("active");
    if (p === 5 || p === 6 || p === 7 || p === 8 || p <= state.pasoMaximoDesbloqueado) {
      btn.disabled = false;
      btn.classList.add("done");
      if (stateTag) stateTag.textContent = "Abierto";
      btn.onclick = () => irAPaso(p, true);
    }
  });
  document.querySelectorAll(".nav-step-item.nav-0708-clean").forEach(b => b.classList.remove("is-active"));

  document.querySelectorAll(".slide-panel, [id^='paso-']").forEach(sec => {
    sec.style.setProperty("display", "none", "important");
    sec.classList.remove("active", "anim-next", "anim-prev");
  });

  const contPrincipal =
    $("paso-1")?.parentElement ||
    document.querySelector("main") ||
    document.querySelector(".main-content") ||
    document.body;

  let hub = $("unipath-hub-inicio");
  if (!hub) {
    hub = document.createElement("section");
    hub.id = "unipath-hub-inicio";
    contPrincipal.insertBefore(hub, contPrincipal.firstChild);
  }

  const guardado = window.__expedienteGuardadoUnipath;
  const bloqueContinuar = guardado
    ? `
      <div class="asesoria-toolbar" style="margin-bottom:1.25rem;">
        <div>
          <strong style="color:var(--u-ink); font-size:0.9rem;">Expediente guardado · ${guardado.modalidad}</strong>
          <span class="muted-text" style="display:block; font-size:0.79rem;">Nota Media de Bachillerato: <strong>${Number(guardado.nmb || 8).toFixed(3)} / 10</strong></span>
        </div>
        <button type="button" class="btn btn-primary" id="hub-btn-continuar-exp">Continuar mi simulación →</button>
      </div>
    `
    : "";

  hub.innerHTML = `
    <div class="hub-hero-header">
      <span class="hub-hero-kicker">UNIPATH · Portal Principal</span>
      <h1 style="margin-top:0.75rem; font-size:clamp(1.6rem, 2.9vw, 2.3rem); line-height:1.16;">
        ¿Qué quieres explorar hoy?
      </h1>
      <p class="muted-text mt-05" style="max-width:690px; font-size:0.92rem;">
        Elige un bloque para empezar: busca tu grado ideal con tus notas de Batxi y Selectividad, explora mapas de universidades y mapa de calor de fiesta, haz el test de métodos de estudio, vota en el Top 10 musical o deja tu sugerencia.
      </p>
    </div>

    ${bloqueContinuar}

    <div class="hub-grid-principal">
      <article class="hub-card hub-card-featured" id="hub-go-grado">
        <img class="hub-card-bg" src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1300&q=85" alt="Campus universitario">
        <div class="hub-card-gradient"></div>
        <div class="hub-card-content">
          <span class="hub-card-num">01 · Orientación Académica Completa</span>
          <h3 class="hub-card-title">Busca tu grado ideal</h3>
          <p class="hub-card-desc">
            Entra al recorrido completo de Bachillerato, Selectividad, grados con más afinidad según tus notas y mapa de campus.
          </p>
          <span class="hub-card-cta">Empezar proceso de grado →</span>
        </div>
      </article>

      <article class="hub-card hub-card-secondary" id="hub-go-mapas">
        <img class="hub-card-bg" src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1300&q=85" alt="Ambiente universitario y ciudad">
        <div class="hub-card-gradient"></div>
        <div class="hub-card-content">
          <span class="hub-card-num">02 · Mapa de Calor + Ranking Fiesta + Campus</span>
          <h3 class="hub-card-title">Mapa de Fiesta y Universidades</h3>
          <p class="hub-card-desc">
            Explora el mapa de calor y ranking Top 12 de sitios con más fiesta (clic en cada ciudad para ver zonas y motivos) y el mapa de campus.
          </p>
          <span class="hub-card-cta">Abrir mapa de calor y ranking →</span>
        </div>
      </article>

      <article class="hub-card hub-card-third" id="hub-go-metodos">
        <img class="hub-card-bg" src="https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=1300&q=85" alt="Estudio y concentración">
        <div class="hub-card-gradient"></div>
        <div class="hub-card-content">
          <span class="hub-card-num">03 · Diagnóstico Cognitivo</span>
          <h3 class="hub-card-title">Cuestionario de métodos de estudio</h3>
          <p class="hub-card-desc">
            Responde el cuestionario y descubre tu Top 3 personalizado con explicación y guía detallada de cada técnica.
          </p>
          <span class="hub-card-cta">Hacer cuestionario →</span>
        </div>
      </article>

      <article class="hub-card hub-card-third" id="hub-go-musica">
        <img class="hub-card-bg" src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1300&q=85" alt="Música y ranking">
        <div class="hub-card-gradient"></div>
        <div class="hub-card-content">
          <span class="hub-card-num">04 · Spotify y Comunidad</span>
          <h3 class="hub-card-title">Top 10 Musical y Mapa</h3>
          <p class="hub-card-desc">
            Escucha previews, emite tu voto diario y mira qué canciones suenan más en cada provincia.
          </p>
          <span class="hub-card-cta">Entrar al ranking musical →</span>
        </div>
      </article>

      <article class="hub-card hub-card-third" id="hub-go-sugerencias">
        <img class="hub-card-bg" src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1300&q=85" alt="Buzón de sugerencias">
        <div class="hub-card-gradient"></div>
        <div class="hub-card-content">
          <span class="hub-card-num">05 · Mejora Continua</span>
          <h3 class="hub-card-title">Sugerencias</h3>
          <p class="hub-card-desc">
            Envía ideas de nuevos grados, funciones o mejoras directamente al equipo de UNIPATH.
          </p>
          <span class="hub-card-cta">Abrir buzón de sugerencias →</span>
        </div>
      </article>
    </div>
  `;

  hub.style.setProperty("display", "block", "important");
  window.scrollTo({ top: 0, behavior: "smooth" });

  const btnCont = $("hub-btn-continuar-exp");
  if (btnCont && guardado) {
    btnCont.onclick = () => {
      Object.assign(state, guardado);
      const pasoDestino = Math.min(4, Math.max(2, state.pasoMaximoDesbloqueado || 2));
      irAPaso(pasoDestino, true);
    };
  }

  $("hub-go-grado").onclick = () => irAPaso(1, true);
  $("hub-go-mapas").onclick = () => {
    state.modoMapaPaso5 = "fiesta";
    state.sitioFiestaDetalleId = null;
    irAPaso(5, true);
  };
  $("hub-go-metodos").onclick = () => irAPaso(7, true);
  $("hub-go-musica").onclick = () => irAPaso(8, true);
  $("hub-go-sugerencias").onclick = () => irAPaso(6, true);
}

window.__abrirHubInicioUnipath = abrirHubInicio;

// ==========================================================================
// VIGILANTE DE LA ANIMACIÓN DEL MONSTRUO (GARANTIZA IR AL INICIO AL ACABAR)
// ==========================================================================
(function vigilarFinIntroMonstruo() {
  let introYaProcesada = false;

  const detectarOverlayIntro = () =>
    document.querySelector(
      "#intro-overlay, #monster-intro, .intro-overlay, .monster-overlay, [id*='monstruo'], [class*='monstruo'], [id*='intro-screen']"
    );

  const forzarEntradaAlHub = () => {
    if (introYaProcesada) return;
    introYaProcesada = true;
    abrirHubInicio();
  };

  const revisarEstadoIntro = () => {
    const overlay = detectarOverlayIntro();
    if (!overlay) return;

    const estilo = window.getComputedStyle(overlay);
    const oculto =
      overlay.classList.contains("hidden") ||
      overlay.style.display === "none" ||
      estilo.display === "none" ||
      estilo.visibility === "hidden" ||
      parseFloat(estilo.opacity || "1") === 0;

    if (oculto) {
      forzarEntradaAlHub();
      return;
    }

    overlay.querySelectorAll("button, a").forEach(btn => {
      if (btn.dataset.hubBound === "1") return;
      btn.dataset.hubBound = "1";
      btn.addEventListener("click", () => {
        setTimeout(forzarEntradaAlHub, 120);
      });
    });
  };

  const obsIntro = new MutationObserver(() => {
    revisarEstadoIntro();
  });

  if (document.body) {
    obsIntro.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "hidden"]
    });
    revisarEstadoIntro();
  }
})();

// ==========================================================================
// 2. ESCENA INMERSIVA REAL
// ==========================================================================
let transicionEnCurso = false;

function lanzarTransicionModalidad(nombreModalidad, callbackSiguientePaso) {
  if (transicionEnCurso) return;
  const info = MODALIDADES[nombreModalidad];
  const stage = $("modality-immersive-stage");
  const backdrop = $("immersive-backdrop");
  const content = $("modality-scene-content");

  if (!info || !stage || !backdrop || !content) {
    callbackSiguientePaso();
    return;
  }

  transicionEnCurso = true;
  backdrop.className = `immersive-backdrop ${info.bgClass}`;
  content.innerHTML = `
    <div class="immersive-3d-stage" id="escena-visual">
      <img src="${info.img}" alt="${nombreModalidad}" class="scene-real-photo">
      <video id="video-modalidad-real" class="scene-video" hidden aria-hidden="true" muted playsinline preload="none"></video>
    </div>
    <div class="immersive-caption">
      <span class="pill-tag">${info.tag}</span>
      <h2 style="margin-top:0.65rem;">${info.escenaTitulo}</h2>
      <p class="muted-text mt-05">${info.escenaSub}</p>
      <div class="loading-bar-track"><div class="loading-bar-fill"></div></div>
      <button type="button" class="btn btn-glass mt-1" id="btn-skip-scene">Continuar →</button>
    </div>
  `;

  stage.classList.remove("hidden", "leaving");

  const videoEl = $("video-modalidad-real");
  if (videoEl) {
    videoEl.onerror = () => {
      videoEl.style.display = "none";
    };
    videoEl.play().catch(() => {});
  }

  let terminado = false;
  const terminar = () => {
    if (terminado) return;
    terminado = true;
    clearTimeout(temporizador);
    callbackSiguientePaso();
    stage.classList.add("leaving");
    setTimeout(() => {
      stage.classList.add("hidden");
      stage.classList.remove("leaving");
      if (videoEl) {
        videoEl.pause();
        videoEl.removeAttribute("src");
      }
      content.innerHTML = "";
      transicionEnCurso = false;
    }, 500);
  };

  const temporizador = setTimeout(terminar, 5200);
  const btnSkip = $("btn-skip-scene");
  if (btnSkip) btnSkip.onclick = terminar;
}

// ==========================================================================
// EFECTO SPOTLIGHT Y MENÚ LATERAL
// ==========================================================================
document.addEventListener("mousemove", e => {
  const card = e.target.closest?.(".spotlight-card");
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
  card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
});

const dock = $("left-edge-dock");
const btnDock = $("btn-dock-touch");
if (dock && btnDock) {
  btnDock.onclick = () => dock.classList.toggle("open");
  document.addEventListener("click", e => {
    if (!dock.contains(e.target)) dock.classList.remove("open");
  });
}

const btnResetProgreso = $("btn-reset-progreso");
if (btnResetProgreso) {
  btnResetProgreso.onclick = () => {
    try {
      localStorage.removeItem(CLAVE_ESTADO_LS);
    } catch {}
    window.history.replaceState({}, "", window.location.pathname);
    window.location.reload();
  };
}

// ==========================================================================
// 3. NAVEGACIÓN Y PANEL LATERAL VERTICAL
// ==========================================================================
function irAPaso(nuevoPaso, explicitoUsuario = false) {
  if (nuevoPaso === 1 && !explicitoUsuario && !state.hubInicialMostrado) {
    abrirHubInicio();
    return;
  }

  if (nuevoPaso === 0) {
    abrirHubInicio();
    return;
  }

  state.hubInicialMostrado = true;
  const hub = $("unipath-hub-inicio");
  if (hub) hub.style.setProperty("display", "none", "important");

  if (nuevoPaso === 7 || nuevoPaso === 8) {
    if (typeof window.__abrirPaso0708Unipath === "function") {
      window.__abrirPaso0708Unipath(nuevoPaso);
    }
    return;
  }

  const vistaCustom0708 = document.getElementById("unipath-vista-0708");
  if (vistaCustom0708) vistaCustom0708.style.display = "none";

  const direccion = nuevoPaso >= state.pasoActual ? "anim-next" : "anim-prev";
  state.pasoActual = nuevoPaso;
  if (nuevoPaso > state.pasoMaximoDesbloqueado && nuevoPaso < 5) {
    state.pasoMaximoDesbloqueado = nuevoPaso;
  }
  guardarProgresoLocal();
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (dock) dock.classList.remove("open");

  const navLabel = $("nav-current-label");
  if (navLabel) navLabel.textContent = `Paso 0${nuevoPaso} de 08`;

  document.querySelectorAll(".nav-drop-item").forEach(btn => {
    const p = parseInt(btn.dataset.step, 10);
    if (p === 7 || p === 8) return;
    const stateTag = btn.querySelector(".step-state");
    btn.classList.remove("active", "done");

    if (p === nuevoPaso) {
      btn.disabled = false;
      btn.classList.add("active");
      if (stateTag) stateTag.textContent = "Actual";
      btn.onclick = () => {};
    } else if (p === 5 || p === 6) {
      btn.disabled = false;
      btn.classList.add("done");
      if (stateTag) stateTag.textContent = "Abierto";
      btn.onclick = () => irAPaso(p, true);
    } else if (p <= state.pasoMaximoDesbloqueado) {
      btn.disabled = false;
      btn.classList.add("done");
      if (stateTag) stateTag.textContent = "Listo";
      btn.onclick = () => irAPaso(p, true);
    } else {
      btn.disabled = true;
      btn.onclick = null;
      if (stateTag) stateTag.textContent = "Bloqueado";
    }
  });

  document.querySelectorAll(".slide-panel, [id^='paso-']").forEach(sec => {
    sec.style.setProperty("display", "none", "important");
    sec.classList.remove("active", "anim-next", "anim-prev");
  });

  const panelDestino = $(`paso-${nuevoPaso}`);
  if (!panelDestino) return;
  panelDestino.classList.remove("hidden");
  panelDestino.style.setProperty("display", "block", "important");
  panelDestino.style.setProperty("opacity", "1", "important");
  panelDestino.style.setProperty("visibility", "visible", "important");
  void panelDestino.offsetWidth;
  panelDestino.classList.add("active", direccion);

  if (nuevoPaso === 2) renderPaso2();
  if (nuevoPaso === 3) renderPaso3();
  if (nuevoPaso === 4) renderPaso4();
  if (nuevoPaso === 5) renderPaso5();
}

// ==========================================================================
// PASO 1: MODALIDADES
// ==========================================================================
function renderPaso1() {
  const grid = $("grid-modalidades");
  if (!grid) return;
  grid.innerHTML = "";

  const paso1El = $("paso-1");
  if (paso1El && !$("btn-volver-inicio-paso1")) {
    const topBar = document.createElement("div");
    topBar.style.cssText = "display:flex; justify-content:flex-start; margin-bottom:0.85rem;";
    topBar.innerHTML = `<button type="button" id="btn-volver-inicio-paso1" class="btn btn-glass" style="padding:0.42rem 0.9rem; font-size:0.82rem;">← Volver al inicio</button>`;
    paso1El.insertBefore(topBar, paso1El.firstChild);
    $("btn-volver-inicio-paso1").onclick = () => abrirHubInicio();
  }

  Object.entries(MODALIDADES).forEach(([nombre, info]) => {
    const card = document.createElement("div");
    card.className = "glass-card spotlight-card";
    card.innerHTML = `
      <div>
        <img src="${info.img}" alt="${nombre}">
        <span class="card-img-badge">${info.badgeImg}</span>
        <span class="pill-tag">${info.tag}</span>
        <h3 style="margin-top:0.35rem;">${nombre}</h3>
        <p class="muted-text mt-05 mb-1">${info.desc}</p>
      </div>
      <button class="btn btn-glass btn-full">Seleccionar modalidad →</button>
    `;
    card.querySelector("button").onclick = () => {
      elegirModalidad(nombre);
      lanzarTransicionModalidad(nombre, () => irAPaso(2, true));
    };
    grid.appendChild(card);
  });
}

function elegirModalidad(nombre) {
  if (state.modalidad === nombre) return;
  state.modalidad = nombre;
  const info = MODALIDADES[nombre];
  state.eleccionesB1 = [
    { asig: info.opcionesB1[0], nota: 8.0 },
    { asig: info.opcionesB1[1], nota: 8.0 }
  ];
  state.pasoMaximoDesbloqueado = 1;
  state.gradoElegido = null;
  state.provinciaElegida = null;
  state.notasObligatorias = {};
  state.optativasFijadas = {};
  state.verCatalogo = false;
  guardarProgresoLocal();
}

// ==========================================================================
// PASO 2: DESTINOS
// ==========================================================================
function cambiarDestino(destino) {
  if (state.destino !== destino) state.gradoElegido = null;
  state.destino = destino;
  guardarProgresoLocal();
}

function renderPaso2() {
  const datos = window.DATOS_CORTES || [];
  if (!datos.length) return;

  const unisUnicas = new Set(datos.map(d => d.universidad.split("(")[0].trim())).size;
  const resumenTxt = $("resumen-nacional-txt");
  if (resumenTxt) {
    resumenTxt.textContent = `Compara las ${unisUnicas} universidades y ${datos.length} titulaciones oficiales disponibles en toda España.`;
  }

  const btnEsp = $("btn-toda-espana");
  if (btnEsp) {
    btnEsp.onclick = () => {
      cambiarDestino("Todas");
      irAPaso(3, true);
    };
  }

  const grid = $("grid-provincias");
  if (!grid) return;

  let barraBusqProv = $("barra-buscador-provincias");
  if (!barraBusqProv) {
    barraBusqProv = document.createElement("div");
    barraBusqProv.id = "barra-buscador-provincias";
    barraBusqProv.className = "glass-card mt-1 mb-1";
    barraBusqProv.style.padding = "0.9rem 1.1rem";
    barraBusqProv.innerHTML = `
      <div style="display: flex; gap: 0.75rem; align-items:center; flex-wrap:wrap;">
        <input type="search" id="input-busq-provincia" placeholder="Filtrar provincia o universidad (ej. Bizkaia, Madrid, Granada...)" style="flex:1; min-width:240px;">
        <span id="contador-provincias" class="muted-text" style="font-size:0.85rem;"></span>
      </div>
    `;
    grid.parentNode.insertBefore(barraBusqProv, grid);
  }

  const provincias = [...new Set(datos.map(d => d.provincia))].sort((a, b) =>
    a.localeCompare(b, "es")
  );
  const inputBusq = $("input-busq-provincia");
  const contadorProv = $("contador-provincias");

  const pintarProvincias = () => {
    const q = normalizarTexto(inputBusq ? inputBusq.value : "");
    grid.innerHTML = "";

    const filtradas = provincias.filter(prov => {
      if (!q) return true;
      if (normalizarTexto(prov).includes(q)) return true;
      return datos.some(
        d => d.provincia === prov && normalizarTexto(d.universidad).includes(q)
      );
    });

    if (contadorProv) {
      contadorProv.textContent = `${filtradas.length} de ${provincias.length} provincias`;
    }

    filtradas.forEach(prov => {
      const filasProv = datos.filter(d => d.provincia === prov);
      const unis = [...new Set(filasProv.map(d => d.universidad.split("(")[0].trim()))]
        .slice(0, 2)
        .join(", ");
      const card = document.createElement("div");
      card.className = "glass-card spotlight-card";
      card.innerHTML = `
        <div>
          <span class="pill-tag">${filasProv.length} titulaciones</span>
          <h4 style="margin-top:0.45rem;">${prov}</h4>
          <p class="muted-text mt-05">${unis}</p>
        </div>
        <button class="btn btn-glass btn-full">Elegir ${prov}</button>
      `;
      card.querySelector("button").onclick = () => {
        cambiarDestino(prov);
        irAPaso(3, true);
      };
      grid.appendChild(card);
    });

    const cardExt = document.createElement("div");
    cardExt.className = "glass-card card-disabled";
    cardExt.innerHTML = `
      <div>
        <span class="pill-tag-muted">Próximamente</span>
        <h4 style="margin-top:0.45rem;">Extranjero</h4>
        <p class="muted-text mt-05">Europa, Reino Unido y EE.UU.</p>
      </div>
      <button class="btn btn-glass btn-full" disabled>No disponible</button>
    `;
    grid.appendChild(cardExt);
  };

  if (inputBusq) inputBusq.oninput = pintarProvincias;
  pintarProvincias();
}

// ==========================================================================
// PASO 3: EXPEDIENTE DE BACHILLERATO
// ==========================================================================
function actualizarNMB() {
  const valsComunes = Object.values(state.notasB1Comunes);
  const valsModalidadB1 = [state.notaTroncalB1, ...state.eleccionesB1.map(e => e.nota)];
  const vals2 = Object.values(state.notasB2);
  const todas = [...valsComunes, ...valsModalidadB1, ...vals2];
  const media = todas.length ? todas.reduce((acc, v) => acc + v, 0) / todas.length : 8.0;
  state.nmb = Math.round(media * 1000) / 1000;

  const sideVal = $("sidebar-nmb-val");
  if (sideVal) sideVal.textContent = `${state.nmb.toFixed(3)} / 10`;

  const bannerNmb = $("banner-nmb");
  if (bannerNmb) {
    bannerNmb.innerHTML = `Nota Media de Bachillerato (NMB): <strong>${state.nmb.toFixed(3)} / 10</strong> - Aporta <strong>${(state.nmb * 0.6).toFixed(3)} puntos</strong> directos sobre 14.`;
  }

  guardarProgresoLocal();
}

function renderPaso3() {
  if (!state.modalidad || !MODALIDADES[state.modalidad]) {
    state.modalidad = "Ciencias y Tecnología";
  }
  const infoMod = MODALIDADES[state.modalidad];

  const titExp = $("titulo-expediente");
  const subDest = $("subtitulo-destino");
  if (titExp) titExp.textContent = `Expediente de Bachillerato · ${state.modalidad}`;
  if (subDest) {
    subDest.textContent = `Destino seleccionado: ${state.destino === "Todas" ? "Toda España" : state.destino}`;
  }

  const opcionesDisponibles = infoMod.opcionesB1;
  if (!opcionesDisponibles.includes(state.eleccionesB1[0]?.asig)) {
    state.eleccionesB1[0] = {
      asig: opcionesDisponibles[0],
      nota: state.eleccionesB1[0]?.nota || 8.0
    };
  }
  if (
    !opcionesDisponibles.includes(state.eleccionesB1[1]?.asig) ||
    state.eleccionesB1[1].asig === state.eleccionesB1[0].asig
  ) {
    const segunda =
      opcionesDisponibles.find(o => o !== state.eleccionesB1[0].asig) || opcionesDisponibles[1];
    state.eleccionesB1[1] = {
      asig: segunda,
      nota: state.eleccionesB1[1]?.nota || 8.0
    };
  }

  const contB1 = $("inputs-batxi1");
  if (contB1) {
    contB1.innerHTML = "";
    Object.entries(state.notasB1Comunes).forEach(([asig, val]) => {
      const row = document.createElement("div");
      row.className = "input-row";
      row.innerHTML = `<label>${asig}</label><input type="number" class="num-input" min="5" max="10" step="0.25" value="${val}">`;
      row.querySelector("input").oninput = e => {
        const num = Math.min(10, Math.max(5, parseFloat(e.target.value) || 5));
        state.notasB1Comunes[asig] = num;
        actualizarNMB();
      };
      row.querySelector("input").onchange = e => {
        e.target.value = state.notasB1Comunes[asig];
      };
      contB1.appendChild(row);
    });

    const rowTroncal = document.createElement("div");
    rowTroncal.className = "input-row";
    rowTroncal.innerHTML = `
      <label>${infoMod.troncalB1} <span style="font-size:0.72rem;color:var(--u-primary);margin-left:0.35rem;">(Troncal)</span></label>
      <input type="number" class="num-input" min="5" max="10" step="0.25" value="${state.notaTroncalB1}">
    `;
    rowTroncal.querySelector("input").oninput = e => {
      const num = Math.min(10, Math.max(5, parseFloat(e.target.value) || 5));
      state.notaTroncalB1 = num;
      actualizarNMB();
    };
    rowTroncal.querySelector("input").onchange = e => {
      e.target.value = state.notaTroncalB1;
    };
    contB1.appendChild(rowTroncal);

    [0, 1].forEach(idx => {
      const otroIdx = idx === 0 ? 1 : 0;
      const eleccionActual = state.eleccionesB1[idx];
      const otraElegida = state.eleccionesB1[otroIdx].asig;

      const rowSelect = document.createElement("div");
      rowSelect.className = "input-row-select";
      const optionsHtml = opcionesDisponibles
        .filter(op => op !== otraElegida)
        .map(op => `<option value="${op}" ${op === eleccionActual.asig ? "selected" : ""}>${op}</option>`)
        .join("");

      rowSelect.innerHTML = `
        <select aria-label="Asignatura de modalidad ${idx + 1} de 1º Bachillerato">
          ${optionsHtml}
        </select>
        <input type="number" class="num-input" min="5" max="10" step="0.25" value="${eleccionActual.nota}">
      `;

      const selEl = rowSelect.querySelector("select");
      const numEl = rowSelect.querySelector("input");

      selEl.onchange = e => {
        state.eleccionesB1[idx].asig = e.target.value;
        guardarProgresoLocal();
        renderPaso3();
      };

      numEl.oninput = e => {
        const num = Math.min(10, Math.max(5, parseFloat(e.target.value) || 5));
        state.eleccionesB1[idx].nota = num;
        actualizarNMB();
      };

      numEl.onchange = e => {
        e.target.value = state.eleccionesB1[idx].nota;
      };

      contB1.appendChild(rowSelect);
    });
  }

  const troncalesComunes = {
    "Lengua Castellana II": state.notasB2["Lengua Castellana II"] || 8.0,
    "Euskera y Literatura II": state.notasB2["Euskera y Literatura II"] || 7.5,
    "Historia de España": state.notasB2["Historia de España"] || 8.0,
    "Inglés II": state.notasB2["Inglés II"] || 8.5
  };

  const nuevasB2 = { ...troncalesComunes };
  infoMod.optativas.forEach(opt => {
    nuevasB2[opt] = state.notasB2[opt] || 8.25;
  });
  state.notasB2 = nuevasB2;

  const contB2 = $("inputs-batxi2");
  if (contB2) {
    contB2.innerHTML = "";
    Object.entries(state.notasB2).forEach(([asig, val]) => {
      const row = document.createElement("div");
      row.className = "input-row";
      row.innerHTML = `<label>${asig}</label><input type="number" class="num-input" min="5" max="10" step="0.25" value="${val}">`;
      row.querySelector("input").oninput = e => {
        const num = Math.min(10, Math.max(5, parseFloat(e.target.value) || 5));
        state.notasB2[asig] = num;
        delete state.notasObligatorias[asig];
        if (state.optativasFijadas[asig]) state.optativasFijadas[asig].nota = num;
        actualizarNMB();
      };
      row.querySelector("input").onchange = e => {
        e.target.value = state.notasB2[asig];
      };
      contB2.appendChild(row);
    });
  }

  actualizarNMB();

  const btnPond = $("btn-a-ponderaciones");
  if (btnPond) {
    btnPond.onclick = () => {
      state.verCatalogo = false;
      irAPaso(4, true);
    };
  }
}

// ==========================================================================
// CÁLCULO DE ADMISIÓN, COHERENCIA POR INGENIERÍA/GRADO Y VIABILIDAD PÚBLICA
// ==========================================================================
function ponderacionesDe(grado, provincia) {
  const listaPonds = window.DATOS_PONDERACIONES || [];
  if (!listaPonds.length) return {};
  let ponds = listaPonds.filter(p => p.grado === grado && p.provincia === provincia);
  if (!ponds.length) ponds = listaPonds.filter(p => p.grado === grado);
  return Object.fromEntries(ponds.map(p => [p.asignatura, p.ponderacion]));
}

function seleccionarMejorSedePublica(lista) {
  const conNotaReal = lista.filter(d => d.nota_oficial !== false && Number(d.nota_corte) > 5.05);
  const pool = conNotaReal.length ? conNotaReal : lista;
  return [...pool].sort((a, b) => Number(b.nota_corte) - Number(a.nota_corte))[0];
}

function obtenerSedePublicaReferencia(nombreGrado, provinciaPreferida) {
  const todos = window.DATOS_CORTES || [];
  const filasGrado = todos.filter(d => d.grado === nombreGrado);
  const todasPublicas = filasGrado.filter(d => esUniversidadPublica(d.tipo_universidad));

  if (todasPublicas.length > 0) {
    const publicasEnProv =
      provinciaPreferida && provinciaPreferida !== "Todas"
        ? todasPublicas.filter(d => d.provincia === provinciaPreferida)
        : [];
    if (publicasEnProv.length > 0) {
      const elegida = seleccionarMejorSedePublica(publicasEnProv);
      return { ...elegida, tienePublica: true, publicaEnDestino: true };
    }
    const elegidaNac = seleccionarMejorSedePublica(todasPublicas);
    return {
      ...elegidaNac,
      tienePublica: true,
      publicaEnDestino: provinciaPreferida === "Todas"
    };
  }

  const fallbackPriv = seleccionarMejorSedePublica(filasGrado);
  return { ...fallbackPriv, tienePublica: false, publicaEnDestino: false };
}

function obtenerMateriasCriticasGrado(nombreGrado, rama, pondDict) {
  const g = normalizarTexto(nombreGrado);

  if (
    g.includes("arquitectura") ||
    g.includes("edificacion") ||
    g.includes("civil") ||
    g.includes("obras publicas")
  ) {
    return ["Matemáticas II", "Dibujo Técnico II", "Física"];
  }
  if (
    g.includes("mecanica") ||
    g.includes("aeroespacial") ||
    g.includes("aerona") ||
    g.includes("naval") ||
    g.includes("industrial") ||
    g.includes("automocion") ||
    g.includes("diseno industrial")
  ) {
    return ["Matemáticas II", "Física", "Dibujo Técnico II", "Tecnología e Ingeniería II"];
  }
  if (
    g.includes("informatica") ||
    g.includes("software") ||
    g.includes("inteligencia artificial") ||
    g.includes("datos") ||
    g.includes("teleco") ||
    g.includes("electronica") ||
    g.includes("robotica") ||
    g.includes("ciberseguridad") ||
    g.includes("electrica")
  ) {
    return ["Matemáticas II", "Física", "Tecnología e Ingeniería II"];
  }
  if (
    g.includes("quimica") ||
    g.includes("materiales") ||
    g.includes("energia") ||
    g.includes("minas") ||
    g.includes("ambiental")
  ) {
    return ["Matemáticas II", "Química", "Física"];
  }
  if (
    g.includes("biomedica") ||
    g.includes("biotecnologia") ||
    g.includes("bioquimica")
  ) {
    return ["Biología", "Química", "Matemáticas II"];
  }
  if (
    g.includes("medicina") ||
    g.includes("enfermeria") ||
    g.includes("farmacia") ||
    g.includes("odontologia") ||
    g.includes("fisioterapia") ||
    g.includes("veterinaria") ||
    g.includes("nutricion") ||
    rama === "Ciencias de la Salud"
  ) {
    return ["Biología", "Química"];
  }
  if (g.includes("fisica") || g.includes("matematicas") || g.includes("estadistica")) {
    return ["Matemáticas II", "Física"];
  }
  if (
    g.includes("administracion") ||
    g.includes("ade") ||
    g.includes("economia") ||
    g.includes("finanzas") ||
    g.includes("marketing") ||
    g.includes("comercio")
  ) {
    return ["Matemáticas Aplicadas CCSS II", "Matemáticas II", "Empresa y Diseño de Modelos de Negocio"];
  }
  if (g.includes("derecho") || g.includes("criminologia") || g.includes("relaciones internacionales")) {
    return ["Historia de España", "Lengua Castellana II", "Latín II", "Geografía"];
  }
  if (g.includes("bellas artes") || g.includes("diseno") || g.includes("audiovisual")) {
    return ["Dibujo Artístico II", "Diseño", "Historia del Arte"];
  }

  const topPonds = Object.entries(pondDict)
    .filter(([, f]) => f >= 0.2)
    .map(([asig]) => asig);
  return topPonds.length ? topPonds : ["Matemáticas II", "Matemáticas Aplicadas CCSS II"];
}

function obtenerNotaEfectivaAlumno(asig) {
  const cfgVol = state.optativasFijadas[asig];
  if (cfgVol && cfgVol.fijada) return Number(cfgVol.nota);
  if (state.notasObligatorias[asig] !== undefined) return Number(state.notasObligatorias[asig]);
  if (state.notasB2[asig] !== undefined) return Number(state.notasB2[asig]);
  if (asig === "Matemáticas II" && state.modalidad === "Ciencias y Tecnología") {
    return Number(state.notaTroncalB1);
  }
  if (asig === "Matemáticas Aplicadas CCSS II" && state.modalidad === "Humanidades y Ciencias Sociales") {
    return Number(state.notaTroncalB1);
  }
  return null;
}

const aporte = (nota, factor) => (nota >= 5 ? nota * factor : 0);
const sumaDosMejores = lista =>
  [...lista]
    .sort((a, b) => b - a)
    .slice(0, 2)
    .reduce((a, b) => a + b, 0);

function evaluarAdmision(pondDict) {
  if (!state.modalidad || !MODALIDADES[state.modalidad]) {
    state.modalidad = "Ciencias y Tecnología";
  }
  const troncal = MODALIDADES[state.modalidad].troncal;
  const obligatorias = [
    "Lengua Castellana II",
    "Euskera y Literatura II",
    "Historia de España",
    "Inglés II",
    troncal
  ];

  obligatorias.forEach(a => {
    if (state.notasObligatorias[a] === undefined) {
      state.notasObligatorias[a] = state.notasB2[a] ?? 7.5;
    }
  });

  const mediaGen =
    obligatorias.reduce((acc, a) => acc + state.notasObligatorias[a], 0) / obligatorias.length;
  const ptsBach = state.nmb * 0.6;
  const ptsOblig = mediaGen * 0.4;
  const notaAcceso = ptsBach + ptsOblig;
  const tieneAcceso = mediaGen >= 4 && notaAcceso >= 5;

  const fijos = [];
  const libres = [];

  Object.entries(pondDict).forEach(([asig, factor]) => {
    const cfg = state.optativasFijadas[asig];
    if (cfg && cfg.fijada) fijos.push(aporte(cfg.nota, factor));
    else if (asig === troncal) fijos.push(aporte(state.notasObligatorias[troncal], factor));
    else libres.push(factor);
  });

  const ptsOpt = sumaDosMejores(fijos);
  const notaConLibres = x =>
    notaAcceso + sumaDosMejores([...fijos, ...libres.map(f => aporte(x, f))]);

  return {
    mediaGen,
    ptsBach,
    ptsOblig,
    ptsOpt,
    notaAcceso,
    tieneAcceso,
    libres,
    notaConLibres,
    notaActual: notaAcceso + ptsOpt,
    notaTecho: notaConLibres(10)
  };
}

function calcularNotaSimuladaGrado(pondDict) {
  const infoMod = MODALIDADES[state.modalidad] || MODALIDADES["Ciencias y Tecnología"];
  const troncal = infoMod.troncal;
  const obligatorias = [
    "Lengua Castellana II",
    "Euskera y Literatura II",
    "Historia de España",
    "Inglés II",
    troncal
  ];
  const mediaGen =
    obligatorias.reduce(
      (acc, a) => acc + (state.notasObligatorias[a] ?? state.notasB2[a] ?? 7.5),
      0
    ) / obligatorias.length;
  const notaAcceso = state.nmb * 0.6 + mediaGen * 0.4;

  const asignaturasB1Elegidas = state.eleccionesB1.map(e => e.asig);
  const materiasContinuadas = new Set();
  asignaturasB1Elegidas.forEach(b1 => {
    (CONTINUIDAD_B1_B2[b1] || []).forEach(b2 => materiasContinuadas.add(b2));
  });

  const aportes = Object.entries(pondDict)
    .map(([asig, factor]) => {
      const notaRaw = obtenerNotaEfectivaAlumno(asig);
      const notaEfectiva = notaRaw !== null ? notaRaw : 0;
      const pts = notaEfectiva >= 5 ? notaEfectiva * factor : 0;
      const vieneDeBatxi1 = materiasContinuadas.has(asig) || asig === troncal;
      return { asig, factor, notaEfectiva, pts, vieneDeBatxi1 };
    })
    .sort((a, b) => b.pts - a.pts);

  const top2 = aportes.slice(0, 2);
  const extraPts = top2.reduce((acc, it) => acc + it.pts, 0);

  return {
    notaTotal: notaAcceso + extraPts,
    notaAcceso,
    extraPts,
    top2
  };
}

function calcularRankingGrados() {
  const datos = window.DATOS_CORTES || [];
  if (!datos.length) return [];

  const infoMod = MODALIDADES[state.modalidad] || MODALIDADES["Ciencias y Tecnología"];
  const estrategia = state.estrategiaAsesoria || "equilibrado";

  const dispDestino =
    state.destino === "Todas" ? datos : datos.filter(d => d.provincia === state.destino);
  const basePool = dispDestino.length ? dispDestino : datos;
  const gradosUnicos = [...new Set(basePool.map(d => d.grado))];

  const evaluados = [];
  gradosUnicos.forEach(nombreGrado => {
    const fila = obtenerSedePublicaReferencia(nombreGrado, state.destino);
    if (!fila) return;

    const esPublica = fila.tienePublica;
    const corteReal = Number(fila.nota_corte) || 5.0;
    const pondDict = ponderacionesDe(fila.grado, fila.provincia);
    const sim = calcularNotaSimuladaGrado(pondDict);
    const margen = sim.notaTotal - corteReal;

    let scoreAdmision = 0;
    if (!esPublica) {
      scoreAdmision = 12;
    } else if (sim.notaTotal < 5.0) {
      scoreAdmision = 5;
    } else {
      const prob = 100 / (1 + Math.exp(-(margen - 0.15) * 2.15));
      scoreAdmision = Math.max(5, Math.min(99, Math.round(prob)));
    }

    const materiasCriticas = obtenerMateriasCriticasGrado(fila.grado, fila.rama, pondDict);
    const notasCriticasAlumno = materiasCriticas
      .map(m => ({ asig: m, nota: obtenerNotaEfectivaAlumno(m) }))
      .filter(x => x.nota !== null);

    let mediaCriticas = 6.0;
    let peorNotaCritica = 6.0;
    let detalleDebil = null;

    if (notasCriticasAlumno.length > 0) {
      mediaCriticas =
        notasCriticasAlumno.reduce((acc, it) => acc + it.nota, 0) / notasCriticasAlumno.length;
      const ordenada = [...notasCriticasAlumno].sort((a, b) => a.nota - b.nota);
      peorNotaCritica = ordenada[0].nota;
      if (peorNotaCritica < 6.5) {
        detalleDebil = `${ordenada[0].asig} (${peorNotaCritica.toFixed(2)})`;
      }
    } else {
      mediaCriticas = 4.2;
      peorNotaCritica = 4.0;
      detalleDebil = `sin base en ${materiasCriticas[0]}`;
    }

    const afinidadRama = infoMod.ramasAfines.includes(fila.rama) ? 12 : -14;
    const bonusContinuidadB1 = sim.top2.filter(it => it.vieneDeBatxi1).length * 4;
    const penalizacionDebilidad =
      peorNotaCritica < 5.0
        ? -34
        : peorNotaCritica < 6.0
          ? -24
          : peorNotaCritica < 6.8
            ? -12
            : 0;

    const scoreEncaje = Math.max(
      8,
      Math.min(
        99,
        Math.round((mediaCriticas / 10) * 82 + afinidadRama + bonusContinuidadB1 + penalizacionDebilidad)
      )
    );

    const nombreNorm = normalizarTexto(fila.grado);
    const matchAltaEmpleo = PALABRAS_ALTA_EMPLEABILIDAD.some(p => nombreNorm.includes(p));
    let baseMercado = 62;
    if (fila.rama === "Ingeniería y Arquitectura" || fila.rama === "Ciencias de la Salud") {
      baseMercado = 86;
    } else if (fila.rama === "Ciencias" || fila.rama === "Ciencias Sociales y Jurídicas") {
      baseMercado = 74;
    }
    if (matchAltaEmpleo) baseMercado = Math.min(95, baseMercado + 7);

    const factorRendimiento = Math.max(0.58, Math.min(1.06, 0.56 + (mediaCriticas / 10) * 0.5));
    const scoreEmpleo = Math.max(
      18,
      Math.min(99, Math.round(baseMercado * factorRendimiento))
    );

    const penalizacionSinPublica = esPublica ? 1 : 0.42;
    const factorCoherencia = peorNotaCritica < 5.5 ? 0.62 : peorNotaCritica < 6.5 ? 0.82 : 1.0;
    let indiceGlobal = 0;

    if (estrategia === "segura") {
      indiceGlobal = Math.round(
        (scoreAdmision * 0.55 + scoreEncaje * 0.33 + scoreEmpleo * 0.12) *
          penalizacionSinPublica *
          factorCoherencia
      );
    } else if (estrategia === "ambicion") {
      const factorExigencia = Math.min(100, Math.round((corteReal / 14) * 100));
      indiceGlobal = Math.round(
        (scoreEncaje * 0.48 + factorExigencia * 0.27 + scoreAdmision * 0.25) *
          penalizacionSinPublica *
          factorCoherencia
      );
    } else if (estrategia === "empleabilidad") {
      indiceGlobal = Math.round(
        (scoreEmpleo * 0.48 + scoreEncaje * 0.32 + scoreAdmision * 0.2) *
          penalizacionSinPublica *
          factorCoherencia
      );
    } else {
      indiceGlobal = Math.round(
        (scoreAdmision * 0.38 + scoreEncaje * 0.42 + scoreEmpleo * 0.2) *
          penalizacionSinPublica *
          factorCoherencia
      );
    }

    indiceGlobal = Math.max(10, Math.min(99, indiceGlobal));

    let veredictoClase = "verdict-warn";
    let veredictoTexto = "Al límite (Pública)";
    if (!esPublica) {
      veredictoClase = "verdict-priv";
      veredictoTexto = "Solo Univ. Privada";
    } else if (detalleDebil && peorNotaCritica < 6.0) {
      veredictoClase = "verdict-risk";
      veredictoTexto = "Base floja para este grado";
    } else if (margen >= 0.45) {
      veredictoClase = "verdict-ok";
      veredictoTexto = "Viable en Pública";
    } else if (margen < -0.35) {
      veredictoClase = "verdict-risk";
      veredictoTexto = "Nota insuficiente (Pública)";
    }

    const asigClave =
      sim.top2.map(a => `${a.asig} (x${a.factor})`).join(" + ") || "Sin ponderación directa";
    const uniCorta = fila.universidad.split("(")[0].trim();
    const avisoFueraProv =
      esPublica && !fila.publicaEnDestino && state.destino !== "Todas"
        ? ` (en ${state.destino} solo privada; corte público en <strong>${fila.provincia}</strong>)`
        : "";

    let diagnostico = "";
    if (!esPublica) {
      diagnostico = `Este grado <strong>no tiene oferta en Universidad Pública</strong> en España; solo está disponible en privada (${uniCorta}).`;
    } else if (detalleDebil && peorNotaCritica < 6.2) {
      diagnostico = `Cuidado: exige buena base en <strong>${materiasCriticas.slice(0, 2).join(" y ")}</strong> y ahora llevas <strong>${detalleDebil}</strong>. Corte público en <strong>${uniCorta}</strong>: ${corteReal.toFixed(2)}.`;
    } else if (margen >= 0.45) {
      diagnostico = `Encaja con tu nivel en <strong>${materiasCriticas[0]}</strong> (${mediaCriticas.toFixed(1)} media) y superas por <strong>+${margen.toFixed(2)} pts</strong> el corte público de <strong>${uniCorta}</strong> (${corteReal.toFixed(2)})${avisoFueraProv}.`;
    } else if (margen >= -0.35) {
      diagnostico = `Al límite en pública (<strong>${uniCorta}</strong>${avisoFueraProv}: ${margen >= 0 ? "+" : ""}${margen.toFixed(2)} pts). Subir en <strong>${asigClave}</strong> te mete dentro.`;
    } else {
      diagnostico = `Te faltan <strong>${Math.abs(margen).toFixed(2)} pts</strong> para el corte público de <strong>${uniCorta}</strong> (${corteReal.toFixed(2)})${avisoFueraProv}. Exprime <strong>${asigClave}</strong>.`;
    }

    evaluados.push({
      grado: fila.grado,
      provincia: fila.provincia,
      universidad: fila.universidad,
      rama: fila.rama,
      esPublica,
      nota_corte: corteReal,
      notaProyectada: sim.notaTotal,
      margen,
      scoreAdmision,
      scoreEncaje,
      scoreEmpleo,
      indiceGlobal,
      veredictoClase,
      veredictoTexto,
      diagnostico
    });
  });

  return evaluados.sort((a, b) => b.indiceGlobal - a.indiceGlobal || b.margen - a.margen);
}

let timerAsesoriaDebounce = null;
function programarActualizacionAsesoria() {
  clearTimeout(timerAsesoriaDebounce);
  timerAsesoriaDebounce = setTimeout(() => {
    renderTarjetasAsesoriaTop3();
  }, 120);
}

function renderTarjetasAsesoriaTop3() {
  const gridTop = $("grid-top-grados");
  if (!gridTop) return;

  const datos = window.DATOS_CORTES || [];
  const ranking = calcularRankingGrados();
  if (!ranking.length) return;

  let toolbar = $("toolbar-estrategia-asesoria");
  if (!toolbar) {
    toolbar = document.createElement("div");
    toolbar.id = "toolbar-estrategia-asesoria";
    toolbar.className = "asesoria-toolbar";
    gridTop.parentNode.insertBefore(toolbar, gridTop);
  }

  const estActual =
    ESTRATEGIAS_ASESORIA[state.estrategiaAsesoria] || ESTRATEGIAS_ASESORIA.equilibrado;
  const resumenBatxi1 = state.eleccionesB1.map(e => e.asig).filter(Boolean).join(" + ");

  toolbar.innerHTML = `
    <div style="max-width: 540px;">
      <strong style="font-size:0.88rem;color:var(--u-ink);">Corte real de Universidad Pública · 1º Batxi: ${resumenBatxi1}</strong>
      <p class="muted-text" style="font-size:0.78rem; margin-top:0.2rem;">${estActual.desc}</p>
    </div>
    <div class="asesoria-pills">
      ${Object.entries(ESTRATEGIAS_ASESORIA)
        .map(
          ([key, cfg]) => `
        <button type="button" class="asesoria-pill-btn ${state.estrategiaAsesoria === key ? "active" : ""}" data-est="${key}">
          ${cfg.label}
        </button>
      `
        )
        .join("")}
    </div>
  `;

  toolbar.querySelectorAll(".asesoria-pill-btn").forEach(btn => {
    btn.onclick = () => {
      state.estrategiaAsesoria = btn.dataset.est;
      guardarProgresoLocal();
      renderTarjetasAsesoriaTop3();
    };
  });

  const frag = document.createDocumentFragment();
  const top3 = ranking.slice(0, 3);

  top3.forEach((item, i) => {
    const esActivo = state.gradoElegido === item.grado;
    const numCampus = datos.filter(d => d.grado === item.grado).length;
    const etiquetaCorte = item.esPublica ? "Corte Pública" : "Corte Privada";

    const card = document.createElement("div");
    card.className = "glass-card spotlight-card";
    card.innerHTML = `
      <div>
        <div style="display: flex; justify-content:space-between; align-items:center; gap:0.4rem; flex-wrap:wrap;">
          <span class="pill-tag">#${i + 1} · Índice ${item.indiceGlobal}/100</span>
          <span class="verdict-badge ${item.veredictoClase}">${item.veredictoTexto}</span>
        </div>
        <h4 style="margin-top:0.55rem;">${item.grado}</h4>
        <p class="muted-text" style="font-size:0.78rem; margin-top:0.25rem;">
          ${numCampus} campus · ${etiquetaCorte}: <strong>${item.nota_corte.toFixed(2)}</strong> · Tu nota: <strong>${item.notaProyectada.toFixed(2)}</strong>
        </p>
        <div class="criterio-mini-grid">
          <div class="criterio-row">
            <div class="criterio-row-top"><span>Posibilidad de entrar (Pública)</span><strong>${item.scoreAdmision}%</strong></div>
            <div class="criterio-track"><div class="criterio-fill ${claseBarraPorValor(item.scoreAdmision)}" style="width:${item.scoreAdmision}%;"></div></div>
          </div>
          <div class="criterio-row">
            <div class="criterio-row-top"><span>Afinidad real con tus notas clave</span><strong>${item.scoreEncaje}%</strong></div>
            <div class="criterio-track"><div class="criterio-fill ${claseBarraPorValor(item.scoreEncaje)}" style="width:${item.scoreEncaje}%;"></div></div>
          </div>
          <div class="criterio-row">
            <div class="criterio-row-top"><span>Empleabilidad y proyección</span><strong>${item.scoreEmpleo}%</strong></div>
            <div class="criterio-track"><div class="criterio-fill ${claseBarraPorValor(item.scoreEmpleo)}" style="width:${item.scoreEmpleo}%;"></div></div>
          </div>
        </div>
        <div class="diagnostico-box">${item.diagnostico}</div>
      </div>
      <button class="btn ${esActivo ? "btn-primary" : "btn-glass"} btn-full">
        ${esActivo ? "Simulando este grado" : "Simular este grado →"}
      </button>
    `;

    card.querySelector("button").onclick = () => {
      state.gradoElegido = item.grado;
      state.provinciaElegida = item.provincia;
      guardarProgresoLocal();
      renderTarjetasAsesoriaTop3();
      renderSimuladorGradoActivo();
    };
    frag.appendChild(card);
  });

  const totalGradosUnicos = new Set(datos.map(d => d.grado)).size;
  const cardResto = document.createElement("div");
  cardResto.className = "glass-card spotlight-card";
  cardResto.innerHTML = `
    <div>
      <span class="pill-tag-muted">Buscador con Autocompletado</span>
      <h4 style="margin-top:0.55rem;">Buscar entre ${totalGradosUnicos} grados</h4>
      <p class="muted-text mt-05">Escribe las primeras letras y elige el grado exacto de la lista desplegable oficial.</p>
      <div class="diagnostico-box mt-1">
        Filtra también por rama académica, nota de corte máxima o universidad pública/privada.
      </div>
    </div>
    <button class="btn ${state.verCatalogo ? "btn-primary" : "btn-glass"} btn-full">
      ${state.verCatalogo ? "Ocultar buscador" : "Buscar grado"}
    </button>
  `;

  cardResto.querySelector("button").onclick = () => {
    state.verCatalogo = !state.verCatalogo;
    renderCatalogoRamas();
    const b = cardResto.querySelector("button");
    b.textContent = state.verCatalogo ? "Ocultar buscador" : "Buscar grado";
    b.className = `btn ${state.verCatalogo ? "btn-primary" : "btn-glass"} btn-full`;
  };
  frag.appendChild(cardResto);

  gridTop.innerHTML = "";
  gridTop.appendChild(frag);
}

function renderPaso4() {
  const ranking = calcularRankingGrados();
  if (!ranking.length) return;

  if (!state.gradoElegido) {
    state.gradoElegido = ranking[0].grado;
    state.provinciaElegida = ranking[0].provincia;
  }

  renderTarjetasAsesoriaTop3();

  const btnShare = $("btn-compartir-simulacion");
  if (btnShare) {
    btnShare.onclick = () => {
      const url = new URL(window.location.origin + window.location.pathname);
      url.searchParams.set("mod", state.modalidad);
      url.searchParams.set("nmb", state.nmb.toFixed(3));
      if (state.gradoElegido) url.searchParams.set("grado", state.gradoElegido);
      navigator.clipboard?.writeText(url.toString()).catch(() => {});
      btnShare.textContent = "Enlace copiado al portapapeles";
      setTimeout(() => {
        btnShare.textContent = "Copiar enlace con mi simulación";
      }, 2800);
    };
  }

  renderCatalogoRamas();
  renderSimuladorGradoActivo();
}

// ==========================================================================
// AUTOCOMPLETADO INTELIGENTE DE GRADOS UNIVERSITARIOS
// ==========================================================================
function conectarAutocompletadoGrados(inputEl, onSeleccionarGrado) {
  if (!inputEl || inputEl.dataset.acReady === "1") return;
  inputEl.dataset.acReady = "1";

  const wrapper = document.createElement("div");
  wrapper.className = "autocomplete-wrapper";
  inputEl.parentNode.insertBefore(wrapper, inputEl);
  wrapper.appendChild(inputEl);

  const dropdown = document.createElement("div");
  dropdown.className = "autocomplete-dropdown hidden";
  wrapper.appendChild(dropdown);

  const actualizarSugerencias = () => {
    const datos = window.DATOS_CORTES || [];
    const q = normalizarTexto(inputEl.value.trim());
    if (!q) {
      dropdown.classList.add("hidden");
      return;
    }

    const mapaGrados = new Map();
    datos.forEach(d => {
      if (!normalizarTexto(d.grado).includes(q)) return;
      const esPub = esUniversidadPublica(d.tipo_universidad);
      const corteVal = Number(d.nota_corte) || 5.0;
      if (!mapaGrados.has(d.grado)) {
        mapaGrados.set(d.grado, {
          grado: d.grado,
          rama: d.rama,
          corteRef: corteVal,
          tienePublica: esPub,
          campus: 1
        });
      } else {
        const prev = mapaGrados.get(d.grado);
        if (esPub && !prev.tienePublica) {
          prev.corteRef = corteVal;
          prev.tienePublica = true;
        } else if (esPub === prev.tienePublica && corteVal > 5.05) {
          prev.corteRef = prev.corteRef <= 5.05 ? corteVal : Math.min(prev.corteRef, corteVal);
        }
        prev.campus += 1;
      }
    });

    const sugerencias = [...mapaGrados.values()]
      .sort((a, b) => {
        const empA = normalizarTexto(a.grado).startsWith(q) ? 0 : 1;
        const empB = normalizarTexto(b.grado).startsWith(q) ? 0 : 1;
        return empA - empB || a.grado.localeCompare(b.grado, "es");
      })
      .slice(0, 12);

    if (!sugerencias.length) {
      dropdown.innerHTML = `<div class="autocomplete-item" style="color:var(--u-ink2);cursor:default;">No hay grados que coincidan con "${inputEl.value}"</div>`;
      dropdown.classList.remove("hidden");
      return;
    }

    dropdown.innerHTML = sugerencias
      .map(
        s => `
      <div class="autocomplete-item" data-grado="${s.grado.replace(/"/g, "&quot;")}">
        <div>
          <strong>${s.grado}</strong>
          <div style="font-size:0.7rem;color:var(--u-ink2);">${s.rama} · ${s.campus} campus</div>
        </div>
        <span class="autocomplete-meta">${s.tienePublica ? "Pública" : "Solo Privada"} desde ${s.corteRef.toFixed(2)}</span>
      </div>
    `
      )
      .join("");

    dropdown.querySelectorAll(".autocomplete-item[data-grado]").forEach(item => {
      item.onmousedown = e => {
        e.preventDefault();
        const gradoSel = item.dataset.grado;
        inputEl.value = gradoSel;
        dropdown.classList.add("hidden");
        onSeleccionarGrado(gradoSel);
      };
    });

    dropdown.classList.remove("hidden");
  };

  inputEl.addEventListener("input", actualizarSugerencias);
  inputEl.addEventListener("focus", actualizarSugerencias);
  inputEl.addEventListener("blur", () => {
    setTimeout(() => dropdown.classList.add("hidden"), 160);
  });
}

function renderCatalogoRamas() {
  const box = $("catalogo-ramas");
  if (!box) return;
  if (!state.verCatalogo) {
    box.classList.add("hidden");
    return;
  }
  box.classList.remove("hidden");

  const datos = window.DATOS_CORTES || [];
  const ramas = ["Todas", ...new Set(datos.map(d => d.rama))].sort((a, b) =>
    a === "Todas" ? -1 : b === "Todas" ? 1 : a.localeCompare(b, "es")
  );
  if (!state.ramaActiva || !ramas.includes(state.ramaActiva)) {
    state.ramaActiva = "Todas";
  }

  let panelFiltros = $("panel-filtros-catalogo");
  if (!panelFiltros) {
    panelFiltros = document.createElement("div");
    panelFiltros.id = "panel-filtros-catalogo";
    panelFiltros.className = "glass-card mt-1 mb-1";
    panelFiltros.style.padding = "1rem 1.2rem";
    panelFiltros.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:0.85rem; align-items:end;">
        <div style="grid-column:span 2; min-width:240px;">
          <label style="display:block; font-size:0.8rem; opacity:0.8; margin-bottom:0.35rem;">Escribe para ver sugerencias de grados oficiales</label>
          <input type="search" id="input-busqueda-grado" autocomplete="off" placeholder="Empieza a escribir (ej. Medi, Infor, Biot, ADE...)">
        </div>
        <div>
          <label style="display:block; font-size:0.8rem; opacity:0.8; margin-bottom:0.35rem;">Tipo de universidad</label>
          <select id="filtro-tipo-catalogo">
            <option value="Todas">Pública y Privada</option>
            <option value="Pública">Solo Pública</option>
            <option value="Privada">Solo Privada</option>
          </select>
        </div>
        <div>
          <label style="display:block; font-size:0.8rem; opacity:0.8; margin-bottom:0.35rem;">
            Nota de corte máx: <strong id="lbl-corte-max-catalogo">14.00</strong>
          </label>
          <input type="range" id="filtro-corte-catalogo" min="5" max="14" step="0.25" value="14">
        </div>
        <div>
          <label style="display:block; font-size:0.8rem; opacity:0.8; margin-bottom:0.35rem;">Ámbito geográfico</label>
          <select id="filtro-destino-catalogo">
            <option value="destino">Mi destino (${state.destino === "Todas" ? "Toda España" : state.destino})</option>
            <option value="espana">Toda España</option>
          </select>
        </div>
      </div>
      <div style="display: flex; justify-content:space-between; align-items:center; margin-top:0.8rem; flex-wrap:wrap; gap:0.5rem;">
        <span id="resumen-resultados-catalogo" class="muted-text" style="font-size:0.85rem;"></span>
        <button type="button" id="btn-limpiar-filtros-catalogo" class="btn btn-glass" style="padding:0.35rem 0.75rem; font-size:0.8rem;">Limpiar filtros</button>
      </div>
    `;
    box.insertBefore(panelFiltros, box.firstChild);

    const inpBusq = $("input-busqueda-grado");
    const selTipo = $("filtro-tipo-catalogo");
    const rngCorte = $("filtro-corte-catalogo");
    const selDest = $("filtro-destino-catalogo");
    const btnClear = $("btn-limpiar-filtros-catalogo");

    inpBusq.value = state.busquedaCatalogo;
    selTipo.value = state.filtroTipoCatalogo;
    rngCorte.value = state.filtroCorteMaxCatalogo;

    conectarAutocompletadoGrados(inpBusq, gradoSeleccionado => {
      state.busquedaCatalogo = gradoSeleccionado;
      state.gradoElegido = gradoSeleccionado;
      const refPub = obtenerSedePublicaReferencia(gradoSeleccionado, state.destino);
      if (refPub) state.provinciaElegida = refPub.provincia;
      guardarProgresoLocal();
      pintarResultadosCatalogo();
      renderTarjetasAsesoriaTop3();
      renderSimuladorGradoActivo();
    });

    inpBusq.oninput = e => {
      state.busquedaCatalogo = e.target.value;
      pintarResultadosCatalogo();
    };

    selTipo.onchange = e => {
      state.filtroTipoCatalogo = e.target.value;
      pintarResultadosCatalogo();
    };

    rngCorte.oninput = e => {
      state.filtroCorteMaxCatalogo = parseFloat(e.target.value);
      $("lbl-corte-max-catalogo").textContent = state.filtroCorteMaxCatalogo.toFixed(2);
      pintarResultadosCatalogo();
    };

    selDest.onchange = () => pintarResultadosCatalogo();

    btnClear.onclick = () => {
      state.busquedaCatalogo = "";
      state.filtroTipoCatalogo = "Todas";
      state.filtroCorteMaxCatalogo = 14;
      state.ramaActiva = "Todas";
      inpBusq.value = "";
      selTipo.value = "Todas";
      rngCorte.value = 14;
      $("lbl-corte-max-catalogo").textContent = "14.00";
      selDest.value = "destino";
      renderCatalogoRamas();
    };
  } else {
    const selDest = $("filtro-destino-catalogo");
    if (selDest && selDest.options[0]) {
      selDest.options[0].textContent = `Mi destino (${state.destino === "Todas" ? "Toda España" : state.destino})`;
    }
  }

  const tabsBar = $("tabs-ramas");
  if (tabsBar) {
    tabsBar.innerHTML = "";
    ramas.forEach(rama => {
      const b = document.createElement("button");
      b.className = `tab-btn ${rama === state.ramaActiva ? "active" : ""}`;
      b.textContent = rama;
      b.onclick = () => {
        state.ramaActiva = rama;
        renderCatalogoRamas();
      };
      tabsBar.appendChild(b);
    });
  }

  pintarResultadosCatalogo();
}

function pintarResultadosCatalogo() {
  const gridRama = $("grid-grados-rama");
  const resumenEl = $("resumen-resultados-catalogo");
  if (!gridRama) return;

  const datos = window.DATOS_CORTES || [];
  const q = normalizarTexto(state.busquedaCatalogo.trim());
  const selDest = $("filtro-destino-catalogo");
  const usarSoloDestino = selDest ? selDest.value === "destino" : true;

  const filasFiltradas = datos.filter(d => {
    if (usarSoloDestino && state.destino !== "Todas" && d.provincia !== state.destino) return false;
    if (state.ramaActiva !== "Todas" && d.rama !== state.ramaActiva) return false;
    if (state.filtroTipoCatalogo !== "Todas" && d.tipo_universidad !== state.filtroTipoCatalogo) return false;
    if (Number(d.nota_corte) > state.filtroCorteMaxCatalogo) return false;
    if (q) {
      const matchGrado = normalizarTexto(d.grado).includes(q);
      const matchUni = normalizarTexto(d.universidad).includes(q);
      const matchProv = normalizarTexto(d.provincia).includes(q);
      if (!matchGrado && !matchUni && !matchProv) return false;
    }
    return true;
  });

  const gradosUnicos = [...new Set(filasFiltradas.map(d => d.grado))].sort((a, b) =>
    a.localeCompare(b, "es")
  );
  const LIMITE_RENDER = 60;
  const visibles = gradosUnicos.slice(0, LIMITE_RENDER);

  if (resumenEl) {
    resumenEl.textContent =
      gradosUnicos.length > LIMITE_RENDER
        ? `Mostrando ${LIMITE_RENDER} de ${gradosUnicos.length} titulaciones encontradas (afina tu búsqueda para ver menos)`
        : `${gradosUnicos.length} titulaciones encontradas (${filasFiltradas.length} campus)`;
  }

  gridRama.innerHTML = "";
  if (!visibles.length) {
    gridRama.innerHTML = `
      <div class="glass-card" style="grid-column: 1/-1; text-align:center; padding: 1.5rem;">
        <h4>No hemos encontrado grados con esos filtros</h4>
        <p class="muted-text mt-05">Prueba a subir la nota de corte máxima, cambiar a "Toda España" o limpiar la búsqueda.</p>
      </div>
    `;
    return;
  }

  visibles.forEach(gr => {
    const campusGr = filasFiltradas.filter(d => d.grado === gr);
    const campusPub = campusGr.filter(d => esUniversidadPublica(d.tipo_universidad));
    const poolCortes = campusPub.length ? campusPub : campusGr;
    const cortes = poolCortes.map(d => Number(d.nota_corte));
    const minC = Math.min(...cortes);
    const maxC = Math.max(...cortes);
    const rangoTxt = minC === maxC ? maxC.toFixed(2) : `${minC.toFixed(2)} - ${maxC.toFixed(2)}`;
    const esActual = state.gradoElegido === gr;

    const c = document.createElement("div");
    c.className = "glass-card spotlight-card";
    c.innerHTML = `
      <div>
        <span class="pill-tag-muted" style="font-size:0.72rem;">${campusGr[0].rama}</span>
        <strong style="display:block; margin-top:0.35rem;">${gr}</strong>
        <p class="muted-text mt-05">${campusGr.length} campus · Corte ${campusPub.length ? "Pública" : "Privada"}: ${rangoTxt}</p>
      </div>
      <button class="btn ${esActual ? "btn-primary" : "btn-glass"} btn-full">
        ${esActual ? "Grado cargado" : "Cargar grado →"}
      </button>
    `;

    c.querySelector("button").onclick = () => {
      state.gradoElegido = gr;
      const refPub = obtenerSedePublicaReferencia(gr, state.destino);
      if (refPub) state.provinciaElegida = refPub.provincia;
      guardarProgresoLocal();
      renderPaso4();
      $("banner-grado-activo")?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    gridRama.appendChild(c);
  });
}

function renderSimuladorGradoActivo() {
  if (!state.modalidad || !MODALIDADES[state.modalidad]) {
    state.modalidad = "Ciencias y Tecnología";
  }
  const infoMod = MODALIDADES[state.modalidad];
  const troncal = infoMod.troncal;
  const datos = window.DATOS_CORTES || [];
  const campusGrado = datos.filter(d => d.grado === state.gradoElegido);
  if (!campusGrado.length) return;

  const filaRef = obtenerSedePublicaReferencia(state.gradoElegido, state.destino);
  state.provinciaElegida = filaRef.provincia;

  const pondDict = ponderacionesDe(state.gradoElegido, state.provinciaElegida);
  const pond02 =
    Object.entries(pondDict)
      .filter(([, v]) => v === 0.2)
      .map(([k]) => k)
      .join(", ") || "Ninguna";

  const bannerGrado = $("banner-grado-activo");
  if (bannerGrado) {
    const avisoSede = filaRef.tienePublica
      ? `<strong>Sede Pública de ref.:</strong> ${filaRef.universidad} (Corte: <strong>${Number(filaRef.nota_corte).toFixed(2)}</strong>)`
      : `<strong style="color:var(--u-danger);">Sin oferta Pública en España (ref. Privada):</strong> ${filaRef.universidad} (Corte: <strong>${Number(filaRef.nota_corte).toFixed(2)}</strong>)`;

    bannerGrado.innerHTML =
      `<strong>Grado activo:</strong> ${state.gradoElegido} (${campusGrado.length} campus). ` +
      `${avisoSede} · <strong>Ponderan 0.2:</strong> ${pond02}`;
  }

  const obligatorias = [
    "Lengua Castellana II",
    "Euskera y Literatura II",
    "Historia de España",
    "Inglés II",
    troncal
  ];

  const contOblig = $("sliders-obligatorias");
  if (contOblig) {
    contOblig.innerHTML = "";
    obligatorias.forEach(asig => {
      if (state.notasObligatorias[asig] === undefined) {
        state.notasObligatorias[asig] = state.notasB2[asig] ?? 7.5;
      }
      const div = document.createElement("div");
      div.className = "slider-item";
      div.innerHTML = `
        <div class="slider-header">
          <span>${asig}</span>
          <span class="slider-val">${state.notasObligatorias[asig].toFixed(2)}</span>
        </div>
        <input type="range" min="0" max="10" step="0.25" value="${state.notasObligatorias[asig]}">
      `;
      const slider = div.querySelector("input");
      const valSpan = div.querySelector(".slider-val");
      slider.oninput = e => {
        const v = parseFloat(e.target.value);
        state.notasObligatorias[asig] = v;
        valSpan.textContent = v.toFixed(2);
        recalcularEBAU(filaRef, obligatorias, pondDict);
        guardarProgresoLocal();
        programarActualizacionAsesoria();
      };
      contOblig.appendChild(div);
    });
  }

  const contVol = $("sliders-voluntarias");
  if (contVol) {
    contVol.innerHTML = "";
    Object.entries(pondDict).forEach(([asig, factor]) => {
      if (!state.optativasFijadas[asig]) {
        state.optativasFijadas[asig] = { fijada: false, nota: state.notasB2[asig] || 8.0 };
      }
      const cfg = state.optativasFijadas[asig];
      const row = document.createElement("div");
      row.className = "opt-row";

      if (asig === troncal) {
        row.innerHTML = `
          <div class="opt-top"><span class="toggle-label">Troncal (x${factor})</span></div>
          <span class="muted-text"><strong>${asig}</strong> · Usa la nota de la fase obligatoria</span>
        `;
        contVol.appendChild(row);
        return;
      }

      row.innerHTML = `
        <div class="opt-top">
          <label class="toggle-label">
            <input type="checkbox" ${cfg.fijada ? "checked" : ""}>
            Fijar (x${factor})
          </label>
          <span class="slider-val">${cfg.fijada ? cfg.nota.toFixed(2) : "Automático"}</span>
        </div>
        <div class="opt-body">
          ${
            cfg.fijada
              ? `<div class="slider-header"><span>${asig}</span></div><input type="range" min="0" max="10" step="0.25" value="${cfg.nota}">`
              : `<span class="muted-text"><strong>${asig}</strong> · Se calculará nota necesaria</span>`
          }
        </div>
      `;

      const chk = row.querySelector('input[type="checkbox"]');
      chk.onchange = e => {
        state.optativasFijadas[asig].fijada = e.target.checked;
        guardarProgresoLocal();
        renderSimuladorGradoActivo();
        programarActualizacionAsesoria();
      };

      const rangeEl = row.querySelector('input[type="range"]');
      if (rangeEl) {
        const spanEl = row.querySelector(".slider-val");
        rangeEl.oninput = e => {
          const v = parseFloat(e.target.value);
          state.optativasFijadas[asig].nota = v;
          spanEl.textContent = v.toFixed(2);
          recalcularEBAU(filaRef, obligatorias, pondDict);
          guardarProgresoLocal();
          programarActualizacionAsesoria();
        };
      }

      contVol.appendChild(row);
    });
  }

  recalcularEBAU(filaRef, obligatorias, pondDict);

  const btnMapa = $("btn-ir-mapa");
  if (btnMapa) {
    btnMapa.textContent = `Ver ${campusGrado.length} campus en el mapa →`;
    btnMapa.onclick = () => {
      state.modoMapaPaso5 = "universidades";
      irAPaso(5, true);
    };
  }
}

function recalcularEBAU(filaRef, obligatorias, pondDict) {
  const notaCorte = Number(filaRef.nota_corte);
  const r = evaluarAdmision(pondDict);
  const tipoLabel = filaRef.tienePublica ? "corte público" : "corte privado";

  if ($("seg-bach")) {
    const pctBach = Math.min(100, (r.ptsBach / 14) * 100);
    const pctOblig = Math.min(100 - pctBach, (r.ptsOblig / 14) * 100);
    const pctOpt = Math.min(100 - pctBach - pctOblig, (r.ptsOpt / 14) * 100);
    const pctCorte = Math.min(98, Math.max(2, (notaCorte / 14) * 100));

    $("seg-bach").style.width = `${pctBach}%`;
    $("seg-oblig").style.width = `${pctOblig}%`;
    $("seg-opt").style.width = `${pctOpt}%`;
    if ($("score-cutoff-marker")) $("score-cutoff-marker").style.left = `${pctCorte}%`;
    if ($("cutoff-flag-label")) {
      $("cutoff-flag-label").textContent = `${filaRef.tienePublica ? "Pública" : "Privada"} ${notaCorte.toFixed(2)}`;
    }
  }

  if ($("leg-bach")) $("leg-bach").textContent = `${r.ptsBach.toFixed(2)} pts`;
  if ($("leg-oblig")) $("leg-oblig").textContent = `${r.ptsOblig.toFixed(2)} pts`;
  if ($("leg-opt")) $("leg-opt").textContent = `+${r.ptsOpt.toFixed(2)} pts`;
  if ($("leg-total")) $("leg-total").textContent = `${r.notaActual.toFixed(2)} / 14`;

  if ($("kpi-corte")) $("kpi-corte").textContent = `${notaCorte.toFixed(2)} / 14`;
  if ($("kpi-techo")) $("kpi-techo").textContent = `${r.notaTecho.toFixed(2)} / 14`;

  const kpiNec = $("kpi-necesaria");
  const alertBox = $("alerta-resultado");
  const planBBox = $("plan-b-container");
  const gridPlanB = $("grid-plan-b");

  const mostrar = (kpi, tipo, texto) => {
    if (kpiNec) kpiNec.textContent = kpi;
    if (alertBox) {
      alertBox.className = `status-alert ${tipo} mt-1`;
      alertBox.textContent = texto;
    }
  };

  let necesitaPlanB = false;
  if (!r.tieneAcceso) {
    mostrar(
      "-",
      "err",
      `Sin acceso todavía: necesitas al menos un 4 de media en la fase obligatoria (tienes ${r.mediaGen.toFixed(2)}) y un 5 de nota de acceso (tienes ${r.notaAcceso.toFixed(2)}).`
    );
  } else if (r.notaActual >= notaCorte) {
    mostrar(
      "No necesaria",
      "ok",
      `Viable en ${filaRef.tienePublica ? "Universidad Pública" : "Universidad Privada"}: con tus notas fijadas ya alcanzas ${r.notaActual.toFixed(2)} puntos (el ${tipoLabel} es ${notaCorte.toFixed(2)}).`
    );
  } else if (!r.libres.length || r.notaTecho < notaCorte - 1e-9) {
    mostrar(
      "Inalcanzable",
      "err",
      `Techo insuficiente para el ${tipoLabel}: como máximo llegarías a ${r.notaTecho.toFixed(2)} (faltan ${(notaCorte - r.notaTecho).toFixed(2)} pts).`
    );
    necesitaPlanB = true;
  } else {
    let c = 500;
    while (c < 1000 && r.notaConLibres(c / 100) < notaCorte - 1e-9) c++;
    const req = (c / 100).toFixed(2);
    mostrar(
      `${req} / 10`,
      "warn",
      `Necesitas al menos un ${req} sobre 10 en las asignaturas específicas libres para alcanzar el ${tipoLabel} de ${notaCorte.toFixed(2)}.`
    );
    if (c >= 900) necesitaPlanB = true;
  }

  const datos = window.DATOS_CORTES || [];
  if (planBBox && gridPlanB && necesitaPlanB && r.tieneAcceso) {
    const pool =
      state.destino === "Todas" ? datos : datos.filter(d => d.provincia === state.destino);
    const candidatos = (pool.length ? pool : datos)
      .filter(d => d.grado !== state.gradoElegido && esUniversidadPublica(d.tipo_universidad))
      .map(d => {
        const ev = evaluarAdmision(ponderacionesDe(d.grado, d.provincia));
        return { ...d, techoUser: ev.notaTecho };
      })
      .filter(d => d.techoUser >= Number(d.nota_corte))
      .sort((a, b) => (a.rama === filaRef.rama ? -1 : 1) || Number(b.nota_corte) - Number(a.nota_corte));

    const unicos = [];
    const vistos = new Set();
    for (const item of candidatos) {
      if (!vistos.has(item.grado)) {
        vistos.add(item.grado);
        unicos.push(item);
      }
      if (unicos.length === 3) break;
    }

    if (unicos.length) {
      planBBox.classList.remove("hidden");
      gridPlanB.innerHTML = "";
      unicos.forEach(alt => {
        const card = document.createElement("div");
        card.className = "glass-card spotlight-card";
        card.innerHTML = `
          <div>
            <span class="pill-tag">${alt.rama} · Pública</span>
            <h4 style="margin-top:0.45rem;">${alt.grado}</h4>
            <p class="muted-text mt-05">${alt.universidad.split("(")[0].trim()} · Corte Pública: <strong>${Number(alt.nota_corte).toFixed(2)}</strong></p>
            <p class="muted-text">Tu techo aquí: <strong style="color:var(--u-ok)">${alt.techoUser.toFixed(2)} / 14</strong></p>
          </div>
          <button type="button" class="btn btn-glass btn-full">Probar este Plan B →</button>
        `;
        card.querySelector("button").onclick = () => {
          state.gradoElegido = alt.grado;
          state.provinciaElegida = alt.provincia;
          guardarProgresoLocal();
          renderPaso4();
        };
        gridPlanB.appendChild(card);
      });
      return;
    }
  }

  if (planBBox) planBBox.classList.add("hidden");
}

// ==========================================================================
// PASO 5: MAPAS DE UNIVERSIDADES Y RANKING + MAPA DE CALOR DE FIESTA
// ==========================================================================
const ZONAS_FIESTA_UNIVERSITARIA = [
  {
    id: "salamanca",
    puesto: 1,
    ciudad: "Salamanca",
    provincia: "Salamanca",
    indiceFiesta: 99,
    intensidadCalor: 1.0,
    nivel: "Nº 1 Nacional · Leyenda Universitaria",
    diasClave: "Miércoles, Jueves, Viernes y Sábado",
    precioMedio: "Muy asequible (2,5€ - 6€)",
    img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85",
    zona: "Gran Vía · Bordadores · Plaza Mayor · Van Dyck",
    ambiente: "Jueves universitarios míticos, pisos de estudiantes a 5 min andando y locales con precios muy asequibles.",
    porqueTop: "Está en el #1 porque prácticamente toda su población joven es universitaria y vive en el centro: no necesitas transporte, las fiestas universitarias de cada facultad llenan la ciudad cada jueves y los precios son de los más bajos de España.",
    zonasDetalle: [
      { nombre: "Calle Bordadores y Monterrey", tipo: "Pubs y música comercial/urbana", desc: "El epicentro de los jueves universitarios: calles peatonalizadas llenas de estudiantes de todas las facultades." },
      { nombre: "Gran Vía y Varillas", tipo: "Copas y salas hasta madrugada", desc: "Decenas de locales pegados unos a otros donde entrar gratis o con consumición a precio estudiante." },
      { nombre: "Zona Van Dyck", tipo: "Tardeo y tapeo universitario", desc: "Ruta obligatoria de pinchos a 1,50€-2€ antes de bajar hacia el centro." }
    ],
    lat: 40.965,
    lon: -5.664
  },
  {
    id: "granada",
    puesto: 2,
    ciudad: "Granada",
    provincia: "Granada",
    indiceFiesta: 98,
    intensidadCalor: 0.96,
    nivel: "Nº 2 Nacional · Capital del Tapeo y Erasmus",
    diasClave: "Martes, Jueves, Viernes y Sábado",
    precioMedio: "Muy bajo (tapa gratis con bebida)",
    img: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=1400&q=85",
    zona: "Pedro Antonio de Alarcón · Calle Elvira · Ganivet",
    ambiente: "Ruta de tapas gratis antes de salir y ambiente universitario diario de lunes a sábado.",
    porqueTop: "Ocupa el #2 por su combinación única en Europa: cena gratis a base de tapas gigantes con cada consumición, enorme comunidad Erasmus y ambiente universitario real incluso un martes o miércoles.",
    zonasDetalle: [
      { nombre: "Pedro Antonio de Alarcón", tipo: "El barrio estudiante por excelencia", desc: "Decenas de bares de tapas y pubs universitarios donde empieza la noche todos los días de la semana." },
      { nombre: "Calle Elvira y Plaza Nueva", tipo: "Ambiente alternativo y Erasmus", desc: "Bares con encanto a los pies del Albaicín con ambiente internacional." },
      { nombre: "Ganivet y Recogidas", tipo: "Salas y discotecas", desc: "Zona más arreglada con locales de baile hasta altas horas." }
    ],
    lat: 37.176,
    lon: -3.603
  },
  {
    id: "madrid",
    puesto: 3,
    ciudad: "Madrid",
    provincia: "Madrid",
    indiceFiesta: 96,
    intensidadCalor: 0.92,
    nivel: "Nº 3 Nacional · Oferta Infinita 24/7",
    diasClave: "Miércoles a Domingo",
    precioMedio: "Medio-Alto (8€ - 18€)",
    img: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1400&q=85",
    zona: "Moncloa · Argüelles · Malasaña · Huertas",
    ambiente: "Desde los bajos de Argüelles junto a Ciudad Universitaria hasta salas y discotecas de referencia.",
    porqueTop: "Está en el #3 por volumen puro y variedad: alberga la mayor concentración de universitarios del país en Ciudad Universitaria y tiene sesiones universitarias específicas cada noche con transporte nocturno (Búhos) a toda la comunidad.",
    zonasDetalle: [
      { nombre: "Bajos de Argüelles y Moncloa", tipo: "Previa y ambiente 100% campus", desc: "A 10 minutos de las facultades y colegios mayores; copas baratas y ambiente universitario puro." },
      { nombre: "Malasaña y Tribunal", tipo: "Indie, pop y bares alternativos", desc: "Calles llenas de bares pequeños, música variada y mucho ambiente joven." },
      { nombre: "Atocha, Huertas y Castellana", tipo: "Grandes salas y fiestas universitarias", desc: "Macro-sesiones universitarias los jueves y viernes con DJs nacionales." }
    ],
    lat: 40.431,
    lon: -3.718
  },
  {
    id: "santiago",
    puesto: 4,
    ciudad: "Santiago de Compostela",
    provincia: "A Coruña",
    indiceFiesta: 94,
    intensidadCalor: 0.86,
    nivel: "Nº 4 Nacional · Ciudad 100% Campus",
    diasClave: "Jueves y Sábado",
    precioMedio: "Bajo (3€ - 7€)",
    img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1400&q=85",
    zona: "Zona Vieja · Rúa Nova · Ensanche",
    ambiente: "Ciudad 100% universitaria donde todo el mundo se encuentra en la Zona Vieja.",
    porqueTop: "Entra en el #4 porque los jueves universitarios de Santiago son una institución en el norte: la Zona Vieja histórica se transforma entera en una fiesta peatonal donde conoces a gente de todas las carreras.",
    zonasDetalle: [
      { nombre: "Zona Vieja (Rúa do Franco y Rúa Nova)", tipo: "Vinos, tapas y pubs históricos", desc: "El corazón de la noche compostelana bajo los soportales de piedra." },
      { nombre: "Zona Nueva / Ensanche", tipo: "Locales de copas y música actual", desc: "Ambiente moderno junto a los pisos de estudiantes." }
    ],
    lat: 42.878,
    lon: -8.544
  },
  {
    id: "valencia",
    puesto: 5,
    ciudad: "Valencia",
    provincia: "Valencia",
    indiceFiesta: 92,
    intensidadCalor: 0.82,
    nivel: "Nº 5 Nacional · Clima, Playa y Barrio del Cedro",
    diasClave: "Jueves, Viernes y Sábado",
    precioMedio: "Medio (4€ - 10€)",
    img: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1400&q=85",
    zona: "Blasco Ibáñez · Plaza del Cedro · El Carmen · Ruzafa",
    ambiente: "El barrio del Cedro reúne facultades, terrazas y pubs universitarios a pie de calle.",
    porqueTop: "Está en el #5 gracias al buen tiempo casi todo el año, la cercanía entre UV y UPV y barrios universitarios pegados a las residencias y a la playa.",
    zonasDetalle: [
      { nombre: "Plaza del Cedro y Honduras", tipo: "Epicentro universitario", desc: "Terrazas llenas desde la tarde justo entre los campus de Blasco Ibáñez y Tarongers." },
      { nombre: "Barrio del Carmen", tipo: "Casco histórico y pubs", desc: "Callejuelas con locales de todo tipo de música y ambiente internacional." },
      { nombre: "Ruzafa y Marina", tipo: "Tardeo y clubs", desc: "El barrio de moda para cenar, tomar algo y seguir en clubs junto al mar." }
    ],
    lat: 39.474,
    lon: -0.354
  },
  {
    id: "sevilla",
    puesto: 6,
    ciudad: "Sevilla",
    provincia: "Sevilla",
    indiceFiesta: 90,
    intensidadCalor: 0.78,
    nivel: "Nº 6 Nacional · Terrazas Todo el Año",
    diasClave: "Jueves, Viernes y Sábado",
    precioMedio: "Bajo-Medio (3,5€ - 9€)",
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1400&q=85",
    zona: "Alameda de Hércules · Viapol · Alfalfa · Calle Betis",
    ambiente: "Terrazas todo el año en Viapol junto al campus y noches largas en la Alameda.",
    porqueTop: "Se sitúa en el #6 por su vida en la calle ininterrumpida: los jueves en Viapol y la Alameda reúnen a miles de universitarios con temperaturas suaves incluso en invierno.",
    zonasDetalle: [
      { nombre: "Viapol y San Bernardo", tipo: "Jueves universitarios al salir de clase", desc: "Pegado a las facultades de Economía, Derecho y Turismo." },
      { nombre: "Alameda de Hércules", tipo: "Ambiente abierto y variado", desc: "Gran bulevar peatonal repleto de bares y pubs alternativos." },
      { nombre: "Calle Betis (Triana)", tipo: "Copas junto al río Guadalquivir", desc: "Vistas al río y locales animados hasta la madrugada." }
    ],
    lat: 37.399,
    lon: -5.993
  },
  {
    id: "barcelona",
    puesto: 7,
    ciudad: "Barcelona",
    provincia: "Barcelona",
    indiceFiesta: 89,
    intensidadCalor: 0.75,
    nivel: "Nº 7 Nacional · Escena Internacional y Clubs",
    diasClave: "Miércoles a Domingo",
    precioMedio: "Alto (10€ - 20€)",
    img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1400&q=85",
    zona: "Eixample · Gràcia · Poblenou · Zona Alta",
    ambiente: "Gran variedad de salas, coctelerías universitarias y sesiones internacionales junto al mar.",
    porqueTop: "Está en el #7 por tener algunos de los mejores clubs de Europa y una mezcla enorme de estudiantes locales e internacionales, aunque con precios más altos que otras ciudades universitarias.",
    zonasDetalle: [
      { nombre: "Gràcia y Eixample", tipo: "Plazas y bares universitarios", desc: "Ambiente cercano y plazas llenas de gente joven al caer la tarde." },
      { nombre: "Poblenou (Marina)", tipo: "Salas indie, rock y electrónica", desc: "Naves industriales reconvertidas en salas míticas como Razzmatazz." },
      { nombre: "Zona Alta / Diagonal", tipo: "Sesiones universitarias", desc: "Locales frecuentados por estudiantes de UB, UPC y universidades privadas." }
    ],
    lat: 41.394,
    lon: 2.162
  },
  {
    id: "bilbao",
    puesto: 8,
    ciudad: "Bilbao / Bizkaia",
    provincia: "Bizkaia",
    indiceFiesta: 87,
    intensidadCalor: 0.70,
    nivel: "Nº 8 Nacional · Poteo y Fiestas de Facultad",
    diasClave: "Jueves, Viernes y Sábado",
    precioMedio: "Medio (4€ - 9€)",
    img: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1400&q=85",
    zona: "Licenciado Poza · Mazarredo · Casco Viejo · Deusto",
    ambiente: "Poteo por Licenciado Poza tras clase y salas en el centro a un paso de Deusto y Sarriko.",
    porqueTop: "Entra en el #8 por la cultura del poteo de los jueves en Poza y Casco Viejo, sumada a las macrofiestas universitarias de las facultades de la UPV/EHU y Deusto.",
    zonasDetalle: [
      { nombre: "Licenciado Poza y García Rivero", tipo: "Poteo universitario de jueves", desc: "La calle más animada para empezar con zuritos, pintxos y ambiente joven." },
      { nombre: "Casco Viejo (Somera y Barrenkale)", tipo: "Bares y ambiente cercano", desc: "Calles estrechas con música y precios más económicos." },
      { nombre: "Alameda Mazarredo y Abando", tipo: "Salas y discotecas", desc: "A 5 minutos andando desde Deusto cruzando la pasarela Zubizuri." }
    ],
    lat: 43.263,
    lon: -2.936
  },
  {
    id: "malaga",
    puesto: 9,
    ciudad: "Málaga",
    provincia: "Málaga",
    indiceFiesta: 85,
    intensidadCalor: 0.66,
    nivel: "Nº 9 Nacional · Tardeo en Teatinos y Centro",
    diasClave: "Jueves, Viernes y Sábado",
    precioMedio: "Medio (4€ - 9€)",
    img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1400&q=85",
    zona: "Teatinos · Centro Histórico · Plaza Mitjana",
    ambiente: "Tardeo en Teatinos junto a las facultades y noche en el centro histórico.",
    porqueTop: "Está en el #9 por la comodidad del metro que conecta el barrio universitario de Teatinos directamente con el centro histórico en pocos minutos.",
    zonasDetalle: [
      { nombre: "Barrio de Teatinos", tipo: "Zona universitaria 100%", desc: "Bares y terrazas alrededor del campus de la UMA para salir nada más terminar clase." },
      { nombre: "Plaza Mitjana y Uncibay", tipo: "Noche en el Centro Histórico", desc: "Pubs y salas concentrados en pleno casco antiguo." }
    ],
    lat: 36.721,
    lon: -4.421
  },
  {
    id: "pamplona",
    puesto: 10,
    ciudad: "Pamplona / Navarra",
    provincia: "Navarra",
    indiceFiesta: 83,
    intensidadCalor: 0.62,
    nivel: "Nº 10 Nacional · Juevintxo en lo Viejo",
    diasClave: "Jueves y Sábado",
    precioMedio: "Bajo-Medio (3€ - 7€)",
    img: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=85",
    zona: "San Nicolás · Jarauta · Iturrama · Yamaguchi",
    ambiente: "Jueves de pintxopote en el Casco Antiguo y muy buen ambiente en Iturrama.",
    porqueTop: "Cierra el Top 10 gracias al famoso 'Juevintxo' del Casco Antiguo y la enorme vida universitaria generada por UPNA y Universidad de Navarra.",
    zonasDetalle: [
      { nombre: "Calle San Nicolás y Jarauta", tipo: "Juevintxo universitario", desc: "Pintxo + bebida a precio reducido todos los jueves con ambiente lleno." },
      { nombre: "Iturrama", tipo: "Barrio estudiante", desc: "Bares y cafeterías entre ambos campus universitarios." }
    ],
    lat: 42.816,
    lon: -1.644
  },
  {
    id: "zaragoza",
    puesto: 11,
    ciudad: "Zaragoza",
    provincia: "Zaragoza",
    indiceFiesta: 81,
    intensidadCalor: 0.56,
    nivel: "Nº 11 Nacional · El Tubo y Campus San Francisco",
    diasClave: "Jueves, Viernes y Sábado",
    precioMedio: "Bajo-Medio (3€ - 8€)",
    img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85",
    zona: "El Tubo · La Zona · Campus San Francisco",
    ambiente: "Tapeo en El Tubo y bares universitarios alrededor de la Plaza San Francisco.",
    porqueTop: "Destaca por tener todos los bares concentrados en distancias cortas y precios muy accesibles para estudiantes.",
    zonasDetalle: [
      { nombre: "Breton y Campus San Francisco", tipo: "Ambiente estudiante", desc: "Bares económicos junto al campus principal de UNIZAR." },
      { nombre: "El Tubo y Casco", tipo: "Tapeo y copas", desc: "Calles estrechas con muchísima vida los fines de semana." }
    ],
    lat: 41.648,
    lon: -0.892
  },
  {
    id: "laguna",
    puesto: 12,
    ciudad: "San Cristóbal de La Laguna",
    provincia: "Santa Cruz de Tenerife",
    indiceFiesta: 80,
    intensidadCalor: 0.54,
    nivel: "Nº 12 Nacional · El Cuadrilátero Canario",
    diasClave: "Jueves, Viernes y Sábado",
    precioMedio: "Bajo (2,5€ - 6€)",
    img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1400&q=85",
    zona: "El Cuadrilátero · Calle Heraclio Sánchez",
    ambiente: "Punto de encuentro universitario por excelencia en Tenerife con decenas de locales juntos.",
    porqueTop: "Es la referencia universitaria de Canarias: cuatro calles formando un cuadrado donde se concentra todo el ambiente estudiantil de la ULL.",
    zonasDetalle: [
      { nombre: "El Cuadrilátero", tipo: "Epicentro universitario", desc: "Decenas de pubs y bares puerta con puerta llenos de estudiantes cada jueves." }
    ],
    lat: 28.487,
    lon: -16.316
  }
];

function idCampusUnico(ficha) {
  return `${ficha.universidad}_${ficha.grado}_${ficha.provincia}`;
}

function guardarFavoritosLS() {
  try {
    localStorage.setItem(CLAVE_FAV_LS, JSON.stringify(state.favoritos));
  } catch {}
}

function renderComparadorFavoritos() {
  const grid = $("grid-favoritos-comparador");
  const btnVaciar = $("btn-vaciar-favoritos");
  if (!grid) return;

  if (!state.favoritos.length) {
    if (btnVaciar) btnVaciar.classList.add("hidden");
    grid.innerHTML = '<p class="muted-text">Todavía no has guardado ningún campus en favoritos.</p>';
    return;
  }

  if (btnVaciar) {
    btnVaciar.classList.remove("hidden");
    btnVaciar.onclick = () => {
      state.favoritos = [];
      guardarFavoritosLS();
      renderComparadorFavoritos();
    };
  }

  grid.innerHTML = "";
  state.favoritos.forEach((ficha, idx) => {
    const res = evaluarAdmision(ponderacionesDe(ficha.grado, ficha.provincia));
    const margen = res.notaTecho - Number(ficha.nota_corte);
    const ok = res.tieneAcceso && margen >= 0;
    const esPub = esUniversidadPublica(ficha.tipo_universidad);

    const card = document.createElement("div");
    card.className = "glass-card spotlight-card";
    card.innerHTML = `
      <div>
        <span class="${esPub ? "pill-tag" : "pill-tag-muted"}">${ficha.provincia} · ${esPub ? "Pública" : "Privada"}</span>
        <h4 style="margin-top:0.45rem;">${ficha.universidad.split("(")[0].trim()}</h4>
        <p class="muted-text mt-05"><strong>${ficha.grado}</strong></p>
        <div class="input-row mt-05"><span>Nota de corte</span><strong>${Number(ficha.nota_corte).toFixed(2)}</strong></div>
        <div class="input-row mt-05"><span>Tu techo aquí</span><strong style="color:${ok ? "var(--u-ok)" : "var(--u-danger)"}">${res.notaTecho.toFixed(2)} (${margen >= 0 ? "+" : ""}${margen.toFixed(2)})</strong></div>
        <div class="input-row mt-05"><span>Precio anual</span><strong>${ficha.precio_anual_eur} €</strong></div>
      </div>
      <button type="button" class="btn btn-glass btn-full">Quitar del comparador</button>
    `;
    card.querySelector("button").onclick = () => {
      state.favoritos.splice(idx, 1);
      guardarFavoritosLS();
      renderComparadorFavoritos();
    };
    grid.appendChild(card);
  });
}

function volverAVistaMapa() {
  const vistaMapa = $("vista-solo-mapa");
  const vistaFicha = $("vista-ficha-fullscreen");
  if (vistaFicha) {
    vistaFicha.classList.add("hidden");
    vistaFicha.style.setProperty("display", "none", "important");
  }
  if (vistaMapa) {
    vistaMapa.classList.remove("hidden");
    vistaMapa.style.setProperty("display", "block", "important");
  }
  renderComparadorFavoritos();
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (state.mapaLeaflet) {
    setTimeout(() => {
      state.mapaLeaflet.invalidateSize(true);
      state.mapaLeaflet.flyTo([40.45, -3.7], 6, { duration: 0.7 });
    }, 120);
  }
}

function abrirFichaPantallaCompleta(ficha) {
  const vistaMapa = $("vista-solo-mapa");
  const vistaFicha = $("vista-ficha-fullscreen");
  const datos = window.DATOS_CORTES || [];

  const resultado = evaluarAdmision(ponderacionesDe(ficha.grado, ficha.provincia));
  const techo = resultado.notaTecho;
  const supera = resultado.tieneAcceso && techo >= Number(ficha.nota_corte);
  const diff = Math.abs(techo - Number(ficha.nota_corte)).toFixed(2);
  const otros = datos.filter(d => d.universidad === ficha.universidad);
  const fotoCampus =
    FOTOS_CAMPUS_RAMA[ficha.rama] || FOTOS_CAMPUS_RAMA["Ingeniería y Arquitectura"];
  const esPub = esUniversidadPublica(ficha.tipo_universidad);

  const bc = $("breadcrumb-campus");
  if (bc) bc.textContent = `${ficha.provincia} · Universidad ${esPub ? "Pública" : "Privada"}`;

  const btnFav = $("btn-toggle-favorito-ficha");
  if (btnFav) {
    const actualizarBotonFav = () => {
      const existe = state.favoritos.some(f => idCampusUnico(f) === idCampusUnico(ficha));
      btnFav.textContent = existe ? "Guardado en comparador" : "Guardar en comparador";
      btnFav.className = `btn ${existe ? "btn-primary" : "btn-glass"}`;
    };
    actualizarBotonFav();

    btnFav.onclick = () => {
      const id = idCampusUnico(ficha);
      const idx = state.favoritos.findIndex(f => idCampusUnico(f) === id);
      if (idx >= 0) {
        state.favoritos.splice(idx, 1);
      } else {
        if (state.favoritos.length >= 3) state.favoritos.shift();
        state.favoritos.push(ficha);
      }
      guardarFavoritosLS();
      actualizarBotonFav();
    };
  }

  let otrosHtml = "";
  if (otros.length > 0) {
    otrosHtml = `
      <h3 class="mt-2 mb-1">Titulaciones disponibles en este campus (${otros.length})</h3>
      <div class="grid-3">
        ${otros
          .map(
            o => `
          <div class="glass-card spotlight-card">
            <div>
              <span class="pill-tag">${o.rama}</span>
              <h4 style="margin-top:0.45rem;">${o.grado}</h4>
              <p class="muted-text mt-05">Nota de corte: <strong>${Number(o.nota_corte).toFixed(2)} / 14</strong></p>
              <p class="muted-text">Precio 1er curso: <strong>${o.precio_anual_eur} € / año</strong></p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  const contFicha = $("contenido-ficha-fullscreen");
  if (contFicha) {
    contFicha.innerHTML = `
      <div class="campus-hero-banner">
        <img src="${fotoCampus}" alt="${ficha.universidad}">
        <div class="campus-hero-overlay">
          <span class="${esPub ? "pill-tag" : "pill-tag-muted"}">Universidad ${esPub ? "Pública" : "Privada"} · ${ficha.provincia}</span>
          <h2 class="campus-hero-title">${ficha.universidad}</h2>
          <p class="campus-degree-sub">${ficha.grado}</p>
        </div>
      </div>
      <div class="grid-3 mt-1">
        <div class="glass-card spotlight-card">
          <span class="metric-label">Nota de corte oficial</span>
          <span class="metric-value accent-num">${Number(ficha.nota_corte).toFixed(2)} / 14</span>
        </div>
        <div class="glass-card spotlight-card">
          <span class="metric-label">Coste anual estimado (60 ECTS)</span>
          <span class="metric-value">${ficha.precio_anual_eur} € / año</span>
        </div>
        <div class="glass-card spotlight-card">
          <span class="metric-label">Tu techo simulado</span>
          <span class="metric-value">${techo.toFixed(2)} / 14</span>
        </div>
      </div>
      <div class="status-alert ${supera ? "ok" : "err"} mt-1">
        ${
          supera
            ? `Admisión viable: con tu techo simulado (${techo.toFixed(2)}) superas la nota de corte por +${diff} puntos.`
            : !resultado.tieneAcceso
              ? `Sin acceso todavía: revisa las notas de la fase obligatoria.`
              : `Margen insuficiente: con tu techo simulado (${techo.toFixed(2)}) te faltan ${diff} puntos para alcanzar el corte.`
        }
      </div>
      ${otrosHtml}
    `;
  }

  if (vistaMapa) {
    vistaMapa.classList.add("hidden");
    vistaMapa.style.setProperty("display", "none", "important");
  }
  if (vistaFicha) {
    vistaFicha.classList.remove("hidden");
    vistaFicha.style.setProperty("display", "block", "important");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================================================
// MAPA DE CALOR + RANKING DE FIESTA + PANTALLA DETALLADA POR SITIO
// ==========================================================================
function abrirDetalleSitioFiesta(sitioId) {
  state.sitioFiestaDetalleId = sitioId;
  renderVistaMapaFiestaPaso5();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function pintarCapasCalorTermico(mapa, zonas) {
  zonas.forEach(z => {
    const t = z.intensidadCalor; // 0.54 .. 1.0
    const rBase = 24000 + t * 52000;

    // Capa 1: difusión térmica exterior (amarillo-ámbar suave)
    L.circle([z.lat, z.lon], {
      radius: rBase * 1.65,
      stroke: false,
      fillColor: "#facc15",
      fillOpacity: 0.14
    })
      .addTo(mapa)
      .on("click", () => abrirDetalleSitioFiesta(z.id));

    // Capa 2: halo medio naranja intenso
    L.circle([z.lat, z.lon], {
      radius: rBase * 1.15,
      stroke: false,
      fillColor: "#f97316",
      fillOpacity: 0.24
    })
      .addTo(mapa)
      .on("click", () => abrirDetalleSitioFiesta(z.id));

    // Capa 3: zona caliente carmesí
    L.circle([z.lat, z.lon], {
      radius: rBase * 0.72,
      stroke: false,
      fillColor: "#ff1e56",
      fillOpacity: 0.36
    })
      .addTo(mapa)
      .on("click", () => abrirDetalleSitioFiesta(z.id));

    // Capa 4: núcleo incandescente central
    L.circle([z.lat, z.lon], {
      radius: rBase * 0.36,
      stroke: false,
      fillColor: "#ff0044",
      fillOpacity: 0.52
    })
      .addTo(mapa)
      .on("click", () => abrirDetalleSitioFiesta(z.id));

    const iconFiesta = L.divIcon({
      className: "unipath-div-icon",
      html: `<div class="pin-fiesta-rank" title="#${z.puesto} ${z.ciudad}">#${z.puesto}</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });

    L.marker([z.lat, z.lon], { icon: iconFiesta, zIndexOffset: 500 + (20 - z.puesto) })
      .bindTooltip(
        `<div style="min-width:220px; line-height:1.42;">
          <strong style="color:var(--u-primary);">#${z.puesto} · ${z.ciudad} (${z.indiceFiesta}/100)</strong><br>
          <span style="color:var(--u-ink2); font-size:0.75rem;">${z.zona}</span><br>
          <span style="font-size:0.73rem; opacity:0.92;">Haz clic para abrir su pantalla y ver por qué está en este puesto →</span>
        </div>`,
        { className: "unipath-map-tooltip", direction: "top", offset: [0, -14] }
      )
      .on("click", () => abrirDetalleSitioFiesta(z.id))
      .addTo(mapa);
  });
}

function renderVistaMapaFiestaPaso5() {
  const paso5El = $("paso-5");
  if (!paso5El) return;

  paso5El.classList.remove("hidden");
  paso5El.style.setProperty("display", "block", "important");
  paso5El.style.setProperty("opacity", "1", "important");
  paso5El.style.setProperty("visibility", "visible", "important");

  let panelFiesta = $("panel-mapa-fiesta-unipath");
  if (!panelFiesta) {
    panelFiesta = document.createElement("div");
    panelFiesta.id = "panel-mapa-fiesta-unipath";
    paso5El.appendChild(panelFiesta);
  }
  panelFiesta.classList.remove("hidden");
  panelFiesta.style.setProperty("display", "block", "important");
  panelFiesta.style.setProperty("opacity", "1", "important");
  panelFiesta.style.setProperty("visibility", "visible", "important");

  const rankingOrdenado = [...ZONAS_FIESTA_UNIVERSITARIA].sort((a, b) => a.puesto - b.puesto);

  // SI HAY UN SITIO SELECCIONADO -> PANTALLA DEDICADA DEL SITIO
  if (state.sitioFiestaDetalleId) {
    const sitio = rankingOrdenado.find(s => s.id === state.sitioFiestaDetalleId);
    if (!sitio) {
      state.sitioFiestaDetalleId = null;
      renderVistaMapaFiestaPaso5();
      return;
    }

    if (state.mapaFiestaLeaflet) {
      try { state.mapaFiestaLeaflet.remove(); } catch {}
      state.mapaFiestaLeaflet = null;
    }

    panelFiesta.innerHTML = `
      <div class="metodo-detail-screen">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:1rem;">
          <button type="button" id="btn-volver-mapa-calor-fiesta" class="btn btn-glass">← Volver al mapa de calor y ranking</button>
          <span class="fiesta-rank-badge ${sitio.puesto <= 3 ? "fiesta-rank-top1" : ""}">
            Puesto #${sitio.puesto} del Ranking Nacional · Índice Fiesta ${sitio.indiceFiesta}/100
          </span>
        </div>

        <div class="fiesta-detalle-hero">
          <img src="${sitio.img}" alt="${sitio.ciudad}">
          <div class="fiesta-detalle-hero-overlay">
            <span class="pill-tag">${sitio.nivel}</span>
            <h2 style="margin-top:0.55rem; font-size:clamp(1.6rem, 3vw, 2.2rem); color:#ffffff; letter-spacing:-0.02em;">
              #${sitio.puesto} · ${sitio.ciudad} (${sitio.provincia})
            </h2>
            <p style="color:rgba(255,255,255,0.88); font-size:0.9rem; margin-top:0.35rem; max-width:760px;">
              ${sitio.ambiente}
            </p>
          </div>
        </div>

        <div class="grid-3 mt-1 mb-1">
          <div class="glass-card spotlight-card">
            <span class="metric-label">Posición en el Top</span>
            <span class="metric-value accent-num">#${sitio.puesto} de ${rankingOrdenado.length}</span>
          </div>
          <div class="glass-card spotlight-card">
            <span class="metric-label">Días fuertes de fiesta</span>
            <span class="metric-value" style="font-size:1.05rem;">${sitio.diasClave}</span>
          </div>
          <div class="glass-card spotlight-card">
            <span class="metric-label">Nivel de precios</span>
            <span class="metric-value" style="font-size:1.05rem;">${sitio.precioMedio}</span>
          </div>
        </div>

        <div class="glass-card mb-1" style="">
          <h3 style="color:var(--u-primary);">¿Por qué ${sitio.ciudad} está en el #${sitio.puesto} de este Top?</h3>
          <p style="font-size:0.9rem; color:var(--u-ink); line-height:1.6; margin-top:0.45rem;">
            ${sitio.porqueTop}
          </p>
        </div>

        <div class="glass-card mb-1">
          <span class="pill-tag">Barrios y Calles Clave</span>
          <h3 style="margin-top:0.45rem;">Zonas de fiesta en ${sitio.ciudad}</h3>
          <div class="grid-3 mt-1">
            ${sitio.zonasDetalle
              .map(
                (z, idx) => `
              <div class="glass-card spotlight-card" style="">
                <div>
                  <span class="pill-tag-muted">Zona ${idx + 1} · ${z.tipo}</span>
                  <h4 style="margin-top:0.5rem; color:var(--u-ink);">${z.nombre}</h4>
                  <p class="muted-text mt-05" style="font-size:0.82rem; line-height:1.48;">${z.desc}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="glass-card">
          <h4 style="color:var(--u-primary); margin-bottom:0.55rem;">Ubicación térmica de ${sitio.ciudad}</h4>
          <div id="mapa-detalle-fiesta-ciudad"></div>
        </div>
      </div>
    `;

    $("btn-volver-mapa-calor-fiesta").onclick = () => {
      state.sitioFiestaDetalleId = null;
      renderVistaMapaFiestaPaso5();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    requestAnimationFrame(() => {
      const boxCiudad = $("mapa-detalle-fiesta-ciudad");
      if (!boxCiudad) return;
      if (typeof L === "undefined") {
        boxCiudad.innerHTML = `<div style="padding:2rem;text-align:center;color:var(--u-primary);">Coordenadas de ${sitio.ciudad}: ${sitio.lat}, ${sitio.lon}</div>`;
        return;
      }
      if (state.mapaCiudadFiestaInstancia) {
        try { state.mapaCiudadFiestaInstancia.remove(); } catch {}
        state.mapaCiudadFiestaInstancia = null;
      }
      const mapaCiudad = L.map("mapa-detalle-fiesta-ciudad", {
        center: [sitio.lat, sitio.lon],
        zoom: 13
      });
      state.mapaCiudadFiestaInstancia = mapaCiudad;

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap · UNIPATH",
        maxZoom: 18,
        className: "osm-dark-tiles"
      }).addTo(mapaCiudad);

      L.circle([sitio.lat, sitio.lon], {
        radius: 1700,
        stroke: false,
        fillColor: "#f97316",
        fillOpacity: 0.26
      }).addTo(mapaCiudad);

      L.circle([sitio.lat, sitio.lon], {
        radius: 950,
        stroke: false,
        fillColor: "#ff0044",
        fillOpacity: 0.45
      }).addTo(mapaCiudad);

      const iconPin = L.divIcon({
        className: "unipath-div-icon",
        html: `<div class="pin-fiesta-rank">#${sitio.puesto}</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });
      L.marker([sitio.lat, sitio.lon], { icon: iconPin }).addTo(mapaCiudad);
      setTimeout(() => mapaCiudad.invalidateSize(true), 120);
      setTimeout(() => mapaCiudad.invalidateSize(true), 420);
    });
    return;
  }

  // VISTA PRINCIPAL: MAPA DE CALOR + RANKING DE SITIOS CON MÁS FIESTA
  if (state.mapaCiudadFiestaInstancia) {
    try { state.mapaCiudadFiestaInstancia.remove(); } catch {}
    state.mapaCiudadFiestaInstancia = null;
  }

  panelFiesta.innerHTML = `
    <div class="glass-card mb-1">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.8rem; flex-wrap:wrap;">
        <div>
          <span class="pill-tag">Mapa de Calor · Densidad de Fiesta Universitaria</span>
          <h3 style="margin-top:0.45rem;">Mapa de Calor y Ranking de Sitios con Más Fiesta</h3>
          <p class="muted-text mt-05" style="font-size:0.84rem;">
            Pulsa en cualquier foco térmico del mapa o en cualquier ciudad del ranking para abrir su pantalla completa con sus zonas de fiesta y el motivo de su puesto en el Top.
          </p>
        </div>
        <div style="display:flex; gap:0.65rem; align-items:center; flex-wrap:wrap; font-size:0.75rem; color:var(--u-ink2);">
          <span style="display:inline-flex;align-items:center;gap:0.3rem;"><i style="width:11px;height:11px;border-radius:50%;background:#ff0044;display:inline-block;"></i> Calor máximo (95-100)</span>
          <span style="display:inline-flex;align-items:center;gap:0.3rem;"><i style="width:11px;height:11px;border-radius:50%;background:#f97316;display:inline-block;"></i> Muy alto (88-94)</span>
          <span style="display:inline-flex;align-items:center;gap:0.3rem;"><i style="width:11px;height:11px;border-radius:50%;background:#facc15;display:inline-block;"></i> Alto (80-87)</span>
        </div>
      </div>
      <div id="mapa-fiesta-leaflet" class="mt-1"></div>
    </div>

    <div class="glass-card mt-1">
      <span class="pill-tag">Top 12 Ciudades Universitarias</span>
      <h3 style="margin-top:0.45rem;">Ranking de sitios con más fiesta (clic para abrir ficha completa)</h3>
      <div class="grid-3 mt-1" id="grid-tarjetas-fiesta">
        ${rankingOrdenado
          .map(
            z => `
          <div class="glass-card spotlight-card" data-fiesta-id="${z.id}" style="cursor:pointer;">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
                <span class="fiesta-rank-badge ${z.puesto <= 3 ? "fiesta-rank-top1" : ""}">#${z.puesto} · ${z.indiceFiesta}/100</span>
                <span style="font-size:0.72rem; color:var(--u-primary); font-weight:700;">${z.provincia}</span>
              </div>
              <h4 style="margin-top:0.55rem;">${z.ciudad}</h4>
              <p style="font-size:0.77rem; color:var(--u-ink2); font-weight:600; margin-top:0.2rem;">${z.zona}</p>
              <p class="muted-text mt-05" style="font-size:0.8rem;">${z.ambiente}</p>
            </div>
            <button type="button" class="btn ${z.puesto <= 3 ? "btn-primary" : "btn-glass"} btn-full mt-05" data-fiesta-id="${z.id}">
              Ver zonas y por qué es #${z.puesto} →
            </button>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  panelFiesta.querySelectorAll("[data-fiesta-id]").forEach(el => {
    el.onclick = e => {
      e.stopPropagation();
      abrirDetalleSitioFiesta(el.dataset.fiestaId);
    };
  });

  requestAnimationFrame(() => {
    const mapaEl = $("mapa-fiesta-leaflet");
    if (!mapaEl) return;

    if (typeof L === "undefined") {
      mapaEl.innerHTML = `<div style="padding:2rem;text-align:center;color:var(--u-primary);">Leaflet no cargado en index.html. Usa las tarjetas del Top 12 debajo para abrir cada ciudad.</div>`;
      return;
    }

    if (state.mapaFiestaLeaflet) {
      try { state.mapaFiestaLeaflet.remove(); } catch {}
      state.mapaFiestaLeaflet = null;
    }

    const mapaFiesta = L.map("mapa-fiesta-leaflet", {
      center: [40.2, -3.7],
      zoom: 6,
      zoomControl: true
    });
    state.mapaFiestaLeaflet = mapaFiesta;

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap · UNIPATH",
      maxZoom: 18,
      className: "osm-dark-tiles"
    }).addTo(mapaFiesta);

    pintarCapasCalorTermico(mapaFiesta, rankingOrdenado);

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        if (state.mapaFiestaLeaflet && mapaEl.offsetWidth > 0) {
          state.mapaFiestaLeaflet.invalidateSize(true);
        }
      });
      ro.observe(mapaEl);
    }

    setTimeout(() => mapaFiesta.invalidateSize(true), 120);
    setTimeout(() => mapaFiesta.invalidateSize(true), 400);
    setTimeout(() => mapaFiesta.invalidateSize(true), 850);
  });
}

function renderPaso5() {
  const paso5El = $("paso-5");
  if (!paso5El) return;

  paso5El.classList.remove("hidden");
  paso5El.style.setProperty("display", "block", "important");
  paso5El.style.setProperty("opacity", "1", "important");
  paso5El.style.setProperty("visibility", "visible", "important");

  let switcher = $("bar-switcher-mapas-paso5");
  if (!switcher) {
    switcher = document.createElement("div");
    switcher.id = "bar-switcher-mapas-paso5";
    switcher.className = "map-switcher-bar";
    paso5El.insertBefore(switcher, paso5El.firstChild);
  }
  switcher.innerHTML = `
    <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
      <button type="button" id="btn-back-hub-paso5" class="btn btn-glass" style="padding:0.4rem 0.85rem; font-size:0.8rem;">← Inicio</button>
      <strong style="color:var(--u-ink); font-size:0.88rem;">Mapas de Universidad y Fiesta</strong>
    </div>
    <div class="asesoria-pills">
      <button type="button" class="asesoria-pill-btn ${state.modoMapaPaso5 === "fiesta" ? "active" : ""}" id="tab-mapa-fiesta">
        Mapa de Calor y Ranking de Fiesta
      </button>
      <button type="button" class="asesoria-pill-btn ${state.modoMapaPaso5 === "universidades" ? "active" : ""}" id="tab-mapa-unis">
        Mapa de Universidades
      </button>
    </div>
  `;
  $("btn-back-hub-paso5").onclick = () => abrirHubInicio();
  $("tab-mapa-fiesta").onclick = () => {
    state.modoMapaPaso5 = "fiesta";
    state.sitioFiestaDetalleId = null;
    renderPaso5();
  };
  $("tab-mapa-unis").onclick = () => {
    state.modoMapaPaso5 = "universidades";
    state.sitioFiestaDetalleId = null;
    renderPaso5();
  };

  const vistaMapa = $("vista-solo-mapa");
  const vistaFicha = $("vista-ficha-fullscreen");
  const panelFiesta = $("panel-mapa-fiesta-unipath");

  if (state.modoMapaPaso5 === "fiesta") {
    if (vistaMapa) {
      vistaMapa.classList.add("hidden");
      vistaMapa.style.setProperty("display", "none", "important");
    }
    if (vistaFicha) {
      vistaFicha.classList.add("hidden");
      vistaFicha.style.setProperty("display", "none", "important");
    }
    renderVistaMapaFiestaPaso5();
    return;
  }

  if (panelFiesta) {
    panelFiesta.classList.add("hidden");
    panelFiesta.style.setProperty("display", "none", "important");
  }
  if (vistaMapa) {
    vistaMapa.classList.remove("hidden");
    vistaMapa.style.setProperty("display", "block", "important");
  }
  if (vistaFicha) {
    vistaFicha.classList.add("hidden");
    vistaFicha.style.setProperty("display", "none", "important");
  }
  if ($("btn-volver-mapa")) $("btn-volver-mapa").onclick = volverAVistaMapa;
  renderComparadorFavoritos();

  const datos = window.DATOS_CORTES || [];
  if (!Array.isArray(datos) || !datos.length) return;

  const selectGrado = $("filtro-grado-mapa");
  const contenedorMapa = $("mapa-leaflet");
  if (!selectGrado || !contenedorMapa) return;

  const gradosUnicos = ["Todos los grados", ...new Set(datos.map(d => d.grado))].sort((a, b) => {
    if (a === "Todos los grados") return -1;
    if (b === "Todos los grados") return 1;
    return a.localeCompare(b, "es");
  });

  let inputBusqMapa = $("buscador-grado-mapa");
  if (!inputBusqMapa) {
    inputBusqMapa = document.createElement("input");
    inputBusqMapa.id = "buscador-grado-mapa";
    inputBusqMapa.type = "search";
    inputBusqMapa.autocomplete = "off";
    inputBusqMapa.placeholder = "Escribe para elegir grado en el mapa...";
    inputBusqMapa.style.marginBottom = "0.45rem";
    selectGrado.parentNode.insertBefore(inputBusqMapa, selectGrado);

    conectarAutocompletadoGrados(inputBusqMapa, gradoSeleccionado => {
      selectGrado.value = gradoSeleccionado;
      pintarMarcadores();
    });
  }

  const rellenarSelectMapa = (filtroTxt = "") => {
    const q = normalizarTexto(filtroTxt);
    const lista = q
      ? gradosUnicos.filter(g => g === "Todos los grados" || normalizarTexto(g).includes(q))
      : gradosUnicos;
    const prev = selectGrado.value || state.gradoElegido;
    selectGrado.innerHTML = "";
    lista.forEach(g => {
      const opt = document.createElement("option");
      opt.value = g;
      opt.textContent = g;
      if (g === prev) opt.selected = true;
      selectGrado.appendChild(opt);
    });
    if (q && lista.length === 2) selectGrado.value = lista[1];
  };

  rellenarSelectMapa(inputBusqMapa.value);

  const selectTipo = $("filtro-tipo-mapa");
  const sliderPrecio = $("filtro-precio-mapa");
  const labelPrecio = $("label-precio-max");

  if (typeof L === "undefined") {
    contenedorMapa.innerHTML =
      '<div style="padding:2rem;text-align:center;color:var(--u-danger);">No se ha podido cargar Leaflet. Revisa el script en index.html.</div>';
    return;
  }

  if (!state.mapaLeaflet) {
    contenedorMapa.innerHTML = "";
    state.mapaLeaflet = L.map("mapa-leaflet", {
      center: [40.45, -3.7],
      zoom: 6,
      zoomControl: true
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap · UNIPATH",
      maxZoom: 19,
      className: "osm-dark-tiles"
    }).addTo(state.mapaLeaflet);

    state.marcadoresLayer = L.layerGroup().addTo(state.mapaLeaflet);

    const leyenda = L.control({ position: "bottomleft" });
    leyenda.onAdd = () => {
      const div = L.DomUtil.create("div");
      div.style.cssText =
        "background:rgba(12,20,36,0.9); border: 1px solid rgba(120,160,255,0.2); border-radius: 14px; padding:0.65rem 0.9rem; color:#eef3ff; font-size:0.78rem; display:flex; flex-wrap:wrap; gap:1rem; align-items:center; -webkit-backdrop-filter:saturate(180%) blur(20px); backdrop-filter:saturate(180%) blur(20px);";
      div.innerHTML = `
        <span style="display:inline-flex; align-items:center; gap:0.45rem; font-weight:700;">
          <i style="width:20px; height:20px; border-radius:50%; background:#0a6fd8; color:#fff; border:1.5px solid #e8f0ff; display:inline-flex; align-items:center; justify-content:center; font-style:normal; font-size:9px; font-weight:600;">P</i>
          Universidad Pública
        </span>
        <span style="display:inline-flex; align-items:center; gap:0.45rem; font-weight:700;">
          <i style="width:20px; height:20px; border-radius:5px; background:#e8f0ff; color:#060b16; border:1.5px solid #060b16; display:inline-flex; align-items:center; justify-content:center; font-style:normal; font-size:8px; font-weight:600;">PR</i>
          Universidad Privada
        </span>
        <span id="contador-pines-mapa" style="color:var(--u-ink2); font-size:0.74rem;"></span>
      `;
      return div;
    };
    leyenda.addTo(state.mapaLeaflet);

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        if (state.mapaLeaflet && contenedorMapa.offsetWidth > 0) {
          state.mapaLeaflet.invalidateSize(true);
        }
      });
      ro.observe(contenedorMapa);
    }
  }

  const pintarMarcadores = () => {
    state.marcadoresLayer.clearLayers();
    const gFiltro = selectGrado.value;
    const tFiltro = selectTipo ? selectTipo.value : "Todas";
    const pMax = sliderPrecio ? parseInt(sliderPrecio.value, 10) : 22000;

    if (labelPrecio) {
      labelPrecio.textContent =
        pMax >= 22000 ? "Sin límite" : `Hasta ${pMax.toLocaleString("es-ES")} €`;
    }

    let filtrados = datos.filter(d => {
      const okG = gFiltro === "Todos los grados" || d.grado === gFiltro;
      const esPub = esUniversidadPublica(d.tipo_universidad);
      const okT = tFiltro === "Todas" || (tFiltro === "Pública" ? esPub : !esPub);
      const okP = (Number(d.precio_anual_eur) || 0) <= pMax;
      const lat = parseFloat(String(d.lat).replace(",", "."));
      const lon = parseFloat(String(d.lon).replace(",", "."));
      return okG && okT && okP && !isNaN(lat) && !isNaN(lon);
    });

    if (gFiltro === "Todos los grados") {
      const centrosVistos = new Set();
      filtrados = filtrados.filter(d => {
        const claveCentro = `${d.universidad}_${esUniversidadPublica(d.tipo_universidad) ? "PUB" : "PRIV"}`;
        if (centrosVistos.has(claveCentro)) return false;
        centrosVistos.add(claveCentro);
        return true;
      });
    }

    const totalPub = filtrados.filter(d => esUniversidadPublica(d.tipo_universidad)).length;
    const totalPriv = filtrados.length - totalPub;
    const contPines = $("contador-pines-mapa");
    if (contPines) {
      contPines.textContent = `(${totalPub} públicas · ${totalPriv} privadas)`;
    }

    const coordsOcupadas = new Map();
    filtrados.forEach(fila => {
      let lat = parseFloat(String(fila.lat).replace(",", "."));
      let lon = parseFloat(String(fila.lon).replace(",", "."));
      const claveGeo = `${lat.toFixed(2)}_${lon.toFixed(2)}`;
      const idxSolape = coordsOcupadas.get(claveGeo) || 0;
      coordsOcupadas.set(claveGeo, idxSolape + 1);

      if (idxSolape > 0) {
        const angulo = idxSolape * 1.15;
        const radio = 0.018 * Math.ceil(idxSolape / 4);
        lat += Math.cos(angulo) * radio;
        lon += Math.sin(angulo) * radio;
      }

      const esPub = esUniversidadPublica(fila.tipo_universidad);
      const iconoCustom = L.divIcon({
        className: "unipath-div-icon",
        html: `<div class="pin-uni-badge ${esPub ? "pin-publica" : "pin-privada"}" title="${esPub ? "Universidad Pública" : "Universidad Privada"}">${esPub ? "P" : "PR"}</div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
      });

      const tooltipHtml = `
        <div style="line-height:1.4; min-width:195px;">
          <span class="map-type-pill ${esPub ? "map-type-pub" : "map-type-priv"}">
            ${esPub ? "Universidad Pública" : "Universidad Privada"}
          </span><br>
          <strong style="color:${esPub ? "var(--u-primary)" : "var(--u-ink)"};">${fila.universidad.split("(")[0].trim()}</strong><br>
          <span style="font-size:0.75rem; opacity:0.9;">${fila.grado}</span><br>
          <span style="font-size:0.74rem; opacity:0.82;">Corte: <strong>${Number(fila.nota_corte).toFixed(2)}</strong> · ${fila.precio_anual_eur} €/año</span>
        </div>
      `;

      const marker = L.marker([lat, lon], {
        icon: iconoCustom,
        zIndexOffset: esPub ? 100 : 200
      }).bindTooltip(tooltipHtml, {
        className: "unipath-map-tooltip",
        direction: "top",
        offset: [0, -12]
      });

      marker.on("click", () => {
        state.mapaLeaflet.flyTo([lat, lon], 14, { duration: 0.65 });
        setTimeout(() => {
          abrirFichaPantallaCompleta(fila);
        }, 480);
      });

      state.marcadoresLayer.addLayer(marker);
    });
  };

  inputBusqMapa.oninput = () => {
    rellenarSelectMapa(inputBusqMapa.value);
    pintarMarcadores();
  };

  selectGrado.onchange = pintarMarcadores;
  if (selectTipo) selectTipo.onchange = pintarMarcadores;
  if (sliderPrecio) sliderPrecio.oninput = pintarMarcadores;

  if ($("btn-reset-mapa")) {
    $("btn-reset-mapa").onclick = () => {
      state.mapaLeaflet.flyTo([40.45, -3.7], 6, { duration: 0.8 });
    };
  }

  pintarMarcadores();
  setTimeout(() => state.mapaLeaflet.invalidateSize(true), 150);
  setTimeout(() => state.mapaLeaflet.invalidateSize(true), 500);
}

// ==========================================================================
// PASO 6: BUZÓN DE SUGERENCIAS
// ==========================================================================
function initSugerencias() {
  const form = $("form-sugerencias");
  const feedback = $("sug-feedback");
  const lista = $("lista-sugerencias-locales");
  if (!form) return;

  const paso6El = $("paso-6");
  if (paso6El && !$("btn-volver-inicio-paso6")) {
    const topBar = document.createElement("div");
    topBar.style.cssText = "display:flex; justify-content:flex-start; margin-bottom:0.85rem;";
    topBar.innerHTML = `<button type="button" id="btn-volver-inicio-paso6" class="btn btn-glass" style="padding:0.42rem 0.9rem; font-size:0.82rem;">← Volver al inicio</button>`;
    paso6El.insertBefore(topBar, paso6El.firstChild);
    $("btn-volver-inicio-paso6").onclick = () => abrirHubInicio();
  }

  const CLAVE_LS = "unipath-sugerencias-v1";
  const leerGuardadas = () => {
    try {
      return JSON.parse(localStorage.getItem(CLAVE_LS)) || [];
    } catch {
      return [];
    }
  };

  const pintarHistorial = () => {
    if (!lista) return;
    const items = leerGuardadas();
    if (!items.length) {
      lista.innerHTML =
        '<p class="muted-text">Aún no has enviado ninguna sugerencia desde este navegador.</p>';
      return;
    }
    lista.innerHTML = items
      .slice(0, 4)
      .map(
        it => `
      <div class="input-row" style="flex-direction:column !important; align-items:flex-start !important; gap:0.2rem !important;">
        <strong>${it.tipo} · <span style="color:var(--cyan-accent)">${it.nombre}</span></strong>
        <span class="muted-text">${it.mensaje}</span>
      </div>
    `
      )
      .join("");
  };

  form.onsubmit = e => {
    e.preventDefault();
    const nombre = $("sug-nombre")?.value.trim() || "";
    const tipo = $("sug-tipo")?.value || "Sugerencia";
    const mensaje = $("sug-mensaje")?.value.trim() || "";
    if (!nombre || !mensaje) return;

    const actuales = leerGuardadas();
    actuales.unshift({
      nombre,
      tipo,
      mensaje,
      fecha: new Date().toLocaleDateString("es-ES")
    });
    try {
      localStorage.setItem(CLAVE_LS, JSON.stringify(actuales));
    } catch {}
    pintarHistorial();

    const destinatario = "enautproyectos@gmail.com";
    const asunto = encodeURIComponent(`[UNIPATH ${tipo}] Sugerencia de ${nombre}`);
    const cuerpo = encodeURIComponent(
      `Nombre/Centro: ${nombre}\nCategoría: ${tipo}\n\nSugerencia:\n${mensaje}`
    );
    window.location.href = `mailto:${destinatario}?subject=${asunto}&body=${cuerpo}`;

    if (feedback) {
      feedback.textContent = "Sugerencia registrada y preparada en tu aplicación de correo.";
      feedback.classList.remove("hidden");
    }
    form.reset();
  };

  pintarHistorial();
}

// ARRANCAR APLICACIÓN ESPERANDO A QUE CARGUE EL CSV OFICIAL
(window.CARGAR_DATOS_UNIPATH || Promise.resolve()).then(() => {
  renderPaso1();
  initSugerencias();
  cargarProgresoInicial();
});

// ==========================================================================
// 07 PERFILADO COGNITIVO DE MÉTODO DE ESTUDIO (FLUJO: TEST -> TOP 3 -> DETALLE) + 08 TOP 10 MUSICAL
// ==========================================================================
(function initUnipath07EstudioY08Musica() {
  const STORAGE_KEY_08 = "unipath_top10_votos_mapa_v4";
  const TOP_LIMITE = 10;

  const CATEGORIAS_METODOS = [
    {
      id: "entender",
      titulo: "Para entender a fondo",
      subtitulo: "Asimilar conceptos complejos, lógica y conexiones sin memorizar a ciegas"
    },
    {
      id: "memorizar",
      titulo: "Para memorizar a largo plazo",
      subtitulo: "Fijar datos, temarios densos, reglas y definiciones sin olvidarlas el día clave"
    },
    {
      id: "practica",
      titulo: "Para resolver problemas y práctica",
      subtitulo: "Dominar ejercicios, casos prácticos, razonamiento lógico y situaciones nuevas"
    },
    {
      id: "tiempo",
      titulo: "Para concentración y organizar el tiempo",
      subtitulo: "Vencer la procrastinación, mantener el foco y distribuir repasos sin quemarte"
    }
  ];

  const METODOS_ESTUDIO = {
    active_recall: {
      id: "active_recall",
      nombre: "Active Recall (Recuperación Activa)",
      categoria: "memorizar",
      etiqueta: "Máxima evidencia científica (Dunlosky et al.)",
      rasgoMental: "Memoria por evocación activa y auto-testeo",
      resumenCorto: "Sustituye releer y subrayar por forzar a tu cerebro a extraer la información de memoria sin mirar los apuntes.",
      porQueParaTi: "Tus respuestas muestran que retienes mucho mejor cuando te pones a prueba activamente que cuando lees o subrayas de forma pasiva, evitando la falsa sensación de familiaridad.",
      queEs: "La recuperación activa consiste en cerrar el material tras estudiar un bloque y obligar a tu memoria a reconstruir la información mediante preguntas propias, flashcards o autoexámenes. Según la psicología cognitiva (Roediger & Karpicke), el esfuerzo mental de recuperar un dato fortalece las rutas neuronales mucho más que releerlo diez veces.",
      idealPara: "Mentes que sienten familiaridad al leer ('esto me suena') pero sufren bloqueos cuando tienen que recuperar la información sin pistas delante.",
      pasos: [
        "Divide el contenido en bloques de 15-20 minutos de lectura comprensiva sin subrayar en exceso.",
        "Cierra el cuaderno y escribe o di en voz alta todo lo que recuerdes sobre ese bloque.",
        "Convierte los títulos y conceptos clave en preguntas directas que exijan una respuesta concreta.",
        "Corrige con el material abierto marcando en rojo solo lo que olvidaste y vuelve a preguntártelo al día siguiente."
      ],
      evitar: "No mires la respuesta antes de intentar recordarla durante al menos 15 segundos; mirar rápido crea falsa sensación de dominio."
    },
    spaced_repetition: {
      id: "spaced_repetition",
      nombre: "Repetición Espaciada (Curva del Olvido)",
      categoria: "memorizar",
      etiqueta: "Retención a largo plazo · Ebbinghaus",
      rasgoMental: "Consolidación progresiva frente a decaimiento rápido",
      resumenCorto: "Repasa cada bloque justo antes de que tu cerebro lo olvide siguiendo intervalos crecientes (1, 3, 7, 15 y 30 días).",
      porQueParaTi: "Tu perfil indica que necesitas espaciar los repasos en dosis cortas para frenar la curva del olvido y llegar a las fechas clave sin depender de atracones finales.",
      queEs: "Basada en la curva del olvido de Hermann Ebbinghaus, esta metodología programa repasos breves en momentos estratégicos en lugar de darse atracones la noche anterior. Cada vez que rescatas un concepto cuando está a punto de borrarse, el tiempo que permanece en tu memoria se multiplica exponencialmente.",
      idealPara: "Mentes con buena comprensión inicial pero olvido rápido con el paso de los días, o que acumulan mucho volumen de materia.",
      pasos: [
        "Estudia el contenido nuevo el Día 0 aplicando preguntas cortas o tarjetas (Anki / papel).",
        "Haz un repaso rápido de 10 minutos al Día 1 (24 horas después).",
        "Repite el testeo el Día 3, el Día 7 y el Día 21 dedicando tiempo solo a las tarjetas que fallaste.",
        "Mantén un bloque diario fijo de 20-25 minutos exclusivo para repasos acumulados."
      ],
      evitar: "No repases todo el temario por igual; dedica el 80% del tiempo únicamente a lo que fallas."
    },
    feynman: {
      id: "feynman",
      nombre: "Técnica Feynman (Explicación Simple)",
      categoria: "entender",
      etiqueta: "Comprensión profunda · Richard Feynman",
      rasgoMental: "Pensamiento deductivo y necesidad de comprender el 'por qué'",
      resumenCorto: "Domina cualquier idea compleja explicándola en un papel en blanco con lenguaje sencillo, como si se lo enseñaras a alguien de 12 años.",
      porQueParaTi: "Tu mente necesita entender el porqué lógico de cada concepto antes de fijarlo; traducirlo a tus propias palabras elimina al instante las lagunas ocultas.",
      queEs: "Diseñada por el premio Nobel de Física Richard Feynman, esta técnica detecta al instante las lagunas de comprensión. Cuando intentas explicar un mecanismo, una regla o un concepto abstracto sin tecnicismos vacíos, descubres exactamente qué parte no entiendes de verdad.",
      idealPara: "Mentes analíticas que se bloquean si intentan memorizar algo que no terminan de comprender desde la raíz.",
      pasos: [
        "Escribe el nombre del concepto en lo alto de una hoja en blanco.",
        "Explícalo por escrito o en voz alta con palabras cotidianas y ejemplos propios, sin copiar frases literales.",
        "Identifica los puntos donde te trabas o recurres a definiciones memorizadas: ahí está tu laguna.",
        "Vuelve a la fuente original solo para aclarar ese punto y reescribe la explicación hasta que fluya con total claridad."
      ],
      evitar: "No te engañes usando palabras técnicas del texto para tapar una parte que no sabes explicar con ejemplos."
    },
    dual_coding: {
      id: "dual_coding",
      nombre: "Dual Coding y Mapas Conceptuales",
      categoria: "entender",
      etiqueta: "Codificación Dual · Allan Paivio",
      rasgoMental: "Procesamiento visual-espacial y pensamiento relacional",
      resumenCorto: "Combina explicación verbal con esquemas visuales propios, diagramas de flujo y tablas comparativas para activar dos canales de memoria.",
      porQueParaTi: "Procesas y ordenas mucho mejor la información cuando ves la estructura completa en mapas, flechas y bloques visuales que en texto lineal.",
      queEs: "La teoría de la codificación dual demuestra que el cerebro procesa la información verbal y la visual por canales separados. Cuando transformas un texto lineal en un diagrama causal, tabla comparativa o esquema con flechas construido por ti mismo, creas dos vías de acceso distintas para recuperar la información.",
      idealPara: "Mentes visuales y estructurales que necesitan ver el 'mapa completo' y cómo encajan las piezas entre sí antes de bajar al detalle.",
      pasos: [
        "Lee el apartado completo buscando relaciones de causa-efecto, jerarquías o comparaciones.",
        "Dibuja a mano un esquema limpio con flechas, bloques y palabras clave (nunca párrafos largos).",
        "Explica en voz alta el esquema siguiendo las flechas sin leer texto adicional.",
        "Intenta redibujar el mapa desde cero en una hoja sucia para comprobar si has interiorizado la estructura."
      ],
      evitar: "No pierdas horas decorando apuntes bonitos; el valor está en sintetizar la estructura, no en la caligrafía."
    },
    interleaving: {
      id: "interleaving",
      nombre: "Interleaving (Práctica Intercalada)",
      categoria: "practica",
      etiqueta: "Alto rendimiento en transferencia · Rohrer & Taylor",
      rasgoMental: "Discriminación de patrones y flexibilidad cognitiva",
      resumenCorto: "Mezcla retos o problemas de distintos tipos en la misma sesión en lugar de repetir 20 seguidos del mismo molde.",
      porQueParaTi: "Aprendes enfrentándote a casos reales y necesitas entrenar la agilidad de elegir qué estrategia aplicar cuando se mezclan varios bloques distintos.",
      queEs: "Cuando haces diez ejercicios seguidos del mismo tipo, tu cerebro entra en piloto automático y aplica el procedimiento por inercia. El interleaving mezcla problemas o casos de distintos bloques para obligarte a identificar primero qué herramienta requiere cada situación, exactamente como ocurre en una prueba real.",
      idealPara: "Mentes prácticas que aprenden haciendo pero fallan cuando les cambian el enunciado o mezclan conceptos de varios bloques.",
      pasos: [
        "Aprende primero la base de 2 o 3 tipos de retos distintos por separado.",
        "Mezcla ejercicios o casos aleatorios de esos bloques en una misma tanda.",
        "Antes de empezar a resolver, escribe en una línea qué tipo de caso es y qué estrategia vas a usar.",
        "Analiza cada error distinguiendo si fallaste al elegir la estrategia o al ejecutarla."
      ],
      evitar: "No mires la solución resuelta al primer bloqueo; intenta plantear al menos el primer paso durante 3 minutos."
    },
    blurting: {
      id: "blurting",
      nombre: "Blurting (Vaciado Rápido de Memoria)",
      categoria: "practica",
      etiqueta: "Auditoría cognitiva exprés",
      rasgoMental: "Activación bajo ritmo rápido y aprendizaje por contraste de error",
      resumenCorto: "Revisa un bloque 10 minutos, escóndelo, escribe a toda velocidad todo lo que recuerdes y rellena los huecos en otro color.",
      porQueParaTi: "Tu cerebro se activa con retos cronometrados y contraste inmediato: volcar todo a contrarreloj y corregir en rojo te da foco y feedback instantáneo.",
      queEs: "El blurting es una variante intensiva de recuperación rápida que te permite auditar en 20 minutos cuánto dominas realmente un tema completo. Al contrastar tu volcado espontáneo con el material original en dos colores distintos, obtienes un mapa visual exacto de tus puntos ciegos.",
      idealPara: "Mentes inquietas o rápidas que se aburren leyendo despacio y rinden mejor con retos cronometrados y feedback visual inmediato.",
      pasos: [
        "Repasa un bloque durante 10-15 minutos fijándote en la estructura general.",
        "Guarda todo el material y pon un temporizador de 10 minutos.",
        "Escribe sin parar ni preocuparte por el orden todo lo que recuerdes en bolígrafo azul/negro.",
        "Abre los apuntes y añade en rojo todo lo que te faltó o pusiste mal; ese bloque rojo es tu prioridad del día siguiente."
      ],
      evitar: "No te detengas a redactar bonito durante los 10 minutos de vaciado; prioriza sacar toda la información."
    },
    pomodoro_adaptativo: {
      id: "pomodoro_adaptativo",
      nombre: "Pomodoro Adaptativo (Bloques 45/10 o 25/5)",
      categoria: "tiempo",
      etiqueta: "Regulación ejecutiva y foco sostenido",
      rasgoMental: "Gestión de impulsos, arranque de tarea y control de fatiga",
      resumenCorto: "Estructura el estudio en sprints de concentración total sin estímulos externos seguidos de descansos reales cronometrados.",
      porQueParaTi: "Acotar el esfuerzo en sprints cortos con descansos definidos elimina la fricción al empezar y protege tu atención frente a distracciones.",
      queEs: "Desarrollada por Francesco Cirillo y adaptada en neurociencia de la atención, esta técnica elimina la fricción de empezar tareas grandes dividiéndolas en intervalos acotados. Saber que el descanso está garantizado reduce la resistencia mental inicial y evita las sesiones largas poco productivas.",
      idealPara: "Mentes creativas o dispersas con alta fricción para arrancar, tendencia a posponer o fatiga atencional ante sesiones sin límite.",
      pasos: [
        "Define una micro-meta concreta antes de iniciar el reloj (ej. 'Completar 1 bloque de ejercicios' o 'Dominar 2 páginas').",
        "Deja el móvil fuera de la habitación y trabaja 25 minutos (si te cuesta arrancar) o 45 minutos (si ya tienes ritmo).",
        "Al sonar la alarma, descansa 5-10 minutos levantándote de la silla (sin entrar en redes sociales).",
        "Tras 3 o 4 bloques, haz una pausa larga de 25-30 minutos."
      ],
      evitar: "No uses el descanso de 5 minutos para mirar el móvil; sobreestimula la dopamina y destroza el siguiente bloque."
    }
  };

  const PREGUNTAS_METODO_ESTUDIO = [
    {
      id: "q01_canal_entrada",
      dimension: "Canal de procesamiento",
      pregunta: "Cuando alguien te explica una idea nueva y compleja, ¿qué necesita tu cabeza para captarla a la primera?",
      opciones: [
        { texto: "Ver un dibujo, diagrama, esquema con flechas o cómo se conecta cada parte", scores: { dual_coding: 5, feynman: 2 } },
        { texto: "Que me lo cuenten con palabras sencillas y un ejemplo de la vida real", scores: { feynman: 5, active_recall: 1 } },
        { texto: "Probar yo mismo a hacerlo o resolver un caso práctico desde el minuto uno", scores: { interleaving: 5, blurting: 2 } },
        { texto: "Leerlo con calma y repetir los puntos clave para fijarlos paso a paso", scores: { active_recall: 4, spaced_repetition: 3 } }
      ]
    },
    {
      id: "q02_friccion_inicio",
      dimension: "Función ejecutiva y arranque",
      pregunta: "En el momento exacto de sentarte a estudiar, ¿qué ocurre en tu mente durante los primeros 10 minutos?",
      opciones: [
        { texto: "Me cuesta muchísimo arrancar; busco excusas, ordeno cosas o miro el móvil", scores: { pomodoro_adaptativo: 5, blurting: 2 } },
        { texto: "Empiezo rápido si tengo un reto corto o un tiempo límite que me active", scores: { blurting: 4, pomodoro_adaptativo: 4 } },
        { texto: "Me pongo a leer o subrayar en automático, pero tardo en concentrarme de verdad", scores: { active_recall: 4, dual_coding: 2 } },
        { texto: "Entro bien en foco si antes me hago un esquema mental de qué voy a hacer", scores: { dual_coding: 3, spaced_repetition: 3, interleaving: 2 } }
      ]
    },
    {
      id: "q03_retencion_temporal",
      dimension: "Curva de olvido",
      pregunta: "Si hoy estudias algo y lo dejas sin mirar, ¿qué pasa en tu memoria 5 días después?",
      opciones: [
        { texto: "Se me ha borrado casi todo; siento que parto prácticamente de cero", scores: { spaced_repetition: 5, active_recall: 3 } },
        { texto: "Recuerdo la idea general, pero pierdo los detalles exactos, nombres o reglas", scores: { active_recall: 4, spaced_repetition: 4 } },
        { texto: "Si lo entendí bien por dentro, soy capaz de deducirlo aunque no me acuerde literal", scores: { feynman: 5, dual_coding: 2 } },
        { texto: "Me acuerdo de cómo se resolvía si lo practiqué varias veces", scores: { interleaving: 4, spaced_repetition: 2 } }
      ]
    },
    {
      id: "q04_ilusion_competencia",
      dimension: "Metacognición",
      pregunta: "¿Te ha pasado alguna vez sentir que dominabas un tema en casa y luego bloquearte al enfrentarte a una prueba sin apuntes?",
      opciones: [
        { texto: "Sí, muy a menudo: al leerlo me sonaba todo, pero sin el papel delante me quedé en blanco", scores: { active_recall: 5, blurting: 4 } },
        { texto: "Me pasa cuando me cambian la forma de preguntar o mezclan cosas de distintos temas", scores: { interleaving: 5, feynman: 3 } },
        { texto: "Me pasa cuando me piden redactar o estructurar algo largo desde cero", scores: { dual_coding: 4, blurting: 3 } },
        { texto: "Rara vez; mi mayor problema es llegar sin haber visto todo el temario a tiempo", scores: { pomodoro_adaptativo: 4, spaced_repetition: 4 } }
      ]
    },
    {
      id: "q05_abstraccion",
      dimension: "Tolerancia a la abstracción",
      pregunta: "Cuando te encuentras con una definición muy abstracta o una regla que no tiene sentido aparente, ¿cómo reacciona tu cerebro?",
      opciones: [
        { texto: "Se bloquea: soy incapaz de memorizar algo si antes no entiendo por qué funciona así", scores: { feynman: 5, dual_coding: 2 } },
        { texto: "Necesito traducirlo a un cuadro, diagrama o ejemplo visual para poder tragarlo", scores: { dual_coding: 5, feynman: 2 } },
        { texto: "Lo memorizo tal cual a base de repetirlo aunque no lo entienda del todo", scores: { active_recall: 4, spaced_repetition: 3 } },
        { texto: "Busco ejercicios o casos aplicados para ver cómo se usa en la práctica", scores: { interleaving: 5 } }
      ]
    },
    {
      id: "q06_duracion_foco",
      dimension: "Fatiga atencional",
      pregunta: "¿Cuánto tiempo aguanta tu atención al 100% antes de empezar a leer líneas sin enterarte de nada?",
      opciones: [
        { texto: "Unos 15-25 minutos; después mi mente empieza a saltar de un pensamiento a otro", scores: { pomodoro_adaptativo: 5, blurting: 3 } },
        { texto: "Unos 40-50 minutos si estoy haciendo algo activo (escribir, esquemas, ejercicios)", scores: { pomodoro_adaptativo: 3, dual_coding: 2, interleaving: 2 } },
        { texto: "Aguanto bastante rato seguido, pero al día siguiente noto que retuve muy poco", scores: { active_recall: 4, spaced_repetition: 4 } },
        { texto: "Depende totalmente de si tengo presión o fecha límite cerca; sin presión me disperso", scores: { blurting: 4, pomodoro_adaptativo: 4 } }
      ]
    },
    {
      id: "q07_orden_vs_caos",
      dimension: "Estructura mental",
      pregunta: "Cuando tienes delante mucha información desordenada, ¿qué hace tu mente de forma natural?",
      opciones: [
        { texto: "Necesita clasificarla en bloques, jerarquías, columnas o mapas con flechas", scores: { dual_coding: 5, spaced_repetition: 1 } },
        { texto: "Prefiere convertir cada punto en preguntas concretas para ir tachando lo que ya sé", scores: { active_recall: 5, blurting: 2 } },
        { texto: "Intenta resumir la idea central en 3 frases simples como si se lo contara a un amigo", scores: { feynman: 5 } },
        { texto: "Se lanza directamente a practicar y va ordenando las ideas sobre la marcha", scores: { interleaving: 4, blurting: 3 } }
      ]
    },
    {
      id: "q08_respuesta_al_error",
      dimension: "Aprendizaje por contraste",
      pregunta: "¿De qué manera aprendes más rápido cuando cometes un fallo?",
      opciones: [
        { texto: "Viendo en rojo exactamente qué me faltó y volviendo a ponerme a prueba al día siguiente", scores: { blurting: 5, active_recall: 3, spaced_repetition: 2 } },
        { texto: "Entendiendo en qué paso de mi razonamiento me equivoqué y por qué", scores: { feynman: 4, interleaving: 4 } },
        { texto: "Haciendo varios casos parecidos mezclados con otros distintos hasta no confundirlos", scores: { interleaving: 5 } },
        { texto: "Anotando ese fallo en una tarjeta para repasarlo varias veces durante las siguientes semanas", scores: { spaced_repetition: 5, active_recall: 2 } }
      ]
    },
    {
      id: "q09_estudio_pasivo",
      dimension: "Detección de hábitos ineficaces",
      pregunta: "Sé sincero: ¿cuál de estas situaciones describe mejor tu forma habitual de estudiar hasta hoy?",
      opciones: [
        { texto: "Subrayar con colores, releer los apuntes varias veces y esperar que se me quede", scores: { active_recall: 5, blurting: 3 } },
        { texto: "Pasar apuntes a limpio o hacer resúmenes muy largos que luego casi no da tiempo a repasar", scores: { dual_coding: 4, feynman: 3, active_recall: 2 } },
        { texto: "Estudiar solo los días previos pegándome sesiones maratonianas", scores: { spaced_repetition: 4, pomodoro_adaptativo: 3, blurting: 3 } },
        { texto: "Repetir ejercicios mecánicamente mirando el modelo resuelto al lado", scores: { interleaving: 5, active_recall: 2 } }
      ]
    },
    {
      id: "q10_memoria_trabajo",
      dimension: "Memoria de trabajo",
      pregunta: "Si te dan 5 instrucciones o datos seguidos de palabra sin apuntarlos, ¿qué ocurre?",
      opciones: [
        { texto: "Se me olvidan los del medio si no los visualizo o los agrupo en una imagen mental", scores: { dual_coding: 5 } },
        { texto: "Los repito mentalmente o me los pregunto a mí mismo para que no se escapen", scores: { active_recall: 4, spaced_repetition: 2 } },
        { texto: "Busco la lógica que los une; si tienen sentido entre sí, los recuerdo todos", scores: { feynman: 5 } },
        { texto: "Necesito apuntarlos rápido y hacerlos de uno en uno para no saturarme", scores: { pomodoro_adaptativo: 4, blurting: 2 } }
      ]
    },
    {
      id: "q11_transferencia",
      dimension: "Flexibilidad cognitiva",
      pregunta: "Cuando un problema o pregunta mezcla tres conceptos distintos que estudiaste por separado, ¿cómo te sientes?",
      opciones: [
        { texto: "Me cuesta saber qué herramienta o enfoque toca usar primero", scores: { interleaving: 5, dual_coding: 2 } },
        { texto: "Me lío si los aprendí de memoria sin ver la conexión global entre ellos", scores: { dual_coding: 4, feynman: 4 } },
        { texto: "Me falta agilidad para recordar rápido las reglas de cada parte bajo presión", scores: { active_recall: 4, blurting: 3 } },
        { texto: "Lo saco bien si voy paso a paso sin agobiarme por el reloj", scores: { pomodoro_adaptativo: 3, feynman: 2 } }
      ]
    },
    {
      id: "q12_velocidad_mental",
      dimension: "Ritmo cognitivo",
      pregunta: "¿Con qué ritmo de trabajo rinde mejor tu cerebro?",
      opciones: [
        { texto: "Sprints cortos e intensos: darlo todo 20-30 minutos y parar a respirar", scores: { pomodoro_adaptativo: 5, blurting: 3 } },
        { texto: "Ritmo rápido y dinámico: ponerme a prueba a contrarreloj para no aburrirme", scores: { blurting: 5, active_recall: 2 } },
        { texto: "Ritmo pausado y profundo: prefiero avanzar menos páginas pero entenderlo al 100%", scores: { feynman: 5, dual_coding: 2 } },
        { texto: "Constancia diaria en dosis pequeñas repartidas durante muchas semanas", scores: { spaced_repetition: 5 } }
      ]
    },
    {
      id: "q13_verbalizacion",
      dimension: "Procesamiento verbal",
      pregunta: "¿Qué pasa cuando intentas explicar en voz alta lo que acabas de estudiar?",
      opciones: [
        { texto: "Me doy cuenta al instante de qué partes no entendía realmente aunque creía que sí", scores: { feynman: 5, active_recall: 2 } },
        { texto: "Me resulta mucho más fácil si tengo delante un esquema o dibujo hecho por mí", scores: { dual_coding: 5 } },
        { texto: "Me cuesta arrancar si no me hacen preguntas concretas sobre cada apartado", scores: { active_recall: 5 } },
        { texto: "Prefiero escribirlo rápido en un folio que hablar solo", scores: { blurting: 5 } }
      ]
    },
    {
      id: "q14_distracciones",
      dimension: "Control inhibitorio",
      pregunta: "Cuando estás estudiando y te llega una notificación o te acuerdas de mirar algo en internet, ¿qué ocurre?",
      opciones: [
        { texto: "Caigo casi siempre y luego me cuesta 15 minutos volver a meterme en el tema", scores: { pomodoro_adaptativo: 5 } },
        { texto: "Me distraigo sobre todo cuando estoy leyendo pasivamente sin hacer nada con las manos", scores: { blurting: 4, dual_coding: 3, active_recall: 2 } },
        { texto: "Me distraigo cuando me atasco en algo que no entiendo y me frustro", scores: { feynman: 4, pomodoro_adaptativo: 3 } },
        { texto: "Controlo bastante bien las distracciones si tengo un plan claro de qué toca hoy", scores: { spaced_repetition: 4, interleaving: 2 } }
      ]
    },
    {
      id: "q15_evaluacion_propia",
      dimension: "Autodiagnóstico",
      pregunta: "La noche antes de una prueba importante, ¿cómo sabes si de verdad estás preparado?",
      opciones: [
        { texto: "No lo sé con seguridad; cruzo los dedos esperando que caiga lo que más me suena", scores: { active_recall: 4, blurting: 4 } },
        { texto: "Lo sé si soy capaz de escribir o explicar todo el tema en un folio en blanco", scores: { blurting: 4, feynman: 4 } },
        { texto: "Lo sé si he resuelto ejercicios mezclados sin mirar las soluciones", scores: { interleaving: 5 } },
        { texto: "Lo sé si llevo días repasando mis tarjetas y ya casi no fallo ninguna", scores: { spaced_repetition: 5, active_recall: 2 } }
      ]
    },
    {
      id: "q16_sobrecarga",
      dimension: "Gestión de saturación",
      pregunta: "Cuando tienes muchísimo temario acumulado y sientes agobio mental, ¿qué te ayuda más a desbloquearte?",
      opciones: [
        { texto: "Dividirlo en bloques de 25 minutos y centrarme solo en el bloque actual", scores: { pomodoro_adaptativo: 5 } },
        { texto: "Hacer un mapa general de una sola página para ver todo el bosque desde arriba", scores: { dual_coding: 5 } },
        { texto: "Hacer un test rápido de 10 minutos para ver qué sé ya y qué me falta de verdad", scores: { blurting: 5, active_recall: 2 } },
        { texto: "Organizar un calendario de repasos cortos repartidos por días", scores: { spaced_repetition: 5 } }
      ]
    },
    {
      id: "q17_recuerdo_visual_vs_logico",
      dimension: "Anclaje de memoria",
      pregunta: "Cuando intentas recordar un dato durante un examen, ¿qué imagen o pista busca tu mente?",
      opciones: [
        { texto: "En qué parte de la página, cuadro o esquema estaba dibujado", scores: { dual_coding: 5 } },
        { texto: "La pregunta exacta que me hice al estudiarlo y su respuesta corta", scores: { active_recall: 5, spaced_repetition: 2 } },
        { texto: "La explicación lógica o el ejemplo con el que lo entendí", scores: { feynman: 5 } },
        { texto: "Un ejercicio o caso práctico similar que ya había resuelto antes", scores: { interleaving: 5 } }
      ]
    },
    {
      id: "q18_objetivo_cognitivo",
      dimension: "Meta principal",
      pregunta: "Si pudieras mejorar una sola capacidad de tu mente a partir de hoy, ¿cuál elegirías?",
      opciones: [
        { texto: "No olvidar lo que estudio a las pocas semanas y retenerlo a largo plazo", scores: { spaced_repetition: 5, active_recall: 3 } },
        { texto: "Entender a fondo los conceptos difíciles sin quedarme en la superficie", scores: { feynman: 5, dual_coding: 3 } },
        { texto: "Dejar de procrastinar y aprovechar cada hora sentado con concentración real", scores: { pomodoro_adaptativo: 5, blurting: 2 } },
        { texto: "Tener agilidad mental para resolver problemas variados y sacar máxima nota", scores: { interleaving: 4, active_recall: 4 } }
      ]
    }
  ];

  // ------------------------------------------------------------------------
  // DATOS DEL PUNTO 08 (TOP 10 MUSICAL + MAPA)
  // ------------------------------------------------------------------------
  const ZONAS_MUSICA_ES = [
    { ciudad: "Madrid", provincia: "Madrid", lat: 40.4168, lon: -3.7038, pesoBase: 0.2 },
    { ciudad: "Barcelona", provincia: "Barcelona", lat: 41.3874, lon: 2.1686, pesoBase: 0.18 },
    { ciudad: "Bilbao / Bizkaia", provincia: "Bizkaia", lat: 43.263, lon: -2.935, pesoBase: 0.1 },
    { ciudad: "Valencia", provincia: "Valencia", lat: 39.4699, lon: -0.3763, pesoBase: 0.11 },
    { ciudad: "Sevilla", provincia: "Sevilla", lat: 37.3891, lon: -5.9845, pesoBase: 0.09 },
    { ciudad: "Granada", provincia: "Granada", lat: 37.1773, lon: -3.5986, pesoBase: 0.08 },
    { ciudad: "Málaga", provincia: "Málaga", lat: 36.7213, lon: -4.4214, pesoBase: 0.07 },
    { ciudad: "Zaragoza", provincia: "Zaragoza", lat: 41.6488, lon: -0.8891, pesoBase: 0.05 },
    { ciudad: "A Coruña / Santiago", provincia: "A Coruña", lat: 42.8782, lon: -8.5448, pesoBase: 0.05 },
    { ciudad: "Salamanca", provincia: "Salamanca", lat: 40.9701, lon: -5.6635, pesoBase: 0.04 },
    { ciudad: "Las Palmas", provincia: "Las Palmas", lat: 28.1235, lon: -15.4363, pesoBase: 0.03 },
    { ciudad: "Tenerife", provincia: "Santa Cruz de Tenerife", lat: 28.4636, lon: -16.2518, pesoBase: 0.03 }
  ];

  const PROVINCIAS_ES = [
    "Álava / Araba", "Albacete", "Alicante", "Almería", "Asturias", "Ávila", "Badajoz",
    "Barcelona", "Bizkaia", "Burgos", "Cáceres", "Cádiz", "Cantabria", "Castellón",
    "Ceuta", "Ciudad Real", "Córdoba", "A Coruña", "Cuenca", "Gipuzkoa", "Girona",
    "Granada", "Guadalajara", "Huelva", "Huesca", "Illes Balears", "Jaén", "La Rioja",
    "Las Palmas", "León", "Lleida", "Lugo", "Madrid", "Málaga", "Melilla", "Murcia",
    "Navarra", "Ourense", "Palencia", "Pontevedra", "Salamanca", "Segovia", "Sevilla",
    "Soria", "Tarragona", "Santa Cruz de Tenerife", "Teruel", "Toledo", "Valencia",
    "Valladolid", "Zamora", "Zaragoza"
  ];

  const CANCIONES_BASE_TOP10 = [
    { id: "m1", titulo: "LA PERLA", artista: "ROSALÍA", provincia: "Barcelona", motivo: "las noches de verano y los cambios de etapa con ganas", votos: 14, previewUrl: "", portada: "", term: "ROSALIA LA PERLA" },
    { id: "m2", titulo: "DtMF", artista: "Bad Bunny", provincia: "Madrid", motivo: "los viajes en coche con amigos y las tardes de finde", votos: 13, previewUrl: "", portada: "", term: "Bad Bunny DtMF" },
    { id: "m3", titulo: "luther", artista: "Kendrick Lamar & SZA", provincia: "Bizkaia", motivo: "caminar solo por la ciudad con cascos pensando en el futuro", votos: 12, previewUrl: "", portada: "", term: "Kendrick Lamar SZA luther" },
    { id: "m4", titulo: "Espresso", artista: "Sabrina Carpenter", provincia: "Valencia", motivo: "arrancar las mañanas de clase con energía limpia", votos: 11, previewUrl: "", portada: "", term: "Sabrina Carpenter Espresso" },
    { id: "m5", titulo: "QLONA", artista: "KAROL G & Peso Pluma", provincia: "Granada", motivo: "las previas antes de salir y subir el ánimo rápido", votos: 10, previewUrl: "", portada: "", term: "KAROL G Peso Pluma QLONA" },
    { id: "m6", titulo: "Night Changes", artista: "One Direction", provincia: "Salamanca", motivo: "cerrar etapas y los primeros meses fuera de casa", votos: 9, previewUrl: "", portada: "", term: "One Direction Night Changes" },
    { id: "m7", titulo: "Starboy", artista: "The Weeknd & Daft Punk", provincia: "Sevilla", motivo: "ir a tope en trayectos largos de tren o carretera", votos: 8, previewUrl: "", portada: "", term: "The Weeknd Starboy" },
    { id: "m8", titulo: "APT.", artista: "ROSÉ & Bruno Mars", provincia: "Málaga", motivo: "los planes improvisados y el buen rollo en grupo", votos: 7, previewUrl: "", portada: "", term: "ROSE Bruno Mars APT" },
    { id: "m9", titulo: "Si Antes Te Hubiera Conocido", artista: "KAROL G", provincia: "Alicante", motivo: "los días de playa, calor y desconexión total", votos: 6, previewUrl: "", portada: "", term: "KAROL G Si Antes Te Hubiera Conocido" },
    { id: "m10", titulo: "Unholy", artista: "Sam Smith & Kim Petras", provincia: "Zaragoza", motivo: "cambiar de chip de golpe cuando toca despejarse", votos: 5, previewUrl: "", portada: "", term: "Sam Smith Kim Petras Unholy" },
    { id: "m11", titulo: "Cruel Summer", artista: "Taylor Swift", provincia: "Asturias", motivo: "esos veranos intensos que se quedan grabados", votos: 4, previewUrl: "", portada: "", term: "Taylor Swift Cruel Summer" },
    { id: "m12", titulo: "LALA", artista: "Myke Towers", provincia: "Murcia", motivo: "las tardes de previa y empezar el finde con ritmo", votos: 3, previewUrl: "", portada: "", term: "Myke Towers LALA" }
  ];

  function obtenerFechaHoyClave() {
    const hoy = new Date();
    return `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
  }

  function cargarEstado08() {
    const hoy = obtenerFechaHoyClave();
    try {
      const raw = localStorage.getItem(STORAGE_KEY_08);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.canciones) && parsed.canciones.length) {
          const votoHoy =
            parsed.votoDiario && parsed.votoDiario.fecha === hoy ? parsed.votoDiario : null;
          return { canciones: parsed.canciones, votoHoy };
        }
      }
    } catch (_) {}
    return { canciones: CANCIONES_BASE_TOP10.map(c => ({ ...c })), votoHoy: null };
  }

  const inicial08 = cargarEstado08();
  const estadoNav0708 = {
    pasoActivo: null,
    subvista07: "cuestionario",
    respuestas07: {},
    avisoEnvio07: "",
    metodoDetalleId: null,
    desplegableCatalogoAbierto: false,
    categoriaCatalogoActiva: "entender",
    canciones: inicial08.canciones,
    votoHoy: inicial08.votoHoy,
    provinciaAporte: inicial08.votoHoy?.provincia || "Bizkaia",
    motivoAporte: inicial08.votoHoy?.motivo || "",
    busquedaQuery: "",
    resultadosBuscador: [],
    buscando: false,
    mensajeMusica: "",
    mensajeZonaClic: "",
    pistaActualId: null,
    reproduciendo: false,
    cancionMapaSeleccionada: null,
    mapaCancionInstancia: null
  };

  function calcularDiagnosticoMetodoEstudio() {
    const totales = {};
    const maximosRespondidos = {};
    Object.keys(METODOS_ESTUDIO).forEach(k => {
      totales[k] = 0;
      maximosRespondidos[k] = 0;
    });

    PREGUNTAS_METODO_ESTUDIO.forEach(preg => {
      const idxSel = estadoNav0708.respuestas07[preg.id];
      if (typeof idxSel !== "number" || !preg.opciones[idxSel]) return;

      const maxPorPregunta = {};
      preg.opciones.forEach(op => {
        Object.entries(op.scores).forEach(([mId, pts]) => {
          maxPorPregunta[mId] = Math.max(maxPorPregunta[mId] || 0, pts);
        });
      });
      Object.entries(maxPorPregunta).forEach(([mId, maxPts]) => {
        maximosRespondidos[mId] = (maximosRespondidos[mId] || 0) + maxPts;
      });

      Object.entries(preg.opciones[idxSel].scores).forEach(([mId, pts]) => {
        totales[mId] = (totales[mId] || 0) + pts;
      });
    });

    return Object.values(METODOS_ESTUDIO)
      .map(m => {
        const pct =
          maximosRespondidos[m.id] > 0
            ? Math.min(99, Math.round((totales[m.id] / maximosRespondidos[m.id]) * 100))
            : 0;
        return { metodo: m, puntos: totales[m.id], afinidadPct: pct };
      })
      .sort((a, b) => b.afinidadPct - a.afinidadPct || b.puntos - a.puntos);
  }

  const reproductor = new Audio();
  reproductor.preload = "none";

  function guardarEstado08() {
    try {
      localStorage.setItem(
        STORAGE_KEY_08,
        JSON.stringify({
          canciones: estadoNav0708.canciones.map(({ previewUrl, ...rest }) => ({
            ...rest,
            previewUrl: previewUrl || ""
          })),
          votoDiario: estadoNav0708.votoHoy
        })
      );
    } catch (_) {}
  }

  function calcularVotosPorZona(cancion) {
    const totalVotos = Math.max(1, Number(cancion.votos) || 1);
    const provCancion = (cancion.provincia || "").toLowerCase();
    const pesos = ZONAS_MUSICA_ES.map(z => {
      const coincide =
        provCancion &&
        (z.provincia.toLowerCase().includes(provCancion) ||
          z.ciudad.toLowerCase().includes(provCancion));
      return coincide ? z.pesoBase + 0.16 : z.pesoBase;
    });

    const sumaPesos = pesos.reduce((acc, p) => acc + p, 0);
    let asignados = 0;

    return ZONAS_MUSICA_ES.map((z, idx) => {
      const esUltima = idx === ZONAS_MUSICA_ES.length - 1;
      const votosZona = esUltima
        ? Math.max(0, totalVotos - asignados)
        : Math.round((pesos[idx] / sumaPesos) * totalVotos);
      asignados += votosZona;
      return { ...z, votosZona };
    }).sort((a, b) => b.votosZona - a.votosZona);
  }

  function formatearTextoAnonimo(motivo) {
    const limpio = (motivo || "").trim() || "los momentos especiales con su gente";
    const sinPrefijo = limpio
      .replace(/^que\s+le\s+recuerda\s+a\s+/i, "")
      .replace(/^le\s+recuerda\s+a\s+/i, "");
    return `Anónimo ha puesto que le recuerda a ${sinPrefijo}`;
  }

  function montarMapaVotacionesCancion(cancion) {
    const contMapa = document.getElementById("mapa-calor-cancion-08");
    if (!contMapa || typeof L === "undefined") return;

    if (estadoNav0708.mapaCancionInstancia) {
      estadoNav0708.mapaCancionInstancia.remove();
      estadoNav0708.mapaCancionInstancia = null;
    }

    const mapa = L.map("mapa-calor-cancion-08", {
      center: [40.2, -3.7],
      zoom: 6,
      zoomControl: true
    });
    estadoNav0708.mapaCancionInstancia = mapa;

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 18,
      className: "osm-radar-dark-tiles"
    }).addTo(mapa);

    const zonasVotos = calcularVotosPorZona(cancion);
    const maxVotosZona = Math.max(1, ...zonasVotos.map(z => z.votosZona));
    const fraseAnonimo = formatearTextoAnonimo(cancion.motivo);

    zonasVotos.forEach(z => {
      const ratio = z.votosZona / maxVotosZona;
      const color =
        ratio >= 0.75
          ? "#ff1e56"
          : ratio >= 0.45
            ? "#f97316"
            : ratio >= 0.2
              ? "#facc15"
              : "#38bdf8";
      const radioMetros = 25000 + ratio * 55000;

      const alPulsarZona = () => {
        estadoNav0708.mensajeZonaClic = `${fraseAnonimo} · ${z.ciudad} (${z.votosZona} votos en zona)`;
        const boxNota = document.getElementById("nota-anonimo-zona-08");
        if (boxNota) boxNota.textContent = estadoNav0708.mensajeZonaClic;
        mapa.flyTo([z.lat, z.lon], 7, { duration: 0.45 });
      };

      L.circle([z.lat, z.lon], {
        radius: radioMetros,
        color,
        fillColor: color,
        fillOpacity: 0.34,
        weight: 1.5
      })
        .addTo(mapa)
        .on("click", alPulsarZona);

      const pin = L.divIcon({
        className: "unipath-meteo-icon",
        html: `<div class="meteo-city-pin"><span style="width:7px;height:7px;border-radius:50%;background:${color};display:inline-block;"></span><span>${z.ciudad.split("/")[0].trim()} · ${z.votosZona} votos</span></div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0]
      });

      L.marker([z.lat, z.lon], { icon: pin }).addTo(mapa).on("click", alPulsarZona);
    });

    setTimeout(() => mapa.invalidateSize(true), 120);
  }

  function inyectarEstilosSidebar0708() {
    if (document.getElementById("unipath-sidebar-0708-css")) return;
    const style = document.createElement("style");
    style.id = "unipath-sidebar-0708-css";
    style.textContent = `
      .nav-step-item.nav-0708-clean {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 0.65rem !important;
        width: 100% !important;
        height: auto !important;
        min-height: 0 !important;
        aspect-ratio: auto !important;
        padding: 0.7rem 0.9rem !important;
        margin-top: 0.25rem !important;
        border-radius: 10px !important;
        background: transparent !important;
        border: 1px solid transparent !important;
        color: inherit !important;
        font-size: 0.875rem !important;
        font-weight: 400 !important;
        text-align: left !important;
        cursor: pointer !important;
        box-shadow: none !important;
        transition: background 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
      }
      .nav-step-item.nav-0708-clean:hover {
        background: rgba(128, 128, 128, 0.16) !important;
        color: inherit !important;
      }
      .nav-step-item.nav-0708-clean.is-active {
        background: rgba(41, 151, 255, 0.18) !important;
        border-color: transparent !important;
        color: inherit !important;
      }
      .nav-0708-tag {
        font-size: 0.6875rem;
        font-weight: 600;
        padding: 0.14rem 0.5rem;
        border-radius: 9999px;
        background: rgba(128, 128, 128, 0.18);
        color: inherit;
        opacity: 0.75;
        flex-shrink: 0;
      }
      @media (max-width: 768px) {
        .nav-step-item.nav-0708-clean .nav-0708-tag { display: none !important; }
      }

      /* ---- 07 · Cuestionario y métodos de estudio ---- */
      #unipath-vista-0708 { padding: 1.5rem; }
      .q07-progress-track {
        width: 100%;
        height: 4px;
        border-radius: 9999px;
        background: #1c2a44;
        overflow: hidden;
        margin: 0.75rem 0 1.25rem;
      }
      .q07-progress-fill {
        height: 100%;
        border-radius: 9999px;
        background: #2997ff;
        transition: width 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .q07-box {
        padding: 1.15rem 1.25rem;
        border-radius: 18px;
        background: var(--u-canvas);
        border: 1px solid var(--u-hair-soft);
        margin-bottom: 0.85rem;
        transition: border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .q07-box.answered { border-color: rgba(41, 151, 255, 0.4); }
      .q07-choice {
        display: block;
        width: 100%;
        text-align: left;
        padding: 0.75rem 1rem;
        margin-top: 0.5rem;
        border-radius: 11px;
        background: var(--u-raise);
        border: 1px solid transparent;
        color: var(--u-ink);
        font-family: inherit;
        font-size: 0.875rem;
        font-weight: 400;
        line-height: 1.43;
        cursor: pointer;
        transition: background 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .q07-choice:hover { background: #1a2744; border-color: transparent; transform: none; }
      .q07-choice:active { transform: scale(0.99); }
      .q07-choice.selected {
        background: rgba(41, 151, 255, 0.08);
        border-color: #2997ff;
        color: #2997ff;
        font-weight: 600;
      }
      .metodo-top3-card {
        padding: 1.4rem;
        border-radius: 18px;
        background: var(--u-canvas);
        border: 1px solid var(--u-hair-soft);
        cursor: pointer;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        transition: border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .metodo-top3-card:hover { transform: translateY(-2px); border-color: #2997ff; box-shadow: none; }
      .metodo-top3-card h3 { color: var(--u-ink) !important; }
      .metodo-cat-tabs { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.85rem; }
      .metodo-cat-btn {
        padding: 0.5rem 1rem;
        border-radius: 9999px;
        font-family: inherit;
        font-size: 0.8125rem;
        font-weight: 400;
        cursor: pointer;
        border: 1px solid var(--u-hair);
        background: var(--u-canvas);
        color: var(--u-ink);
        transition: background 0.25s cubic-bezier(0.16, 1, 0.3, 1), color 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .metodo-cat-btn:hover { border-color: #2997ff; color: #2997ff; }
      .metodo-cat-btn.active { background: #0a6fd8; border-color: #0a6fd8; color: #ffffff; }

      /* ---- 08 · Top 10 musical ---- */
      .music-08-grid {
        display: grid;
        grid-template-columns: 1.15fr 0.85fr;
        gap: 1.2rem;
        align-items: start;
      }
      @media (max-width: 960px) { .music-08-grid { grid-template-columns: 1fr; } }
      .rank-song-card {
        padding: 0.8rem 0.95rem;
        border-radius: 14px;
        background: var(--u-canvas);
        border: 1px solid var(--u-hair-soft);
        margin-bottom: 0.6rem;
        cursor: pointer;
        transition: border-color 0.25s cubic-bezier(0.16, 1, 0.3, 1), background 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .rank-song-card:hover { border-color: #2997ff; }
      .rank-song-card.is-selected, .rank-song-card.is-playing {
        border-color: #2997ff;
        background: rgba(41, 151, 255, 0.05);
      }
      #mapa-calor-cancion-08 {
        width: 100% !important;
        height: 360px !important;
        min-height: 360px !important;
        border-radius: 14px;
        background: #070c18 !important;
        border: 1px solid var(--u-hair-soft);
        margin-top: 0.75rem;
        overflow: hidden;
        position: relative;
        z-index: 1;
      }
      .song-form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.6rem;
        margin-top: 0.55rem;
      }
      @media (max-width: 640px) { .song-form-grid { grid-template-columns: 1fr; } }
    `;
    document.head.appendChild(style);
  }

  function actualizarTextoTotalPasos() {
    document.querySelectorAll("*").forEach(el => {
      if (el.children.length === 0 && el.textContent && /Paso\s+\d+\s+de\s+06/i.test(el.textContent)) {
        el.textContent = el.textContent.replace(/de\s+06/gi, "de 08");
      }
    });
  }

  function encontrarContenedorPrincipal() {
    const candidatos = [
      document.getElementById("vista-solo-mapa")?.parentElement,
      document.getElementById("paso-6")?.parentElement,
      document.querySelector("main"),
      document.querySelector(".main-content"),
      document.querySelector(".content-area")
    ].filter(Boolean);
    return candidatos.find(el => el.offsetHeight > 120) || candidatos[0] || document.body;
  }

  function ocultarVistasPrincipales(ocultar) {
    const cont = encontrarContenedorPrincipal();
    if (!cont) return;
    Array.from(cont.children).forEach(hijo => {
      if (hijo.id === "unipath-vista-0708") return;
      hijo.style.setProperty("display", ocultar ? "none" : "", ocultar ? "important" : "");
    });
    const hub = document.getElementById("unipath-hub-inicio");
    if (hub) hub.style.setProperty("display", "none", "important");
  }

  function activarPasoPropio(numPaso) {
    state.hubInicialMostrado = true;
    estadoNav0708.pasoActivo = numPaso;
    if (numPaso === 7 && !estadoNav0708.subvista07) {
      estadoNav0708.subvista07 = "cuestionario";
    }

    const navLabel = document.getElementById("nav-current-label");
    if (navLabel) navLabel.textContent = `Paso 0${numPaso} de 08`;

    document.querySelectorAll(".nav-step-item.nav-0708-clean").forEach(item => {
      item.classList.toggle("is-active", Number(item.dataset.step0708) === numPaso);
    });
    document.querySelectorAll(".nav-step-item:not(.nav-0708-clean), .nav-drop-item").forEach(item => {
      const st = Number(item.dataset?.step);
      if (st === 7 || st === 8) {
        item.classList.toggle("active", st === numPaso);
      } else {
        item.classList.remove("active", "current");
      }
    });

    ocultarVistasPrincipales(true);
    let vista = document.getElementById("unipath-vista-0708");
    if (!vista) {
      vista = document.createElement("section");
      vista.id = "unipath-vista-0708";
      vista.className = "glass-card";
      encontrarContenedorPrincipal().appendChild(vista);
    }
    vista.style.setProperty("display", "block", "important");
    renderVista0708();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.__abrirPaso0708Unipath = activarPasoPropio;

  function interceptarBotonesExistentes0708() {
    document.querySelectorAll("[data-step='7'], [data-step='8']").forEach(btn => {
      if (btn.dataset.hooked0708 === "1") return;
      btn.dataset.hooked0708 = "1";
      btn.disabled = false;
      const num = Number(btn.dataset.step);
      btn.addEventListener("click", e => {
        e.preventDefault();
        e.stopImmediatePropagation();
        activarPasoPropio(num);
      }, true);
    });
  }

  function revisarAnchoEtiquetas0708() {
    document.querySelectorAll(".nav-step-item.nav-0708-clean").forEach(btn => {
      const host = btn.closest("aside, nav, [class*='sidebar']");
      const estrecho = host ? host.getBoundingClientRect().width < 115 : false;
      const tag = btn.querySelector(".nav-0708-tag");
      if (tag) tag.style.display = estrecho ? "none" : "";
    });
  }

  function insertarEnMenuLateral() {
    inyectarEstilosSidebar0708();
    actualizarTextoTotalPasos();
    interceptarBotonesExistentes0708();

    const items = [
      ...document.querySelectorAll(
        "aside a, aside button, nav a, nav button, [class*='nav'] a, [class*='nav'] button, [class*='step']"
      )
    ];

    const paso01 = items.find(el => {
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      return /\b01\b/.test(txt);
    });
    if (paso01 && paso01.parentElement && !paso01.parentElement.querySelector("[data-step-inicio='0']")) {
      const btnIni = document.createElement("button");
      btnIni.type = "button";
      btnIni.className = "nav-step-item nav-0708-clean";
      btnIni.dataset.stepInicio = "0";
      btnIni.innerHTML = `
        <span style="display:flex; align-items:center; gap:0.75rem; min-width:0;">
          <strong style="opacity:0.7;">00</strong>
          <span>Inicio</span>
        </span>
        <span class="nav-0708-tag">Menú</span>
      `;
      btnIni.onclick = () => abrirHubInicio();
      paso01.parentElement.insertBefore(btnIni, paso01);
    }

    const yaExiste07EnMenu = items.some(el => {
      if (el.classList.contains("nav-0708-clean")) return true;
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      return /\b07\b/.test(txt) && /estudio|método|metodo/i.test(txt);
    });

    if (yaExiste07EnMenu) {
      revisarAnchoEtiquetas0708();
      return;
    }

    const paso06 = items.find(el => {
      if (el.classList.contains("nav-0708-clean")) return false;
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      return /\b06\b/.test(txt) && /sugerencias|guía|guia/i.test(txt);
    });

    const contenedorLista = paso06 ? paso06.parentElement : null;
    if (!contenedorLista || contenedorLista.querySelector("[data-step0708='7']")) return;

    const crearItem = (num, codigo, titulo, tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-step-item nav-0708-clean";
      btn.dataset.step0708 = String(num);
      btn.innerHTML = `
        <span style="display: flex; align-items:center; gap:0.75rem; min-width:0;">
          <strong style="opacity:0.7; font-variant-numeric:tabular-nums;">${codigo}</strong>
          <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${titulo}</span>
        </span>
        <span class="nav-0708-tag">${tag}</span>
      `;
      btn.onclick = () => activarPasoPropio(num);
      return btn;
    };

    const item07 = crearItem(7, "07", "Método de Estudio", "Test 18Q");
    const item08 = crearItem(8, "08", "Música y Ranking", "Top 10");

    if (paso06 && paso06.nextSibling) {
      contenedorLista.insertBefore(item08, paso06.nextSibling);
      contenedorLista.insertBefore(item07, item08);
    } else {
      contenedorLista.appendChild(item07);
      contenedorLista.appendChild(item08);
    }

    revisarAnchoEtiquetas0708();
  }

  function renderVista0708() {
    const vista = document.getElementById("unipath-vista-0708");
    if (!vista) return;
    if (estadoNav0708.pasoActivo === 7) renderPaso07Estudio(vista);
    else if (estadoNav0708.pasoActivo === 8) renderPaso08Musica(vista);
  }

  function renderPaso07Estudio(vista) {
    const totalPreguntas = PREGUNTAS_METODO_ESTUDIO.length;
    const respondidas = Object.keys(estadoNav0708.respuestas07).length;
    const pctProgreso = Math.round((respondidas / totalPreguntas) * 100);
    const rankingDiagnostico = calcularDiagnosticoMetodoEstudio();
    const top3Metodos = rankingDiagnostico.slice(0, 3);

    if (estadoNav0708.subvista07 === "detalle" && estadoNav0708.metodoDetalleId) {
      const m = METODOS_ESTUDIO[estadoNav0708.metodoDetalleId];
      if (!m) {
        estadoNav0708.subvista07 = "resultados";
        renderPaso07Estudio(vista);
        return;
      }
      const catObj = CATEGORIAS_METODOS.find(c => c.id === m.categoria);
      const posEnTop = rankingDiagnostico.findIndex(r => r.metodo.id === m.id);
      const afinidad = posEnTop >= 0 ? rankingDiagnostico[posEnTop].afinidadPct : null;

      vista.innerHTML = `
        <div class="metodo-detail-screen">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:1.1rem;">
            <button type="button" id="btn-volver-top3-07" class="btn btn-glass">← Volver a tus 3 métodos recomendados</button>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
              ${posEnTop >= 0 && posEnTop < 3 ? `<span class="pill-tag">Tu recomendación #${posEnTop + 1} · ${afinidad}% afinidad</span>` : ""}
              <span class="pill-tag-muted">${catObj ? catObj.titulo : "Técnica cognitiva"}</span>
            </div>
          </div>

          <div class="glass-card" style="padding:1.65rem;">
            <span class="pill-tag">${m.etiqueta}</span>
            <h2 style="margin-top:0.65rem; font-size:clamp(1.45rem, 2.6vw, 1.95rem); color:var(--u-ink);">${m.nombre}</h2>
            <p style="font-size:0.9rem; color:var(--u-primary); font-weight:700; margin-top:0.35rem;">
              Perfil mental asociado: ${m.rasgoMental}
            </p>
            <p style="font-size:0.9rem; color:var(--u-ink); margin-top:0.85rem; line-height:1.58;">
              ${m.queEs}
            </p>

            ${posEnTop >= 0 && posEnTop < 3 ? `
              <div class="diagnostico-box mt-1" style="font-size:0.86rem;">
                <strong>Por qué encaja con tus respuestas:</strong> ${m.porQueParaTi}
              </div>
            ` : ""}

            <div class="glass-card mt-1" style="background:var(--u-raise); border-color:transparent;">
              <strong style="color:var(--u-primary); font-size:0.88rem;">Para qué tipo de mente es ideal:</strong>
              <p style="font-size:0.85rem; color:var(--u-ink2); margin-top:0.3rem; line-height:1.5;">${m.idealPara}</p>
            </div>

            <div class="mt-1">
              <h4 style="color:var(--u-ink); font-size:0.98rem; margin-bottom:0.55rem;">Cómo aplicarlo paso a paso:</h4>
              <ol style="margin:0; padding-left:1.35rem; font-size:0.86rem; color:var(--u-ink); line-height:1.68;">
                ${m.pasos.map(p => `<li style="margin-bottom:0.42rem;">${p}</li>`).join("")}
              </ol>
            </div>

            <div class="status-alert warn mt-1" style="font-size:0.84rem;">
              <strong>Error habitual a evitar:</strong> ${m.evitar}
            </div>
          </div>
        </div>
      `;

      document.getElementById("btn-volver-top3-07").onclick = () => {
        estadoNav0708.subvista07 = "resultados";
        estadoNav0708.metodoDetalleId = null;
        renderVista0708();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
      return;
    }

    if (estadoNav0708.subvista07 === "resultados") {
      const catActiva = estadoNav0708.categoriaCatalogoActiva || "entender";
      const metodosDeCategoria = Object.values(METODOS_ESTUDIO).filter(
        m => m.categoria === catActiva
      );

      vista.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:1rem;">
          <button type="button" id="btn-volver-hub-07-res" class="btn btn-glass">← Volver al inicio</button>
          <button type="button" id="btn-repetir-test-07" class="btn btn-glass">Repetir cuestionario desde cero</button>
        </div>

        <span class="pill-tag">07 · Diagnóstico Completado</span>
        <h2 style="margin-top:0.55rem;">Tus 3 Métodos de Estudio Recomendados</h2>
        <p class="muted-text mt-05">
          Haz clic sobre cualquiera de tus 3 métodos recomendados para abrir su pantalla completa con la explicación y el paso a paso.
        </p>

        <div class="grid-3 mt-1">
          ${top3Metodos
            .map(
              (item, idx) => `
            <article class="metodo-top3-card" data-abrir-metodo="${item.metodo.id}">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
                  <span class="pill-tag">#${idx + 1} Recomendado</span>
                  <strong style="color:var(--u-primary); font-size:0.85rem;">${item.afinidadPct}% afinidad</strong>
                </div>
                <h3 style="margin-top:0.65rem; font-size:1.12rem; color:#ffffff;">${item.metodo.nombre}</h3>
                <p style="font-size:0.78rem; color:var(--u-primary); margin-top:0.25rem; font-weight:600;">${item.metodo.rasgoMental}</p>
                <p class="muted-text mt-05" style="font-size:0.82rem; line-height:1.48;">${item.metodo.resumenCorto}</p>
                <div class="diagnostico-box mt-05" style="font-size:0.78rem;">
                  ${item.metodo.porQueParaTi}
                </div>
              </div>
              <button type="button" class="btn ${idx === 0 ? "btn-primary" : "btn-glass"} btn-full mt-05">
                Entrar y ver cómo aplicarlo →
              </button>
            </article>
          `
            )
            .join("")}
        </div>

        <div class="glass-card mt-2" style="">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap;">
            <div>
              <strong>¿Quieres explorar otros métodos según tu objetivo?</strong>
              <span class="muted-text" style="display:block; font-size:0.8rem;">
                Despliega el catálogo por categorías: entender a fondo, memorizar a largo plazo, práctica o gestión del tiempo.
              </span>
            </div>
            <button type="button" id="btn-toggle-catalogo-metodos" class="btn btn-glass">
              ${estadoNav0708.desplegableCatalogoAbierto ? "Ocultar otros métodos ▲" : "Explorar más métodos por categoría ▼"}
            </button>
          </div>

          ${estadoNav0708.desplegableCatalogoAbierto ? `
            <div class="mt-1" style="border-top:1px solid var(--u-hair-soft); padding-top:1rem;">
              <div class="metodo-cat-tabs">
                ${CATEGORIAS_METODOS.map(
                  cat => `
                  <button type="button" class="metodo-cat-btn ${cat.id === catActiva ? "active" : ""}" data-cat-metodo="${cat.id}">
                    ${cat.titulo}
                  </button>
                `
                ).join("")}
              </div>

              <p class="muted-text mt-05" style="font-size:0.8rem;">
                ${CATEGORIAS_METODOS.find(c => c.id === catActiva)?.subtitulo || ""}
              </p>

              <div class="grid-3 mt-1">
                ${metodosDeCategoria
                  .map(
                    m => `
                  <div class="glass-card spotlight-card" style="cursor:pointer;" data-abrir-metodo="${m.id}">
                    <div>
                      <span class="pill-tag-muted">${m.etiqueta}</span>
                      <h4 style="margin-top:0.5rem;">${m.nombre}</h4>
                      <p class="muted-text mt-05" style="font-size:0.81rem;">${m.resumenCorto}</p>
                    </div>
                    <button type="button" class="btn btn-glass btn-full mt-05">Abrir ficha completa →</button>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          ` : ""}
        </div>
      `;

      document.getElementById("btn-volver-hub-07-res").onclick = () => abrirHubInicio();
      document.getElementById("btn-repetir-test-07").onclick = () => {
        estadoNav0708.respuestas07 = {};
        estadoNav0708.avisoEnvio07 = "";
        estadoNav0708.subvista07 = "cuestionario";
        renderVista0708();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };

      document.getElementById("btn-toggle-catalogo-metodos").onclick = () => {
        estadoNav0708.desplegableCatalogoAbierto = !estadoNav0708.desplegableCatalogoAbierto;
        renderVista0708();
      };

      vista.querySelectorAll("[data-cat-metodo]").forEach(btn => {
        btn.onclick = () => {
          estadoNav0708.categoriaCatalogoActiva = btn.dataset.catMetodo;
          renderVista0708();
        };
      });

      vista.querySelectorAll("[data-abrir-metodo]").forEach(el => {
        el.onclick = () => {
          estadoNav0708.metodoDetalleId = el.dataset.abrirMetodo;
          estadoNav0708.subvista07 = "detalle";
          renderVista0708();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      });
      return;
    }

    vista.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:0.85rem;">
        <button type="button" id="btn-volver-hub-07" class="btn btn-glass" style="padding:0.42rem 0.9rem; font-size:0.82rem;">← Volver al inicio</button>
        <span class="muted-text" style="font-size:0.82rem;">Respondidas: <strong>${respondidas} de ${totalPreguntas}</strong> (${pctProgreso}%)</span>
      </div>

      <span class="pill-tag">07 · Cuestionario Cognitivo de Estudio</span>
      <h2 style="margin-top:0.55rem;">Descubre tus 3 métodos de estudio ideales</h2>
      <p class="muted-text mt-05">
        Responde con sinceridad cómo aprende y se concentra tu mente. Al finalizar calcularemos los 3 métodos que mejor encajan contigo.
      </p>

      <div class="q07-progress-track">
        <div class="q07-progress-fill" style="width:${pctProgreso}%;"></div>
      </div>

      <div>
        ${PREGUNTAS_METODO_ESTUDIO.map((preg, idx) => {
          const sel = estadoNav0708.respuestas07[preg.id];
          const contestada = typeof sel === "number";
          return `
            <div class="q07-box ${contestada ? "answered" : ""}" id="box-${preg.id}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.25rem;">
                <span style="font-size:0.72rem; color:var(--u-primary); font-weight:700; text-transform:uppercase; letter-spacing:0.04em;">
                  Pregunta ${idx + 1} de ${totalPreguntas} · ${preg.dimension}
                </span>
                ${contestada ? `<span style="font-size:0.72rem; color:var(--u-ok); font-weight:700;">Respondida</span>` : ""}
              </div>
              <strong style="font-size:0.93rem; color:var(--u-ink);">${preg.pregunta}</strong>
              ${preg.opciones
                .map(
                  (op, opIdx) => `
                <button type="button" class="q07-choice ${sel === opIdx ? "selected" : ""}" data-qid="${preg.id}" data-op="${opIdx}">
                  ${op.texto}
                </button>
              `
                )
                .join("")}
            </div>
          `;
        }).join("")}
      </div>

      ${estadoNav0708.avisoEnvio07 ? `<div class="status-alert warn mt-1">${estadoNav0708.avisoEnvio07}</div>` : ""}

      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-top:1.25rem;">
        <button type="button" id="btn-limpiar-test-07" class="btn btn-glass">Limpiar respuestas</button>
        <button type="button" id="btn-calcular-top3-07" class="btn btn-primary" style="padding:0.78rem 1.45rem;">
          Ver mis 3 métodos recomendados →
        </button>
      </div>
    `;

    document.getElementById("btn-volver-hub-07").onclick = () => abrirHubInicio();

    vista.querySelectorAll(".q07-choice").forEach(btn => {
      btn.onclick = () => {
        estadoNav0708.respuestas07[btn.dataset.qid] = Number(btn.dataset.op);
        estadoNav0708.avisoEnvio07 = "";
        renderVista0708();
      };
    });

    document.getElementById("btn-limpiar-test-07").onclick = () => {
      estadoNav0708.respuestas07 = {};
      estadoNav0708.avisoEnvio07 = "";
      renderVista0708();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    document.getElementById("btn-calcular-top3-07").onclick = () => {
      const primeraSinResponder = PREGUNTAS_METODO_ESTUDIO.find(
        p => typeof estadoNav0708.respuestas07[p.id] !== "number"
      );
      if (primeraSinResponder) {
        estadoNav0708.avisoEnvio07 = `Te falta responder alguna pregunta para calcular tu Top 3 (${Object.keys(estadoNav0708.respuestas07).length}/${totalPreguntas} respondidas).`;
        renderVista0708();
        document.getElementById(`box-${primeraSinResponder.id}`)?.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
        return;
      }
      estadoNav0708.avisoEnvio07 = "";
      estadoNav0708.subvista07 = "resultados";
      renderVista0708();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  function obtenerTop10Ordenado() {
    return [...estadoNav0708.canciones]
      .sort((a, b) => Number(b.votos) - Number(a.votos) || a.titulo.localeCompare(b.titulo, "es"))
      .slice(0, TOP_LIMITE);
  }

  async function resolverPreviewSpotifyItunes(cancion) {
    if (cancion.previewUrl) return cancion;
    try {
      const q = encodeURIComponent(cancion.term || `${cancion.artista} ${cancion.titulo}`);
      const res = await fetch(`https://itunes.apple.com/search?term=${q}&entity=song&limit=1`);
      const data = await res.json();
      const hit = data.results && data.results[0];
      if (hit && hit.previewUrl) {
        cancion.previewUrl = hit.previewUrl;
        cancion.portada = hit.artworkUrl100 || "";
        guardarEstado08();
      }
    } catch (_) {}
    return cancion;
  }

  async function alternarReproduccion(cancion) {
    if (estadoNav0708.pistaActualId === cancion.id && estadoNav0708.reproduciendo) {
      reproductor.pause();
      estadoNav0708.reproduciendo = false;
      renderVista0708();
      return;
    }

    estadoNav0708.mensajeMusica = `Cargando preview de "${cancion.titulo}"...`;
    renderVista0708();

    await resolverPreviewSpotifyItunes(cancion);
    if (!cancion.previewUrl) {
      estadoNav0708.mensajeMusica = `No hay fragmento de audio disponible para "${cancion.titulo}".`;
      renderVista0708();
      return;
    }

    try {
      reproductor.pause();
      reproductor.src = cancion.previewUrl;
      await reproductor.play();
      estadoNav0708.pistaActualId = cancion.id;
      estadoNav0708.reproduciendo = true;
      estadoNav0708.mensajeMusica = "";
    } catch (_) {
      estadoNav0708.mensajeMusica = "El navegador bloqueó el audio; pulsa de nuevo en Escuchar.";
      estadoNav0708.reproduciendo = false;
    }
    renderVista0708();
  }

  reproductor.addEventListener("ended", () => {
    estadoNav0708.reproduciendo = false;
    renderVista0708();
  });

  async function buscarEnCatalogoMusical(termino) {
    const q = (termino || "").trim();
    if (!q) return;
    estadoNav0708.buscando = true;
    estadoNav0708.mensajeMusica = "";
    renderVista0708();

    try {
      const res = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=6`
      );
      const data = await res.json();
      estadoNav0708.resultadosBuscador = (data.results || []).map(item => ({
        id: `ext_${item.trackId}`,
        titulo: item.trackName,
        artista: item.artistName,
        previewUrl: item.previewUrl || "",
        portada: item.artworkUrl100 || "",
        term: `${item.artistName} ${item.trackName}`
      }));
      if (!estadoNav0708.resultadosBuscador.length) {
        estadoNav0708.mensajeMusica = "No se encontraron canciones con esa búsqueda.";
      }
    } catch (_) {
      estadoNav0708.mensajeMusica = "Error de conexión al buscar canciones.";
    } finally {
      estadoNav0708.buscando = false;
      renderVista0708();
    }
  }

  function emitirVotoUnicoHoy(cancionBase) {
    const hoy = obtenerFechaHoyClave();
    if (estadoNav0708.votoHoy && estadoNav0708.votoHoy.fecha === hoy) {
      estadoNav0708.mensajeMusica = `Ya usaste tu voto único de hoy en "${estadoNav0708.votoHoy.titulo}". Vuelve mañana para votar otra vez.`;
      renderVista0708();
      return;
    }

    const provinciaElegida = (estadoNav0708.provinciaAporte || "Bizkaia").trim();
    const motivoLimpio =
      (estadoNav0708.motivoAporte || "").trim() || "los momentos especiales con su gente";

    const existente = estadoNav0708.canciones.find(
      c =>
        c.id === cancionBase.id ||
        (c.titulo.toLowerCase() === cancionBase.titulo.toLowerCase() &&
          c.artista.toLowerCase() === cancionBase.artista.toLowerCase())
    );

    let objetivo = existente;
    if (existente) {
      existente.votos = Number(existente.votos) + 1;
      existente.provincia = provinciaElegida;
      existente.motivo = motivoLimpio;
      if (!existente.previewUrl && cancionBase.previewUrl) existente.previewUrl = cancionBase.previewUrl;
      if (!existente.portada && cancionBase.portada) existente.portada = cancionBase.portada;
    } else {
      objetivo = {
        id: cancionBase.id || `song_${Date.now()}`,
        titulo: cancionBase.titulo,
        artista: cancionBase.artista,
        provincia: provinciaElegida,
        motivo: motivoLimpio,
        votos: 1,
        previewUrl: cancionBase.previewUrl || "",
        portada: cancionBase.portada || "",
        term: cancionBase.term || `${cancionBase.artista} ${cancionBase.titulo}`
      };
      estadoNav0708.canciones.push(objetivo);
    }

    estadoNav0708.votoHoy = {
      fecha: hoy,
      cancionId: objetivo.id,
      titulo: objetivo.titulo,
      artista: objetivo.artista,
      provincia: provinciaElegida,
      motivo: motivoLimpio
    };
    estadoNav0708.cancionMapaSeleccionada = objetivo.id;
    estadoNav0708.mensajeZonaClic = "";
    estadoNav0708.mensajeMusica = `Voto diario registrado en "${objetivo.titulo}" (${provinciaElegida}).`;
    guardarEstado08();
    renderVista0708();
  }

  function renderPaso08Musica(vista) {
    const top10 = obtenerTop10Ordenado();
    const yaVotoHoy = Boolean(
      estadoNav0708.votoHoy && estadoNav0708.votoHoy.fecha === obtenerFechaHoyClave()
    );

    const cancionActiva =
      top10.find(c => c.id === estadoNav0708.cancionMapaSeleccionada) || top10[0];
    if (cancionActiva) estadoNav0708.cancionMapaSeleccionada = cancionActiva.id;

    vista.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:0.85rem;">
        <button type="button" id="btn-volver-hub-08" class="btn btn-glass" style="padding:0.42rem 0.9rem; font-size:0.82rem;">← Volver al inicio</button>
      </div>

      <span class="pill-tag">08 · Top 10 Musical · 1 Voto al Día</span>
      <h2 style="margin-top:0.55rem;">Top 10 Canciones Más Votadas y Mapa por Canción</h2>
      <p class="muted-text mt-05">
        Cada persona dispone de <strong>1 único voto al día</strong>. Haz clic en cualquier canción del Top 10 para ver su mapa de votos en España.
      </p>

      <div class="status-alert ${yaVotoHoy ? "warn" : "ok"} mt-1">
        ${
          yaVotoHoy
            ? `Voto diario utilizado hoy en: <strong>${estadoNav0708.votoHoy.titulo} - ${estadoNav0708.votoHoy.artista}</strong> (${estadoNav0708.votoHoy.provincia}). Mañana podrás volver a votar.`
            : `Tienes disponible tu <strong>1 voto de hoy</strong>: elige provincia, escribe a qué te recuerda y vota tu canción.`
        }
      </div>

      ${estadoNav0708.mensajeMusica ? `<div class="status-alert ok mt-05">${estadoNav0708.mensajeMusica}</div>` : ""}

      <div class="music-08-grid mt-1">
        <div>
          <h3 style="margin-bottom:0.65rem;">Top 10 Ranking Oficial (clic para ver su mapa)</h3>
          ${top10
            .map((c, idx) => {
              const sonando = estadoNav0708.pistaActualId === c.id && estadoNav0708.reproduciendo;
              const seleccionada = cancionActiva && cancionActiva.id === c.id;
              return `
              <div class="rank-song-card ${seleccionada ? "is-selected" : ""} ${sonando ? "is-playing" : ""}" data-select-song="${c.id}">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.65rem; flex-wrap:wrap;">
                  <div style="display:flex; align-items:center; gap:0.65rem; min-width:0; flex:1;">
                    <strong style="color:var(--u-primary); font-size:0.95rem; min-width:26px;">#${idx + 1}</strong>
                    ${c.portada ? `<img src="${c.portada}" alt="${c.titulo}" style="width:40px;height:40px;border-radius:8px;object-fit:cover;">` : ""}
                    <div style="min-width:0;">
                      <strong style="display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${c.titulo}</strong>
                      <span class="muted-text" style="font-size:0.78rem;">${c.artista} · ${c.provincia}</span>
                    </div>
                  </div>
                  <div style="display:flex; align-items:center; gap:0.4rem;">
                    <span class="pill-tag" style="margin:0;">${c.votos} votos</span>
                    <button type="button" class="btn btn-glass" data-play-id="${c.id}" style="padding:0.35rem 0.65rem; font-size:0.77rem;">
                      ${sonando ? "Pausar" : "Escuchar"}
                    </button>
                    <button type="button" class="btn ${yaVotoHoy ? "btn-glass" : "btn-primary"}" data-vote-id="${c.id}" ${yaVotoHoy ? "disabled" : ""} style="padding:0.35rem 0.7rem; font-size:0.77rem;">
                      ${yaVotoHoy ? "Votado hoy" : "Votar"}
                    </button>
                  </div>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>

        <div>
          <div class="glass-card" style="padding:1rem; margin-bottom:1rem;">
            <strong style="font-size:0.92rem;">Vota o propón una canción (1 voto/día)</strong>
            <div class="song-form-grid">
              <div>
                <label style="display:block; font-size:0.75rem; opacity:0.8; margin-bottom:0.25rem;">Tu provincia</label>
                <select id="sel-provincia-08">
                  ${PROVINCIAS_ES.map(
                    p =>
                      `<option value="${p}" ${p === estadoNav0708.provinciaAporte ? "selected" : ""}>${p}</option>`
                  ).join("")}
                </select>
              </div>
              <div>
                <label style="display:block; font-size:0.75rem; opacity:0.8; margin-bottom:0.25rem;">A qué te recuerda</label>
                <input type="text" id="inp-motivo-08" value="${estadoNav0708.motivoAporte.replace(/"/g, "&quot;")}" placeholder="Ej. los viajes de verano con amigos">
              </div>
            </div>
            <div style="display:flex; gap:0.5rem; margin-top:0.65rem;">
              <input type="search" id="inp-busq-musica-08" value="${estadoNav0708.busquedaQuery.replace(/"/g, "&quot;")}" placeholder="Buscar canción o artista en Spotify/iTunes..." style="flex:1;">
              <button type="button" id="btn-buscar-musica-08" class="btn btn-primary">${estadoNav0708.buscando ? "..." : "Buscar"}</button>
            </div>

            ${estadoNav0708.resultadosBuscador.length ? `
              <div class="mt-05">
                ${estadoNav0708.resultadosBuscador
                  .map(
                    (r, idx) => `
                  <div class="rank-song-card" style="margin-top:0.4rem; margin-bottom:0;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                      <div style="min-width:0; flex:1;">
                        <strong style="display:block; font-size:0.83rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${r.titulo}</strong>
                        <span class="muted-text" style="font-size:0.75rem;">${r.artista}</span>
                      </div>
                      <button type="button" class="btn ${yaVotoHoy ? "btn-glass" : "btn-primary"}" data-add-idx="${idx}" ${yaVotoHoy ? "disabled" : ""} style="padding:0.32rem 0.65rem; font-size:0.75rem;">
                        ${yaVotoHoy ? "Sin votos hoy" : "Dar voto de hoy"}
                      </button>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            ` : ""}
          </div>

          <div class="glass-card" style="padding:1rem;">
            <span class="pill-tag">Mapa de Votos de la Canción</span>
            <h3 style="margin-top:0.4rem; font-size:1.05rem;">
              ${cancionActiva ? `${cancionActiva.titulo} - ${cancionActiva.artista}` : "Selecciona una canción"}
            </h3>
            <p class="muted-text mt-05" style="font-size:0.79rem;">
              Pulsa en cualquier punto del mapa para ver dónde se concentra su apoyo y el comentario anónimo.
            </p>
            <div id="nota-anonimo-zona-08" class="status-alert ok mt-05" style="font-size:0.82rem;">
              ${estadoNav0708.mensajeZonaClic || (cancionActiva ? formatearTextoAnonimo(cancionActiva.motivo) : "")}
            </div>
            <div id="mapa-calor-cancion-08"></div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btn-volver-hub-08").onclick = () => abrirHubInicio();

    const selProv = document.getElementById("sel-provincia-08");
    const inpMotivo = document.getElementById("inp-motivo-08");
    const inpBusq = document.getElementById("inp-busq-musica-08");
    const btnBusq = document.getElementById("btn-buscar-musica-08");

    if (selProv) {
      selProv.onchange = e => {
        estadoNav0708.provinciaAporte = e.target.value;
      };
    }
    if (inpMotivo) {
      inpMotivo.oninput = e => {
        estadoNav0708.motivoAporte = e.target.value;
      };
    }
    if (inpBusq) {
      inpBusq.oninput = e => {
        estadoNav0708.busquedaQuery = e.target.value;
      };
      inpBusq.onkeydown = e => {
        if (e.key === "Enter") {
          e.preventDefault();
          buscarEnCatalogoMusical(inpBusq.value);
        }
      };
    }
    if (btnBusq) {
      btnBusq.onclick = () => buscarEnCatalogoMusical(inpBusq.value);
    }

    vista.querySelectorAll("[data-select-song]").forEach(card => {
      card.onclick = e => {
        if (e.target.closest("button")) return;
        estadoNav0708.cancionMapaSeleccionada = card.dataset.selectSong;
        estadoNav0708.mensajeZonaClic = "";
        renderVista0708();
      };
    });

    vista.querySelectorAll("[data-play-id]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const c = estadoNav0708.canciones.find(x => x.id === btn.dataset.playId);
        if (c) alternarReproduccion(c);
      };
    });

    vista.querySelectorAll("[data-vote-id]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const c = estadoNav0708.canciones.find(x => x.id === btn.dataset.voteId);
        if (c) emitirVotoUnicoHoy(c);
      };
    });

    vista.querySelectorAll("[data-add-idx]").forEach(btn => {
      btn.onclick = () => {
        const res = estadoNav0708.resultadosBuscador[Number(btn.dataset.addIdx)];
        if (res) emitirVotoUnicoHoy(res);
      };
    });

    if (cancionActiva) {
      requestAnimationFrame(() => montarMapaVotacionesCancion(cancionActiva));
    }
  }

  const obs = new MutationObserver(() => {
    insertarEnMenuLateral();
    const vistaCustom = document.getElementById("unipath-vista-0708");
    const panelOriginalVisible = [1, 2, 3, 4, 5, 6].some(n => {
      const p = document.getElementById(`paso-${n}`);
      return p && p.style.display === "block";
    });
    const hubVisible =
      document.getElementById("unipath-hub-inicio")?.style.display === "block";

    if ((panelOriginalVisible || hubVisible) && vistaCustom) {
      vistaCustom.style.display = "none";
      estadoNav0708.pasoActivo = null;
      document
        .querySelectorAll(".nav-step-item.nav-0708-clean")
        .forEach(b => b.classList.remove("is-active"));
    }
  });

  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
    insertarEnMenuLateral();
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      obs.observe(document.body, { childList: true, subtree: true });
      insertarEnMenuLateral();
    });
  }
  window.addEventListener("resize", revisarAnchoEtiquetas0708);
})();


// ==========================================================================
// INTRO MINIMALISTA ESTILO APPLE + RED DE SEGURIDAD DE IMÁGENES
// (independiente de la lógica de la app: no toca state, rutas ni cálculos)
// ==========================================================================
(function introApple() {
  // Pon a false para que la intro solo salga una vez por sesión del navegador
  const MOSTRAR_SIEMPRE = true;
  const DURACION_MS = 4800;

  // 1) Imágenes rotas -> marcador neutro limpio (nunca queda un icono roto)
  const PLACEHOLDER =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      "<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'><rect width='100%' height='100%' fill='#131d33'/></svg>"
    );
  document.addEventListener(
    "error",
    e => {
      const t = e.target;
      if (!t || t.tagName !== "IMG" || t.dataset.fallbackAplicado) return;
      if (t.classList.contains("leaflet-tile")) return;
      t.dataset.fallbackAplicado = "1";
      t.src = PLACEHOLDER;
    },
    true
  );

  // 2) Intro
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("mod")) return; // enlace compartido: directo a la simulación
    if (!MOSTRAR_SIEMPRE) {
      try {
        if (sessionStorage.getItem("unipath-intro-visto") === "1") return;
        sessionStorage.setItem("unipath-intro-visto", "1");
      } catch {}
    }

    let el = document.getElementById("intro-apple");
    if (!el) {
      const palabras = "Bienvenido al camino hacia tu futuro".split(" ");
      el = document.createElement("div");
      el.id = "intro-apple";
      el.setAttribute("aria-label", "Introducción de UNIPATH");
      el.innerHTML = `
        <div class="intro-apple__inner">
          <div class="intro-apple__mark u-reveal" style="--d:100" aria-hidden="true">U</div>
          <span class="intro-apple__kicker u-reveal" style="--d:300">UNIPATH · Orientación universitaria</span>
          <p class="intro-apple__title" role="heading" aria-level="2">${palabras
            .map((p, i) => `<span class="u-word" style="--i:${i}">${p}</span>`)
            .join(" ")}</p>
          <p class="intro-apple__sub u-reveal" style="--d:1700">Tu nota, tu estrategia y tu universidad ideal.</p>
          <span class="intro-apple__rule u-reveal" style="--d:1900" aria-hidden="true"></span>
        </div>
        <button type="button" class="intro-apple__skip" id="btn-saltar-intro-apple">Saltar</button>
      `;
      document.body.appendChild(el);
    }

    document.body.classList.add("intro-active");
    let cerrada = false;
    const salir = () => {
      if (cerrada) return;
      cerrada = true;
      el.classList.add("is-leaving");
      document.body.classList.remove("intro-active");
      document.body.classList.add("intro-done");
      setTimeout(() => {
        el.classList.add("is-done");
        el.remove();
      }, 1000);
    };

    const btn = el.querySelector(".intro-apple__skip");
    if (btn) btn.addEventListener("click", salir);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") salir();
    });
    setTimeout(salir, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1400 : DURACION_MS);
  } catch (err) {
    const el = document.getElementById("intro-apple");
    if (el) el.remove();
  }
})();
