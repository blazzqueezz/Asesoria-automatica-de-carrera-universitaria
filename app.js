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
      `Viable en ${filaRef.tien