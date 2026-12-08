// ==========================================================================
// INYECCIÓN DE ESTILOS PROFESIONALES (HUB INICIO + ASESORÍA + MAPA + 07/08)
// ==========================================================================
(function inyectarEstilosUnipath() {
  if (document.getElementById("unipath-pro-styles")) return;
  const style = document.createElement("style");
  style.id = "unipath-pro-styles";
  style.textContent = `
    .asesoria-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.85rem;
      padding: 0.95rem 1.15rem;
      margin-bottom: 1.1rem;
      border-radius: 16px;
      background: rgba(18, 14, 30, 0.88);
      border: 1px solid rgba(251, 191, 36, 0.28);
    }
    .asesoria-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }
    .asesoria-pill-btn {
      padding: 0.45rem 0.9rem;
      border-radius: 999px;
      font-size: 0.79rem;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.04);
      color: #cbd5e1;
      transition: all 0.2s ease;
    }
    .asesoria-pill-btn:hover {
      border-color: rgba(251, 191, 36, 0.5);
      color: #fef3c7;
    }
    .asesoria-pill-btn.active {
      background: linear-gradient(135deg, rgba(251, 191, 36, 0.26), rgba(159, 18, 57, 0.34));
      border-color: #fbbf24;
      color: #fef3c7;
      box-shadow: 0 0 18px rgba(251, 191, 36, 0.22);
    }
    .verdict-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.24rem 0.62rem;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 700;
    }
    .verdict-ok { background: rgba(16, 185, 129, 0.16); color: #34d399; border: 1px solid rgba(52, 211, 153, 0.35); }
    .verdict-warn { background: rgba(245, 158, 11, 0.16); color: #fbbf24; border: 1px solid rgba(251, 191, 36, 0.35); }
    .verdict-risk { background: rgba(239, 68, 68, 0.16); color: #f87171; border: 1px solid rgba(248, 113, 113, 0.35); }
    .verdict-priv { background: rgba(244, 63, 94, 0.16); color: #fda4af; border: 1px solid rgba(251, 113, 133, 0.4); }
    .criterio-mini-grid {
      display: flex;
      flex-direction: column;
      gap: 0.42rem;
      margin: 0.75rem 0;
      padding: 0.65rem 0.75rem;
      border-radius: 10px;
      background: rgba(9, 8, 17, 0.68);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .criterio-row {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      font-size: 0.74rem;
    }
    .criterio-row-top {
      display: flex;
      justify-content: space-between;
      color: #cbd5e1;
    }
    .criterio-track {
      width: 100%;
      height: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      overflow: hidden;
    }
    .criterio-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #fbbf24, #f43f5e);
      transition: width 0.28s ease;
    }
    .criterio-fill-high { background: linear-gradient(90deg, #10b981, #34d399); }
    .criterio-fill-mid { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
    .criterio-fill-low { background: linear-gradient(90deg, #e11d48, #f87171); }
    .diagnostico-box {
      font-size: 0.77rem;
      line-height: 1.42;
      color: #e2e8f0;
      padding: 0.55rem 0.7rem;
      border-left: 2px solid #fbbf24;
      background: rgba(251, 191, 36, 0.06);
      border-radius: 0 8px 8px 0;
      margin-bottom: 0.75rem;
    }
    .input-row-select {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 0.65rem !important;
      padding: 0.52rem 0.75rem !important;
      border-radius: var(--radius-md, 12px) !important;
      background: rgba(251, 191, 36, 0.04) !important;
      border: 1px solid rgba(251, 191, 36, 0.18) !important;
    }
    .input-row-select select {
      flex: 1;
      min-width: 0;
      height: 36px;
      padding: 0 0.6rem;
      font-size: 0.83rem;
      font-weight: 600;
      color: #fef3c7;
      background: rgba(11, 9, 20, 0.95);
      border: 1px solid rgba(254, 243, 199, 0.2);
      border-radius: 8px;
    }
    .autocomplete-wrapper {
      position: relative;
      width: 100%;
    }
    .autocomplete-dropdown {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      max-height: 260px;
      overflow-y: auto;
      background: rgba(13, 11, 24, 0.98);
      border: 1px solid rgba(251, 191, 36, 0.45);
      border-radius: 12px;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.85);
      z-index: 9999;
      backdrop-filter: blur(14px);
    }
    .autocomplete-item {
      padding: 0.6rem 0.85rem;
      cursor: pointer;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.6rem;
      font-size: 0.82rem;
      color: #f8fafc;
      transition: background 0.15s ease;
    }
    .autocomplete-item:last-child { border-bottom: none; }
    .autocomplete-item:hover {
      background: rgba(251, 191, 36, 0.16);
    }
    .autocomplete-meta {
      font-size: 0.72rem;
      color: #fbbf24;
      white-space: nowrap;
    }
    .osm-dark-tiles {
      filter: invert(100%) hue-rotate(180deg) brightness(92%) contrast(92%);
    }
    #mapa-leaflet, #mapa-fiesta-leaflet {
      width: 100% !important;
      height: 510px !important;
      min-height: 510px !important;
      background: #090811 !important;
      border-radius: 14px;
      position: relative;
      z-index: 1;
    }
    #mapa-detalle-fiesta-ciudad {
      width: 100% !important;
      height: 320px !important;
      min-height: 320px !important;
      background: #090811 !important;
      border-radius: 14px;
      position: relative;
      z-index: 1;
      border: 1px solid rgba(251, 191, 36, 0.35);
    }
    .leaflet-container { background: #090811 !important; }
    .leaflet-tile-pane img { max-width: none !important; }
    .pin-uni-badge {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 26px;
      height: 26px;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: -0.02em;
      cursor: pointer;
      transition: transform 0.18s ease;
    }
    .pin-uni-badge:hover {
      transform: scale(1.22);
      z-index: 9999 !important;
    }
    .pin-publica {
      border-radius: 50%;
      background: linear-gradient(135deg, #f59e0b, #fbbf24);
      color: #0d0b14;
      border: 2px solid #fef3c7;
      box-shadow: 0 0 0 4px rgba(251, 191, 36, 0.38), 0 4px 14px rgba(251, 191, 36, 0.75);
    }
    .pin-privada {
      border-radius: 7px;
      background: linear-gradient(135deg, #be123c, #f43f5e);
      color: #ffffff;
      border: 2px solid #ffe4e6;
      box-shadow: 0 0 0 4px rgba(244, 63, 94, 0.38), 0 4px 14px rgba(244, 63, 94, 0.75);
    }
    .pin-fiesta-rank {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #ff2e63, #b91c1c);
      color: #ffffff;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 10px;
      font-weight: 900;
      border: 2px solid #fef3c7;
      box-shadow: 0 0 0 5px rgba(255, 46, 99, 0.35), 0 6px 18px rgba(255, 46, 99, 0.85);
      cursor: pointer;
      transition: transform 0.18s ease;
    }
    .pin-fiesta-rank:hover {
      transform: scale(1.22);
    }
    .leaflet-tooltip.unipath-map-tooltip {
      background: rgba(14, 11, 24, 0.97) !important;
      color: #f8fafc !important;
      border: 1px solid rgba(251, 191, 36, 0.5) !important;
      border-radius: 10px !important;
      padding: 0.6rem 0.85rem !important;
      font-size: 0.8rem !important;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.8) !important;
    }
    .map-type-pill {
      display: inline-block;
      padding: 1px 7px;
      border-radius: 999px;
      font-size: 0.68rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-bottom: 3px;
    }
    .map-type-pub {
      background: rgba(251, 191, 36, 0.22);
      color: #fbbf24;
      border: 1px solid rgba(251, 191, 36, 0.5);
    }
    .map-type-priv {
      background: rgba(244, 63, 94, 0.24);
      color: #fb7185;
      border: 1px solid rgba(244, 63, 94, 0.55);
    }
    .fiesta-rank-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.22rem 0.65rem;
      border-radius: 999px;
      font-size: 0.74rem;
      font-weight: 800;
      background: linear-gradient(135deg, rgba(255, 46, 99, 0.26), rgba(249, 115, 22, 0.28));
      border: 1px solid rgba(255, 110, 145, 0.55);
      color: #ffe4e6;
    }
    .fiesta-rank-top1 {
      background: linear-gradient(135deg, rgba(251, 191, 36, 0.34), rgba(225, 29, 72, 0.36));
      border-color: #fbbf24;
      color: #fef3c7;
    }
    .fiesta-detalle-hero {
      position: relative;
      border-radius: 22px;
      overflow: hidden;
      min-height: 270px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      border: 1px solid rgba(251, 191, 36, 0.42);
      margin-bottom: 1.15rem;
    }
    .fiesta-detalle-hero img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.55) contrast(1.08);
    }
    .fiesta-detalle-hero-overlay {
      position: relative;
      z-index: 2;
      padding: 1.75rem;
      background: linear-gradient(180deg, rgba(9,8,17,0.12) 0%, rgba(9,8,17,0.72) 55%, rgba(9,8,17,0.97) 100%);
    }

    /* ======================================================================
       ZONA DE INICIO VISUAL (TRAS ANIMACIÓN DEL MONSTRUO)
       ====================================================================== */
    #unipath-hub-inicio {
      width: 100%;
      max-width: 1260px;
      margin: 0 auto;
      padding: 1.4rem 0.5rem 2.6rem;
      animation: unipathFadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .hub-hero-header {
      position: relative;
      padding: 2.15rem 2.3rem;
      border-radius: 24px;
      background:
        radial-gradient(circle at 86% 16%, rgba(251, 191, 36, 0.16), transparent 45%),
        radial-gradient(circle at 12% 88%, rgba(190, 18, 60, 0.18), transparent 48%),
        rgba(13, 10, 23, 0.94);
      border: 1px solid rgba(251, 191, 36, 0.28);
      margin-bottom: 1.45rem;
      overflow: hidden;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }
    .hub-hero-kicker {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.32rem 0.9rem;
      border-radius: 999px;
      font-size: 0.73rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #fbbf24;
      background: rgba(251, 191, 36, 0.1);
      border: 1px solid rgba(251, 191, 36, 0.36);
    }
    .hub-grid-principal {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 1.2rem;
    }
    .hub-card {
      position: relative;
      border-radius: 22px;
      overflow: hidden;
      min-height: 275px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      border: 1px solid rgba(255, 255, 255, 0.13);
      background: #0b0916;
      cursor: pointer;
      transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.34s ease;
    }
    .hub-card:hover {
      transform: translateY(-5px);
      border-color: rgba(251, 191, 36, 0.7);
      box-shadow: 0 24px 50px rgba(0, 0, 0, 0.72), 0 0 30px rgba(251, 191, 36, 0.16);
    }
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
      filter: brightness(0.62) contrast(1.06) saturate(1.05);
      transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease;
    }
    .hub-card:hover .hub-card-bg {
      transform: scale(1.06);
      filter: brightness(0.74) contrast(1.08) saturate(1.1);
    }
    .hub-card-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        180deg,
        rgba(9, 8, 17, 0.08) 0%,
        rgba(9, 8, 17, 0.58) 46%,
        rgba(9, 8, 17, 0.97) 100%
      );
    }
    .hub-card-content {
      position: relative;
      z-index: 2;
      padding: 1.55rem 1.6rem;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }
    .hub-card-num {
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #fbbf24;
    }
    .hub-card-title {
      font-size: 1.28rem;
      font-weight: 800;
      color: #ffffff;
      line-height: 1.22;
      margin: 0;
    }
    .hub-card-desc {
      font-size: 0.84rem;
      color: #cbd5e1;
      line-height: 1.46;
      margin: 0;
    }
    .hub-card-cta {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      margin-top: 0.48rem;
      font-size: 0.83rem;
      font-weight: 700;
      color: #fef3c7;
    }
    .hub-card:hover .hub-card-cta {
      color: #fbbf24;
    }
    .map-switcher-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.85rem 1.1rem;
      border-radius: 16px;
      background: rgba(16, 13, 28, 0.92);
      border: 1px solid rgba(251, 191, 36, 0.35);
      margin-bottom: 1rem;
    }
    @keyframes unipathFadeSlideIn {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes metodoDetailEntrance {
      0% { opacity: 0; transform: translateY(26px) scale(0.97); filter: blur(5px); }
      100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
    }
    .metodo-detail-screen {
      animation: metodoDetailEntrance 0.44s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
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
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85",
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
    img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=85",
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
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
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
    img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85",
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
  "Ingeniería y Arquitectura": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=85",
  "Ciencias de la Salud": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=85",
  "Ciencias": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=85",
  "Ciencias Sociales y Jurídicas": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=85",
  "Artes y Humanidades": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85"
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
  modoMapaPaso5: "universidades",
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
          <strong style="color:#fef3c7; font-size:0.9rem;">Expediente guardado · ${guardado.modalidad}</strong>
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
        Elige un bloque para empezar: busca tu grado ideal con tus notas de Batxi y Selectividad, explora mapas de universidades y fiesta, haz el test de métodos de estudio, vota en el Top 10 musical o deja tu sugerencia.
      </p>
    </div>

    ${bloqueContinuar}

    <div class="hub-grid-principal">
      <article class="hub-card hub-card-featured" id="hub-go-grado">
        <img class="hub-card-bg" src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1300&q=85" alt="Campus universitario">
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
        <img class="hub-card-bg" src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85" alt="Ambiente universitario y ciudad">
        <div class="hub-card-gradient"></div>
        <div class="hub-card-content">
          <span class="hub-card-num">02 · Territorio y Vida Campus</span>
          <h3 class="hub-card-title">Mapas de universidad y de fiesta</h3>
          <p class="hub-card-desc">
            Consulta el mapa oficial de facultades públicas y privadas junto con el mapa de calor y ranking de fiesta universitaria.
          </p>
          <span class="hub-card-cta">Abrir mapas interactivos →</span>
        </div>
      </article>

      <article class="hub-card hub-card-third" id="hub-go-metodos">
        <img class="hub-card-bg" src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=85" alt="Estudio y concentración">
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
        <img class="hub-card-bg" src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=85" alt="Música y ranking">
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
        <img class="hub-card-bg" src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1000&q=85" alt="Buzón de sugerencias">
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
    state.modoMapaPaso5 = "universidades";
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
      <video id="video-modalidad-real" class="scene-video" src="${info.video}" muted playsinline loop autoplay preload="auto"></video>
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
  panelDestino.style.removeProperty("display");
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
      <label>${infoMod.troncalB1} <span style="font-size:0.72rem;color:#fbbf24;margin-left:0.35rem;">(Troncal)</span></label>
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
      <strong style="font-size:0.88rem;color:#fef3c7;">Corte real de Universidad Pública · 1º Batxi: ${resumenBatxi1}</strong>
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
      dropdown.innerHTML = `<div class="autocomplete-item" style="color:#94a3b8;cursor:default;">No hay grados que coincidan con "${inputEl.value}"</div>`;
      dropdown.classList.remove("hidden");
      return;
    }

    dropdown.innerHTML = sugerencias
      .map(
        s => `
      <div class="autocomplete-item" data-grado="${s.grado.replace(/"/g, "&quot;")}">
        <div>
          <strong>${s.grado}</strong>
          <div style="font-size:0.7rem;color:#94a3b8;">${s.rama} · ${s.campus} campus</div>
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
      : `<strong style="color:#fb7185;">Sin oferta Pública en España (ref. Privada):</strong> ${filaRef.universidad} (Corte: <strong>${Number(filaRef.nota_corte).toFixed(2)}</strong>)`;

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
            <p class="muted-text">Tu techo aquí: <strong style="color:#34D399">${alt.techoUser.toFixed(2)} / 14</strong></p>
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
    img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85",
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
    img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1400&q=85",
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
    img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1400&q=85",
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
    img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1400&q=85",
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
    img: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=85",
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
    img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85",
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
    img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1400&q=85",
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
    img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85",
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
    img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1400&q=85",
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
    img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1400&q=85",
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
    img: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=85",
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
        <div class="input-row mt-05"><span>Tu techo aquí</span><strong style="color:${ok ? "#34D399" : "#F87171"}">${res.notaTecho.toFixed(2)} (${margen >= 0 ? "+" : ""}${margen.toFixed(2)})</strong></div>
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
  if (vistaFicha) vistaFicha.classList.add("hidden");
  if (vistaMapa) vistaMapa.classList.remove("hidden");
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

  if (vistaMapa) vistaMapa.classList.add("hidden");
  if (vistaFicha) vistaFicha.classList.remove("hidden");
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

function renderVistaMapaFiestaPaso5() {
  const vistaMapa = $("vista-solo-mapa");
  if (!vistaMapa) return;

  let panelFiesta = $("panel-mapa-fiesta-unipath");
  if (!panelFiesta) {
    panelFiesta = document.createElement("div");
    panelFiesta.id = "panel-mapa-fiesta-unipath";
    vistaMapa.parentNode.insertBefore(panelFiesta, vistaMapa.nextSibling);
  }
  panelFiesta.classList.remove("hidden");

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
      state.mapaFiestaLeaflet.remove();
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
            <h2 style="margin-top:0.55rem; font-size:clamp(1.6rem, 3vw, 2.2rem); color:#ffffff;">
              #${sitio.puesto} · ${sitio.ciudad} (${sitio.provincia})
            </h2>
            <p style="color:#fef3c7; font-size:0.9rem; margin-top:0.35rem; max-width:760px;">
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

        <div class="glass-card mb-1" style="border-color:rgba(251,191,36,0.42);">
          <h3 style="color:#fbbf24;">¿Por qué ${sitio.ciudad} está en el #${sitio.puesto} de este Top?</h3>
          <p style="font-size:0.9rem; color:#f1f5f9; line-height:1.6; margin-top:0.45rem;">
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
              <div class="glass-card spotlight-card" style="border-color:rgba(255,46,99,0.32);">
                <div>
                  <span class="pill-tag-muted">Zona ${idx + 1} · ${z.tipo}</span>
                  <h4 style="margin-top:0.5rem; color:#fef3c7;">${z.nombre}</h4>
                  <p class="muted-text mt-05" style="font-size:0.82rem; line-height:1.48;">${z.desc}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="glass-card">
          <h4 style="color:#fbbf24; margin-bottom:0.55rem;">Ubicación térmica de ${sitio.ciudad}</h4>
          <div id="mapa-detalle-fiesta-ciudad"></div>
        </div>
      </div>
    `;

    $("btn-volver-mapa-calor-fiesta").onclick = () => {
      state.sitioFiestaDetalleId = null;
      renderVistaMapaFiestaPaso5();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (typeof L !== "undefined" && $("mapa-detalle-fiesta-ciudad")) {
      if (state.mapaCiudadFiestaInstancia) {
        state.mapaCiudadFiestaInstancia.remove();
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
        radius: 1400,
        color: "#ff2e63",
        fillColor: "#ff2e63",
        fillOpacity: 0.34,
        weight: 2
      }).addTo(mapaCiudad);

      const iconPin = L.divIcon({
        className: "unipath-div-icon",
        html: `<div class="pin-fiesta-rank">#${sitio.puesto}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
      L.marker([sitio.lat, sitio.lon], { icon: iconPin }).addTo(mapaCiudad);
      setTimeout(() => mapaCiudad.invalidateSize(true), 120);
    }
    return;
  }

  // VISTA PRINCIPAL: MAPA DE CALOR + RANKING DE SITIOS CON MÁS FIESTA
  if (state.mapaCiudadFiestaInstancia) {
    state.mapaCiudadFiestaInstancia.remove();
    state.mapaCiudadFiestaInstancia = null;
  }

  panelFiesta.innerHTML = `
    <div class="glass-card mb-1">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.8rem; flex-wrap:wrap;">
        <div>
          <span class="pill-tag">Mapa de Calor · Densidad de Fiesta Universitaria</span>
          <h3 style="margin-top:0.45rem;">Mapa de Calor y Ranking de Sitios con Más Fiesta</h3>
          <p class="muted-text mt-05" style="font-size:0.84rem;">
            Pulsa en cualquier foco de calor del mapa o en cualquier ciudad del ranking para abrir su pantalla completa con sus zonas de fiesta y el motivo de su puesto en el Top.
          </p>
        </div>
        <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap; font-size:0.75rem; color:#cbd5e1;">
          <span style="display:inline-flex;align-items:center;gap:0.3rem;"><i style="width:11px;height:11px;border-radius:50%;background:#ff1e56;display:inline-block;"></i> Máximo calor (95-100)</span>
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
                <span style="font-size:0.72rem; color:#fbbf24; font-weight:700;">${z.provincia}</span>
              </div>
              <h4 style="margin-top:0.55rem;">${z.ciudad}</h4>
              <p style="font-size:0.77rem; color:#fda4af; font-weight:600; margin-top:0.2rem;">${z.zona}</p>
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

  if (typeof L !== "undefined" && $("mapa-fiesta-leaflet")) {
    if (state.mapaFiestaLeaflet) {
      state.mapaFiestaLeaflet.remove();
      state.mapaFiestaLeaflet = null;
    }

    state.mapaFiestaLeaflet = L.map("mapa-fiesta-leaflet", {
      center: [40.2, -3.7],
      zoom: 6
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap · UNIPATH",
      maxZoom: 18,
      className: "osm-dark-tiles"
    }).addTo(state.mapaFiestaLeaflet);

    rankingOrdenado.forEach(z => {
      const colorCalor =
        z.indiceFiesta >= 95 ? "#ff1e56" : z.indiceFiesta >= 88 ? "#f97316" : "#facc15";
      const radioExterior = 36000 + z.intensidadCalor * 64000;
      const radioNucleo = 16000 + z.intensidadCalor * 28000;

      // Halo exterior de calor difuso
      L.circle([z.lat, z.lon], {
        radius: radioExterior,
        color: colorCalor,
        fillColor: colorCalor,
        fillOpacity: 0.22,
        weight: 1
      })
        .addTo(state.mapaFiestaLeaflet)
        .on("click", () => abrirDetalleSitioFiesta(z.id));

      // Núcleo intenso de calor
      L.circle([z.lat, z.lon], {
        radius: radioNucleo,
        color: colorCalor,
        fillColor: colorCalor,
        fillOpacity: 0.45,
        weight: 1.5
      })
        .addTo(state.mapaFiestaLeaflet)
        .on("click", () => abrirDetalleSitioFiesta(z.id));

      const iconFiesta = L.divIcon({
        className: "unipath-div-icon",
        html: `<div class="pin-fiesta-rank" title="#${z.puesto} ${z.ciudad}">#${z.puesto}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      L.marker([z.lat, z.lon], { icon: iconFiesta })
        .bindTooltip(
          `<div style="min-width:210px; line-height:1.42;">
            <strong style="color:#fbbf24;">#${z.puesto} · ${z.ciudad} (${z.indiceFiesta}/100)</strong><br>
            <span style="color:#fda4af; font-size:0.75rem;">${z.zona}</span><br>
            <span style="font-size:0.73rem; opacity:0.9;">Haz clic para abrir su pantalla y ver por qué está en este puesto →</span>
          </div>`,
          { className: "unipath-map-tooltip", direction: "top", offset: [0, -14] }
        )
        .on("click", () => abrirDetalleSitioFiesta(z.id))
        .addTo(state.mapaFiestaLeaflet);
    });

    setTimeout(() => state.mapaFiestaLeaflet.invalidateSize(true), 160);
  }
}

function renderPaso5() {
  const paso5El = $("paso-5");
  if (paso5El) {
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
        <strong style="color:#fef3c7; font-size:0.88rem;">Mapas de Universidad y Fiesta</strong>
      </div>
      <div class="asesoria-pills">
        <button type="button" class="asesoria-pill-btn ${state.modoMapaPaso5 === "universidades" ? "active" : ""}" id="tab-mapa-unis">
          Mapa de Universidades
        </button>
        <button type="button" class="asesoria-pill-btn ${state.modoMapaPaso5 === "fiesta" ? "active" : ""}" id="tab-mapa-fiesta">
          Mapa de Calor y Ranking de Fiesta
        </button>
      </div>
    `;
    $("btn-back-hub-paso5").onclick = () => abrirHubInicio();
    $("tab-mapa-unis").onclick = () => {
      state.modoMapaPaso5 = "universidades";
      state.sitioFiestaDetalleId = null;
      renderPaso5();
    };
    $("tab-mapa-fiesta").onclick = () => {
      state.modoMapaPaso5 = "fiesta";
      state.sitioFiestaDetalleId = null;
      renderPaso5();
    };
  }

  const vistaMapa = $("vista-solo-mapa");
  const vistaFicha = $("vista-ficha-fullscreen");
  const panelFiesta = $("panel-mapa-fiesta-unipath");

  if (state.modoMapaPaso5 === "fiesta") {
    if (vistaMapa) vistaMapa.classList.add("hidden");
    if (vistaFicha) vistaFicha.classList.add("hidden");
    renderVistaMapaFiestaPaso5();
    return;
  }

  if (panelFiesta) panelFiesta.classList.add("hidden");
  if (vistaMapa) vistaMapa.classList.remove("hidden");
  if (vistaFicha) vistaFicha.classList.add("hidden");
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
      '<div style="padding:2rem;text-align:center;color:#f87171;">No se ha podido cargar Leaflet. Revisa el script en index.html.</div>';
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
        "background:rgba(14,11,24,0.95); border: 1px solid rgba(251,191,36,0.45); border-radius: 12px; padding:0.65rem 0.9rem; color:#fef3c7; font-size:0.78rem; display:flex; flex-wrap:wrap; gap:1rem; align-items:center; box-shadow:0 10px 26px rgba(0,0,0,0.75);";
      div.innerHTML = `
        <span style="display:inline-flex; align-items:center; gap:0.45rem; font-weight:700;">
          <i style="width:20px; height:20px; border-radius:50%; background:linear-gradient(135deg,#f59e0b,#fbbf24); color:#0d0b14; border:1.5px solid #fef3c7; display:inline-flex; align-items:center; justify-content:center; font-style:normal; font-size:9px; font-weight:900; box-shadow:0 0 8px #fbbf24;">P</i>
          Universidad Pública
        </span>
        <span style="display:inline-flex; align-items:center; gap:0.45rem; font-weight:700;">
          <i style="width:20px; height:20px; border-radius:5px; background:linear-gradient(135deg,#be123c,#f43f5e); color:#fff; border:1.5px solid #ffe4e6; display:inline-flex; align-items:center; justify-content:center; font-style:normal; font-size:8px; font-weight:900; box-shadow:0 0 8px #f43f5e;">PR</i>
          Universidad Privada
        </span>
        <span id="contador-pines-mapa" style="color:#cbd5e1; font-size:0.74rem;"></span>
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
          <strong style="color:${esPub ? "#fbbf24" : "#fda4af"};">${fila.universidad.split("(")[0].trim()}</strong><br>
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
      aside [class*='step-list'], aside nav, nav > div, aside > div > div {
        height: auto !important;
        max-height: none !important;
      }
      .nav-step-item.nav-0708-clean {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 0.65rem !important;
        width: 100% !important;
        height: auto !important;
        min-height: 0 !important;
        aspect-ratio: auto !important;
        padding: 0.72rem 0.9rem !important;
        margin-top: 0.25rem !important;
        border-radius: 12px !important;
        background: transparent !important;
        border: 1px solid transparent !important;
        color: #cbd5e1 !important;
        font-size: 0.9rem !important;
        font-weight: 600 !important;
        text-align: left !important;
        cursor: pointer !important;
        box-shadow: none !important;
      }
      .nav-step-item.nav-0708-clean:hover {
        background: rgba(255, 255, 255, 0.04) !important;
        color: #fef3c7 !important;
      }
      .nav-step-item.nav-0708-clean.is-active {
        background: linear-gradient(135deg, rgba(127, 29, 29, 0.35), rgba(69, 26, 3, 0.35)) !important;
        border-color: rgba(251, 191, 36, 0.55) !important;
        color: #fef3c7 !important;
      }
      .nav-0708-tag {
        font-size: 0.72rem;
        font-weight: 600;
        padding: 0.16rem 0.52rem;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.06);
        color: #94a3b8;
        flex-shrink: 0;
      }
      @media (max-width: 768px) {
        .nav-step-item.nav-0708-clean .nav-0708-tag {
          display: none !important;
        }
      }
      #unipath-vista-0708 { padding: 1.35rem; }
      .q07-progress-track {
        width: 100%;
        height: 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        overflow: hidden;
        margin: 0.65rem 0 1.1rem;
      }
      .q07-progress-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #fbbf24, #f43f5e);
        transition: width 0.25s ease;
      }
      .q07-box {
        padding: 1.05rem 1.15rem;
        border-radius: 15px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.09);
        margin-bottom: 0.85rem;
        transition: border-color 0.18s ease;
      }
      .q07-box.answered {
        border-color: rgba(251, 191, 36, 0.32);
      }
      .q07-choice {
        display: block;
        width: 100%;
        text-align: left;
        padding: 0.72rem 0.95rem;
        margin-top: 0.48rem;
        border-radius: 11px;
        background: rgba(12, 10, 24, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #e2e8f0;
        font-size: 0.84rem;
        cursor: pointer;
        transition: all 0.16s ease;
      }
      .q07-choice:hover {
        border-color: rgba(251, 191, 36, 0.45);
        background: rgba(251, 191, 36, 0.08);
      }
      .q07-choice.selected {
        background: rgba(251, 191, 36, 0.18);
        border-color: #fbbf24;
        color: #fef3c7;
        font-weight: 700;
      }
      .metodo-top3-card {
        padding: 1.25rem;
        border-radius: 18px;
        background: linear-gradient(155deg, rgba(251, 191, 36, 0.12), rgba(16, 12, 30, 0.94));
        border: 1px solid rgba(251, 191, 36, 0.42);
        cursor: pointer;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
      }
      .metodo-top3-card:hover {
        transform: translateY(-4px);
        border-color: #fbbf24;
        box-shadow: 0 18px 36px rgba(0, 0, 0, 0.6), 0 0 22px rgba(251, 191, 36, 0.18);
      }
      .metodo-cat-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 0.85rem;
      }
      .metodo-cat-btn {
        padding: 0.5rem 0.95rem;
        border-radius: 999px;
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(15, 12, 28, 0.85);
        color: #cbd5e1;
        transition: all 0.18s ease;
      }
      .metodo-cat-btn.active {
        background: linear-gradient(135deg, rgba(251, 191, 36, 0.28), rgba(159, 18, 57, 0.36));
        border-color: #fbbf24;
        color: #fef3c7;
      }
      .music-08-grid {
        display: grid;
        grid-template-columns: 1.15fr 0.85fr;
        gap: 1.2rem;
        align-items: start;
      }
      @media (max-width: 960px) { .music-08-grid { grid-template-columns: 1fr; } }
      .rank-song-card {
        padding: 0.78rem 0.9rem;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.035);
        border: 1px solid rgba(255, 255, 255, 0.08);
        margin-bottom: 0.6rem;
        cursor: pointer;
        transition: border-color 0.15s ease, background 0.15s ease;
      }
      .rank-song-card:hover { border-color: rgba(251, 191, 36, 0.45); }
      .rank-song-card.is-selected, .rank-song-card.is-playing {
        border-color: #fbbf24;
        background: rgba(251, 191, 36, 0.11);
      }
      #mapa-calor-cancion-08 {
        width: 100% !important;
        height: 360px !important;
        min-height: 360px !important;
        border-radius: 15px;
        background: #06050c !important;
        border: 1px solid rgba(251, 191, 36, 0.35);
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
          <strong style="color:#fbbf24;">00</strong>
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
          <strong style="color:#fbbf24; font-variant-numeric:tabular-nums;">${codigo}</strong>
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

    contenedorLista.querySelectorAll(":scope > :not(.nav-0708-clean)").forEach(el => {
      el.addEventListener("click", () => {
        const st = Number(el.dataset?.step);
        if (st === 7 || st === 8) return;
        if (estadoNav0708.pasoActivo !== null) {
          estadoNav0708.pasoActivo = null;
          document
            .querySelectorAll(".nav-step-item.nav-0708-clean")
            .forEach(x => x.classList.remove("is-active"));
          const v = document.getElementById("unipath-vista-0708");
          ocultarVistasPrincipales(false);
          if (v) v.style.display = "none";
        }
      });
    });

    revisarAnchoEtiquetas0708();
  }

  function renderApartado07Html() {
    const respondidas = Object.keys(estadoNav0708.respuestas07).length;
    const totalPreg = PREGUNTAS_METODO_ESTUDIO.length;
    const pctProgreso = Math.round((respondidas / totalPreg) * 100);

    if (estadoNav0708.subvista07 === "detalle" && estadoNav0708.metodoDetalleId) {
      const m = METODOS_ESTUDIO[estadoNav0708.metodoDetalleId];
      if (!m) {
        estadoNav0708.subvista07 = "resultados";
        return renderApartado07Html();
      }
      const rankingMetodos = calcularDiagnosticoMetodoEstudio();
      const match = rankingMetodos.find(r => r.metodo.id === m.id);

      return `
        <div class="metodo-detail-screen">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.8rem; flex-wrap:wrap; margin-bottom:1.1rem;">
            <button type="button" id="btn-volver-resultados-07" class="btn btn-glass">← Volver a mi Top 3 y métodos</button>
            <span class="pill-tag">${m.etiqueta}</span>
          </div>

          <div class="glass-card" style="border-color:rgba(251,191,36,0.45); background:linear-gradient(145deg, rgba(251,191,36,0.09), rgba(14,11,26,0.96));">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; flex-wrap:wrap;">
              <div>
                <span style="font-size:0.78rem; color:#fbbf24; font-weight:700; text-transform:uppercase; letter-spacing:0.05em;">
                  ${m.rasgoMental}
                </span>
                <h2 style="margin-top:0.35rem; color:#fef3c7;">${m.nombre}</h2>
              </div>
              ${match && respondidas > 0 ? `<span class="pill-tag" style="font-size:0.85rem;">Afinidad con tu test: ${match.afinidadPct}%</span>` : ""}
            </div>

            <div class="diagnostico-box mt-1">
              <strong>¿Por qué funciona para este perfil?</strong> ${m.porQueParaTi}
            </div>

            <h4 style="color:#fbbf24; margin-top:1.1rem;">Especificaciones y fundamento científico</h4>
            <p style="font-size:0.88rem; color:#e2e8f0; line-height:1.6; margin-top:0.35rem;">
              ${m.queEs}
            </p>

            <h4 style="color:#fbbf24; margin-top:1.1rem;">Perfil ideal</h4>
            <p style="font-size:0.86rem; color:#cbd5e1; line-height:1.55; margin-top:0.3rem;">
              ${m.idealPara}
            </p>

            <h4 style="color:#fbbf24; margin-top:1.1rem;">Protocolo paso a paso para aplicarlo hoy</h4>
            <ol style="margin:0.5rem 0 0 1.25rem; color:#f8fafc; font-size:0.86rem; line-height:1.65;">
              ${m.pasos.map(paso => `<li style="margin-bottom:0.45rem;">${paso}</li>`).join("")}
            </ol>

            <div style="margin-top:1.2rem; padding:0.8rem 1rem; border-radius:12px; background:rgba(244,63,94,0.1); border:1px solid rgba(251,113,133,0.38); font-size:0.83rem; color:#ffe4e6;">
              <strong>Error habitual a evitar:</strong> ${m.evitar}
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.8rem; flex-wrap:wrap; margin-top:1.1rem;">
            <button type="button" id="btn-volver-resultados-07-bottom" class="btn btn-primary">← Volver a mi diagnóstico</button>
            <button type="button" id="btn-ir-08-desde-detalle" class="btn btn-glass">Ir a 08 · Top 10 Musical →</button>
          </div>
        </div>
      `;
    }

    if (estadoNav0708.subvista07 === "resultados") {
      const rankingMetodos = calcularDiagnosticoMetodoEstudio();
      const top3 = rankingMetodos.slice(0, 3);
      const idsTop3 = new Set(top3.map(item => item.metodo.id));

      const catInfo =
        CATEGORIAS_METODOS.find(c => c.id === estadoNav0708.categoriaCatalogoActiva) ||
        CATEGORIAS_METODOS[0];
      const restoMetodosCategoria = Object.values(METODOS_ESTUDIO).filter(
        m => m.categoria === catInfo.id && !idsTop3.has(m.id)
      );

      return `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.8rem; flex-wrap:wrap; margin-bottom:1rem;">
            <div>
              <span class="pill-tag">07 · Diagnóstico Completado (${respondidas}/${totalPreg})</span>
              <h2 style="margin-top:0.5rem;">Tu Top 3 de Métodos de Estudio</h2>
              <p class="muted-text mt-05">
                Estos son los tres métodos que mejor encajan con tu forma de pensar y retener. Haz clic en cualquiera para ver cómo aplicarlo paso a paso.
              </p>
            </div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button type="button" id="btn-volver-inicio-07r" class="btn btn-glass">← Inicio</button>
              <button type="button" id="btn-repetir-test-07" class="btn btn-glass">Volver al cuestionario</button>
            </div>
          </div>

          <div class="grid-3 mt-1">
            ${top3
              .map(
                (item, idx) => `
              <div class="metodo-top3-card" data-abrir-metodo="${item.metodo.id}">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
                    <span class="pill-tag">#${idx + 1} · Afinidad ${item.afinidadPct}%</span>
                    <span style="font-size:0.72rem; color:#fbbf24; font-weight:700;">Ver guía →</span>
                  </div>
                  <h3 style="margin-top:0.65rem; font-size:1.12rem; color:#fef3c7;">${item.metodo.nombre}</h3>
                  <p style="font-size:0.76rem; color:#fbbf24; margin-top:0.2rem;">${item.metodo.rasgoMental}</p>
                  <p class="muted-text mt-05" style="font-size:0.82rem; line-height:1.45;">
                    ${item.metodo.resumenCorto}
                  </p>
                  <div class="diagnostico-box mt-05" style="font-size:0.78rem;">
                    ${item.metodo.porQueParaTi}
                  </div>
                </div>
                <button type="button" class="btn btn-primary btn-full mt-05" data-abrir-metodo="${item.metodo.id}">
                  Abrir explicación y protocolo →
                </button>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="glass-card mt-2" style="border-color:rgba(255,255,255,0.14);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.8rem; flex-wrap:wrap; cursor:pointer;" id="toggle-catalogo-otros-07">
              <div>
                <h4 style="margin:0; color:#fef3c7;">Explorar el resto de métodos de estudio por objetivo</h4>
                <p class="muted-text" style="font-size:0.8rem; margin-top:0.2rem;">
                  Despliega este catálogo ordenado por categorías (sin repetir los 3 que ya tienes arriba).
                </p>
              </div>
              <button type="button" class="btn btn-glass">
                ${estadoNav0708.desplegableCatalogoAbierto ? "Ocultar catálogo ▲" : "Desplegar más métodos ▼"}
              </button>
            </div>

            ${
              estadoNav0708.desplegableCatalogoAbierto
                ? `
              <div style="margin-top:1rem; padding-top:1rem; border-top:1px solid rgba(255,255,255,0.08);">
                <div class="metodo-cat-tabs">
                  ${CATEGORIAS_METODOS.map(
                    cat => `
                    <button type="button" class="metodo-cat-btn ${cat.id === catInfo.id ? "active" : ""}" data-cat-metodo="${cat.id}">
                      ${cat.titulo}
                    </button>
                  `
                  ).join("")}
                </div>
                <p class="muted-text mt-05" style="font-size:0.81rem;">${catInfo.subtitulo}</p>

                <div class="grid-2 mt-1">
                  ${
                    restoMetodosCategoria.length
                      ? restoMetodosCategoria
                          .map(
                            m => `
                        <div class="glass-card spotlight-card" style="cursor:pointer;" data-abrir-metodo="${m.id}">
                          <div>
                            <span class="pill-tag-muted">${m.etiqueta}</span>
                            <h4 style="margin-top:0.45rem;">${m.nombre}</h4>
                            <p class="muted-text mt-05" style="font-size:0.82rem;">${m.resumenCorto}</p>
                          </div>
                          <button type="button" class="btn btn-glass btn-full mt-05" data-abrir-metodo="${m.id}">
                            Ver detalles del método →
                          </button>
                        </div>
                      `
                          )
                          .join("")
                      : `<div class="glass-card" style="grid-column:1/-1;"><p class="muted-text">Todos los métodos de esta categoría ya están incluidos en tu Top 3 superior.</p></div>`
                  }
                </div>
              </div>
            `
                : ""
            }
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.8rem; flex-wrap:wrap; margin-top:1.2rem;">
            <button type="button" id="btn-volver-06-desde-07" class="btn btn-glass">← Paso 06 · Sugerencias</button>
            <button type="button" id="btn-ir-08-desde-07" class="btn btn-primary">Ir al Paso 08 · Top 10 Musical →</button>
          </div>
        </div>
      `;
    }

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.8rem; flex-wrap:wrap; margin-bottom:0.8rem;">
          <button type="button" id="btn-volver-inicio-07q" class="btn btn-glass" style="padding:0.42rem 0.9rem; font-size:0.82rem;">← Volver al inicio</button>
          <span class="pill-tag">07 · Perfilado Cognitivo de Estudio</span>
        </div>

        <h2 style="margin-top:0.2rem;">Descubre tu Método de Estudio Ideal</h2>
        <p class="muted-text mt-05">
          Responde las 18 preguntas rápidas sobre cómo procesas, recuerdas y te concentras. Al terminar, pulsa el botón para ver tu Top 3 personalizado.
        </p>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.8rem; flex-wrap:wrap; margin-top:0.95rem;">
          <span style="font-size:0.84rem; color:#fef3c7; font-weight:700;">
            Progreso: ${respondidas} de ${totalPreg} preguntas respondidas (${pctProgreso}%)
          </span>
          ${
            respondidas > 0
              ? `<button type="button" id="btn-reiniciar-test-07" class="btn btn-glass" style="padding:0.35rem 0.75rem; font-size:0.78rem;">Limpiar respuestas</button>`
              : ""
          }
        </div>
        <div class="q07-progress-track">
          <div class="q07-progress-fill" style="width:${pctProgreso}%;"></div>
        </div>

        <div id="lista-preguntas-07">
          ${PREGUNTAS_METODO_ESTUDIO.map((p, idx) => {
            const sel = estadoNav0708.respuestas07[p.id];
            const contestada = typeof sel === "number";
            return `
              <div class="q07-box ${contestada ? "answered" : ""}">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.28rem;">
                  <span style="font-size:0.72rem; color:#fbbf24; font-weight:700; text-transform:uppercase; letter-spacing:0.04em;">
                    Pregunta ${idx + 1} de ${totalPreg} · ${p.dimension}
                  </span>
                  ${contestada ? '<span style="font-size:0.72rem; color:#34d399; font-weight:700;">✓ Respondida</span>' : ""}
                </div>
                <strong style="font-size:0.93rem; color:#f8fafc;">${p.pregunta}</strong>
                ${p.opciones
                  .map(
                    (op, opIdx) => `
                  <button type="button" class="q07-choice ${sel === opIdx ? "selected" : ""}" data-q07="${p.id}" data-op="${opIdx}">
                    ${op.texto}
                  </button>
                `
                  )
                  .join("")}
              </div>
            `;
          }).join("")}
        </div>

        ${
          estadoNav0708.avisoEnvio07
            ? `<div class="status-alert warn mt-1">${estadoNav0708.avisoEnvio07}</div>`
            : ""
        }

        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.8rem; flex-wrap:wrap; margin-top:1.25rem; padding-top:1rem; border-top:1px solid rgba(255,255,255,0.1);">
          <button type="button" id="btn-volver-06-desde-07" class="btn btn-glass">← Paso 06 · Sugerencias</button>
          <button type="button" id="btn-finalizar-test-07" class="btn btn-primary" style="padding:0.8rem 1.45rem; font-size:0.92rem;">
            Ver mi Top 3 de métodos de estudio →
          </button>
        </div>
      </div>
    `;
  }

  function renderApartado08Html() {
    const ranking = [...estadoNav0708.canciones].sort((a, b) => b.votos - a.votos);
    const top10 = ranking.slice(0, TOP_LIMITE);

    if (
      !estadoNav0708.cancionMapaSeleccionada ||
      !top10.some(c => c.id === estadoNav0708.cancionMapaSeleccionada.id)
    ) {
      estadoNav0708.cancionMapaSeleccionada = top10[0] || ranking[0];
    }

    const cancionActivaMapa = estadoNav0708.cancionMapaSeleccionada;
    const totalVotosTop10 = top10.reduce((acc, c) => acc + c.votos, 0);
    const zonasCancion = cancionActivaMapa ? calcularVotosPorZona(cancionActivaMapa) : [];
    const notaAnonimaDefecto = cancionActivaMapa
      ? `${formatearTextoAnonimo(cancionActivaMapa.motivo)} · ${zonasCancion[0]?.ciudad || cancionActivaMapa.provincia} (${zonasCancion[0]?.votosZona || cancionActivaMapa.votos} votos)`
      : "";

    const avisoVotoDiario = estadoNav0708.votoHoy
      ? `<div class="status-alert ok mt-05" style="font-size:0.82rem;">Voto diario registrado hoy: <strong>${estadoNav0708.votoHoy.titulo}</strong> — ${estadoNav0708.votoHoy.artista} (${estadoNav0708.votoHoy.provincia}). Mañana se desbloquea otro voto.</div>`
      : `<div class="status-alert warn mt-05" style="font-size:0.82rem;">Tienes <strong>1 voto disponible hoy</strong>. Elige provincia, escribe a qué te recuerda y vota o sube una canción.</div>`;

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.8rem; flex-wrap:wrap; margin-bottom:0.75rem;">
          <button type="button" id="btn-volver-inicio-08" class="btn btn-glass" style="padding:0.42rem 0.9rem; font-size:0.82rem;">← Volver al inicio</button>
          <span class="pill-tag">08 · Top 10 Musical · Spotify + Mapa de Votos</span>
        </div>

        <h2 style="margin-top:0.2rem;">Top 10 Canciones y Mapa de Calor por Canción</h2>
        <p class="muted-text mt-05">
          El ranking muestra únicamente las <strong>10 canciones más votadas</strong>. Haz clic en cualquier canción para escucharla y ver en el mapa qué zonas la han votado más y los comentarios anónimos.
        </p>
        ${avisoVotoDiario}

        <div class="music-08-grid mt-1">
          <div class="glass-card" style="padding:1rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
              <h4 style="margin:0;">Top 10 Más Votadas</h4>
              <span class="muted-text" style="font-size:0.78rem;">${totalVotosTop10} votos en el Top 10</span>
            </div>

            <div class="mt-05">
              ${top10
                .map((c, idx) => {
                  const pct = totalVotosTop10 > 0 ? Math.round((c.votos / totalVotosTop10) * 100) : 0;
                  const sonandoEsta = estadoNav0708.pistaActualId === c.id && estadoNav0708.reproduciendo;
                  const seleccionadaMapa = cancionActivaMapa && cancionActivaMapa.id === c.id;
                  const esMiVotoHoy = estadoNav0708.votoHoy && estadoNav0708.votoHoy.cancionId === c.id;

                  return `
                  <div class="rank-song-card ${seleccionadaMapa ? "is-selected" : ""} ${sonandoEsta ? "is-playing" : ""}" data-select-song-map="${c.id}">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                      <div style="display:flex; align-items:center; gap:0.65rem; min-width:0; flex:1;">
                        <span class="pill-tag" style="min-width:34px; text-align:center;">#${idx + 1}</span>
                        ${
                          c.portada
                            ? `<img src="${c.portada}" alt="" style="width:38px; height:38px; border-radius:8px; object-fit:cover; flex-shrink:0;">`
                            : ""
                        }
                        <div style="min-width:0;">
                          <strong style="display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${c.titulo}</strong>
                          <span class="muted-text" style="font-size:0.78rem;">${c.artista} · ${c.provincia}</span>
                        </div>
                      </div>
                      <div style="display:flex; align-items:center; gap:0.4rem;">
                        <button type="button" class="btn btn-glass" style="padding:0.32rem 0.65rem; font-size:0.75rem;" data-play-id="${c.id}">
                          ${sonandoEsta ? "Pausar" : "Escuchar"}
                        </button>
                        <button type="button" class="btn ${esMiVotoHoy ? "btn-primary" : "btn-glass"}" style="padding:0.32rem 0.72rem; font-size:0.75rem;" data-vote-id="${c.id}" ${estadoNav0708.votoHoy ? "disabled" : ""}>
                          ${esMiVotoHoy ? "Votada hoy" : `Votar (${c.votos})`}
                        </button>
                      </div>
                    </div>
                    <div style="margin-top:0.45rem; height:5px; border-radius:999px; background:rgba(255,255,255,0.08); overflow:hidden;">
                      <div style="width:${Math.max(pct, 6)}%; height:100%; background:linear-gradient(90deg, #fbbf24, #f43f5e);"></div>
                    </div>
                  </div>
                `;
                })
                .join("")}
            </div>
          </div>

          <div>
            <div class="glass-card" style="padding:1rem;">
              <span class="pill-tag">Mapa de Calor · ${cancionActivaMapa ? cancionActivaMapa.titulo : ""}</span>
              <h4 style="margin-top:0.45rem;">Dónde se vota más "${cancionActivaMapa ? cancionActivaMapa.titulo : ""}"</h4>
              <p class="muted-text mt-05" style="font-size:0.8rem;">
                Haz clic en una canción del Top 10 para ver su mapa de votos por ciudad y pulsa en cualquier zona de calor para leer el comentario anónimo.
              </p>

              <div id="nota-anonimo-zona-08" style="margin-top:0.65rem; padding:0.65rem 0.85rem; border-radius:11px; background:rgba(251,191,36,0.12); border:1px solid rgba(251,191,36,0.45); font-size:0.82rem; color:#fef3c7;">
                ${estadoNav0708.mensajeZonaClic || notaAnonimaDefecto}
              </div>

              <div id="mapa-calor-cancion-08"></div>
            </div>

            <div class="glass-card mt-1" style="padding:1rem;">
              <h4 style="margin:0;">Buscar canción (Spotify / iTunes) y votar</h4>
              <p class="muted-text mt-05" style="font-size:0.8rem;">
                Si tu canción supera en votos al #10, entra directamente en el Top 10.
              </p>

              <div class="song-form-grid">
                <div>
                  <label style="display:block; font-size:0.75rem; opacity:0.8; margin-bottom:0.25rem;">Tu provincia</label>
                  <select id="select-provincia-musica-08" ${estadoNav0708.votoHoy ? "disabled" : ""}>
                    ${PROVINCIAS_ES.map(
                      p => `<option value="${p}" ${p === estadoNav0708.provinciaAporte ? "selected" : ""}>${p}</option>`
                    ).join("")}
                  </select>
                </div>
                <div>
                  <label style="display:block; font-size:0.75rem; opacity:0.8; margin-bottom:0.25rem;">¿A qué te recuerda?</label>
                  <input type="text" id="input-motivo-musica-08" maxlength="85" placeholder="Ej. los viajes con mis amigos..." value="${estadoNav0708.motivoAporte}" ${estadoNav0708.votoHoy ? "disabled" : ""}>
                </div>
              </div>

              <div style="display:flex; gap:0.5rem; margin-top:0.65rem;">
                <input type="search" id="input-buscar-spotify-08" placeholder="Busca canción o artista..." value="${estadoNav0708.busquedaQuery}" style="flex:1;">
                <button type="button" id="btn-buscar-spotify-08" class="btn btn-primary" style="padding:0.55rem 0.95rem;">
                  ${estadoNav0708.buscando ? "Buscando..." : "Buscar"}
                </button>
              </div>

              ${
                estadoNav0708.mensajeMusica
                  ? `<p style="font-size:0.8rem; color:#fbbf24; margin-top:0.55rem;">${estadoNav0708.mensajeMusica}</p>`
                  : ""
              }

              <div class="mt-05">
                ${estadoNav0708.resultadosBuscador
                  .map(
                    (res, rIdx) => `
                  <div class="rank-song-card" style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; margin-top:0.45rem;">
                    <div style="display:flex; align-items:center; gap:0.6rem; min-width:0; flex:1;">
                      ${res.portada ? `<img src="${res.portada}" alt="" style="width:36px; height:36px; border-radius:7px;">` : ""}
                      <div style="min-width:0;">
                        <strong style="display:block; font-size:0.85rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${res.titulo}</strong>
                        <span class="muted-text" style="font-size:0.75rem;">${res.artista}</span>
                      </div>
                    </div>
                    <div style="display:flex; gap:0.4rem;">
                      ${
                        res.previewUrl
                          ? `<button type="button" class="btn btn-glass" style="padding:0.3rem 0.6rem; font-size:0.74rem;" data-play-search="${rIdx}">Oír</button>`
                          : ""
                      }
                      <button type="button" class="btn btn-primary" style="padding:0.3rem 0.7rem; font-size:0.74rem;" data-add-search="${rIdx}" ${estadoNav0708.votoHoy ? "disabled" : ""}>
                        Votar (+1)
                      </button>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>

        <div style="display:flex; justify-content:flex-start; margin-top:1.1rem;">
          <button type="button" id="btn-volver-07-desde-08" class="btn btn-glass">← Volver al Paso 07 · Método de Estudio</button>
        </div>
      </div>
    `;
  }

  async function buscarEnCatalogoMusical(query) {
    const q = query.trim();
    if (!q) return;
    estadoNav0708.buscando = true;
    estadoNav0708.mensajeMusica = "";
    renderVista0708();

    try {
      const url = `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=6&country=ES`;
      const resp = await fetch(url);
      const data = await resp.json();
      estadoNav0708.resultadosBuscador = (data.results || []).map(item => ({
        titulo: item.trackName || "Canción",
        artista: item.artistName || "Artista",
        previewUrl: item.previewUrl || "",
        portada: item.artworkUrl100 || ""
      }));
      if (!estadoNav0708.resultadosBuscador.length) {
        estadoNav0708.mensajeMusica = "No se encontraron canciones con ese nombre.";
      }
    } catch (_) {
      estadoNav0708.mensajeMusica = "No se pudo conectar con el buscador musical ahora mismo.";
    } finally {
      estadoNav0708.buscando = false;
      renderVista0708();
    }
  }

  async function reproducirCancionRanking(cancion) {
    if (estadoNav0708.pistaActualId === cancion.id && estadoNav0708.reproduciendo) {
      reproductor.pause();
      estadoNav0708.reproduciendo = false;
      renderVista0708();
      return;
    }

    let urlAudio = cancion.previewUrl;
    if (!urlAudio) {
      estadoNav0708.mensajeMusica = `Cargando audio de "${cancion.titulo}"...`;
      renderVista0708();
      try {
        const term = cancion.term || `${cancion.artista} ${cancion.titulo}`;
        const resp = await fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=1&country=ES`
        );
        const data = await resp.json();
        const hit = data.results?.[0];
        if (hit?.previewUrl) {
          cancion.previewUrl = hit.previewUrl;
          if (!cancion.portada && hit.artworkUrl100) cancion.portada = hit.artworkUrl100;
          urlAudio = hit.previewUrl;
          guardarEstado08();
        }
      } catch (_) {}
    }

    if (!urlAudio) {
      estadoNav0708.mensajeMusica = `Preview no disponible para "${cancion.titulo}".`;
      renderVista0708();
      return;
    }

    reproductor.src = urlAudio;
    reproductor.play().catch(() => {});
    estadoNav0708.pistaActualId = cancion.id;
    estadoNav0708.reproduciendo = true;
    estadoNav0708.mensajeMusica = `Sonando: ${cancion.titulo} — ${cancion.artista}`;
    renderVista0708();
  }

  reproductor.onended = () => {
    estadoNav0708.reproduciendo = false;
    renderVista0708();
  };

  function renderVista0708() {
    const vista = document.getElementById("unipath-vista-0708");
    if (!vista || estadoNav0708.pasoActivo === null) return;

    vista.innerHTML =
      estadoNav0708.pasoActivo === 7 ? renderApartado07Html() : renderApartado08Html();

    if (estadoNav0708.pasoActivo === 7) {
      const irInicio07q = document.getElementById("btn-volver-inicio-07q");
      if (irInicio07q) irInicio07q.onclick = () => abrirHubInicio();
      const irInicio07r = document.getElementById("btn-volver-inicio-07r");
      if (irInicio07r) irInicio07r.onclick = () => abrirHubInicio();

      vista.querySelectorAll("[data-q07]").forEach(btn => {
        btn.onclick = () => {
          estadoNav0708.respuestas07[btn.dataset.q07] = Number(btn.dataset.op);
          estadoNav0708.avisoEnvio07 = "";
          renderVista0708();
        };
      });

      const btnReset07 = document.getElementById("btn-reiniciar-test-07");
      if (btnReset07) {
        btnReset07.onclick = () => {
          estadoNav0708.respuestas07 = {};
          estadoNav0708.avisoEnvio07 = "";
          renderVista0708();
        };
      }

      const btnFin07 = document.getElementById("btn-finalizar-test-07");
      if (btnFin07) {
        btnFin07.onclick = () => {
          const totalRespondidas = Object.keys(estadoNav0708.respuestas07).length;
          if (totalRespondidas < PREGUNTAS_METODO_ESTUDIO.length) {
            const faltan = PREGUNTAS_METODO_ESTUDIO.length - totalRespondidas;
            estadoNav0708.avisoEnvio07 = `Te faltan ${faltan} pregunta${faltan === 1 ? "" : "s"} por responder para generar tu diagnóstico preciso.`;
            renderVista0708();
            return;
          }
          estadoNav0708.subvista07 = "resultados";
          estadoNav0708.metodoDetalleId = null;
          renderVista0708();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      }

      vista.querySelectorAll("[data-abrir-metodo]").forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          estadoNav0708.metodoDetalleId = el.dataset.abrirMetodo;
          estadoNav0708.subvista07 = "detalle";
          renderVista0708();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      });

      const volverResTop = document.getElementById("btn-volver-resultados-07");
      const volverResBot = document.getElementById("btn-volver-resultados-07-bottom");
      [volverResTop, volverResBot].forEach(btn => {
        if (btn) {
          btn.onclick = () => {
            estadoNav0708.subvista07 = "resultados";
            estadoNav0708.metodoDetalleId = null;
            renderVista0708();
            window.scrollTo({ top: 0, behavior: "smooth" });
          };
        }
      });

      const btnRepetir = document.getElementById("btn-repetir-test-07");
      if (btnRepetir) {
        btnRepetir.onclick = () => {
          estadoNav0708.subvista07 = "cuestionario";
          renderVista0708();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      }

      const toggleCat = document.getElementById("toggle-catalogo-otros-07");
      if (toggleCat) {
        toggleCat.onclick = () => {
          estadoNav0708.desplegableCatalogoAbierto = !estadoNav0708.desplegableCatalogoAbierto;
          renderVista0708();
        };
      }

      vista.querySelectorAll("[data-cat-metodo]").forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          estadoNav0708.categoriaCatalogoActiva = btn.dataset.catMetodo;
          renderVista0708();
        };
      });

      const btnIr08 = document.getElementById("btn-ir-08-desde-07");
      if (btnIr08) btnIr08.onclick = () => activarPasoPropio(8);
      const btnIr08Det = document.getElementById("btn-ir-08-desde-detalle");
      if (btnIr08Det) btnIr08Det.onclick = () => activarPasoPropio(8);

      const btnVolver06 = document.getElementById("btn-volver-06-desde-07");
      if (btnVolver06) {
        btnVolver06.onclick = () => {
          estadoNav0708.pasoActivo = null;
          ocultarVistasPrincipales(false);
          vista.style.display = "none";
          if (typeof irAPaso === "function") irAPaso(6, true);
        };
      }
      return;
    }

    // EVENTOS DEL PASO 08
    const btnInicio08 = document.getElementById("btn-volver-inicio-08");
    if (btnInicio08) btnInicio08.onclick = () => abrirHubInicio();

    if (estadoNav0708.cancionMapaSeleccionada) {
      montarMapaVotacionesCancion(estadoNav0708.cancionMapaSeleccionada);
    }

    vista.querySelectorAll("[data-select-song-map]").forEach(card => {
      card.onclick = e => {
        if (e.target.closest("button")) return;
        const cancion = estadoNav0708.canciones.find(x => x.id === card.dataset.selectSongMap);
        if (cancion) {
          estadoNav0708.cancionMapaSeleccionada = cancion;
          estadoNav0708.mensajeZonaClic = "";
          renderVista0708();
        }
      };
    });

    vista.querySelectorAll("[data-play-id]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const cancion = estadoNav0708.canciones.find(x => x.id === btn.dataset.playId);
        if (cancion) {
          estadoNav0708.cancionMapaSeleccionada = cancion;
          reproducirCancionRanking(cancion);
        }
      };
    });

    vista.querySelectorAll("[data-vote-id]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        if (estadoNav0708.votoHoy) return;
        const cancion = estadoNav0708.canciones.find(x => x.id === btn.dataset.voteId);
        if (!cancion) return;
        const prov =
          document.getElementById("select-provincia-musica-08")?.value ||
          estadoNav0708.provinciaAporte;
        const mot = document.getElementById("input-motivo-musica-08")?.value.trim();

        cancion.votos += 1;
        cancion.provincia = prov;
        if (mot) cancion.motivo = mot;

        estadoNav0708.votoHoy = {
          fecha: obtenerFechaHoyClave(),
          cancionId: cancion.id,
          titulo: cancion.titulo,
          artista: cancion.artista,
          provincia: prov,
          motivo: cancion.motivo
        };
        estadoNav0708.cancionMapaSeleccionada = cancion;
        estadoNav0708.mensajeZonaClic = `${formatearTextoAnonimo(cancion.motivo)} · ${prov}`;
        guardarEstado08();
        renderVista0708();
      };
    });

    const selProv = document.getElementById("select-provincia-musica-08");
    if (selProv) {
      selProv.onchange = () => {
        estadoNav0708.provinciaAporte = selProv.value;
      };
    }

    const inpMot = document.getElementById("input-motivo-musica-08");
    if (inpMot) {
      inpMot.oninput = () => {
        estadoNav0708.motivoAporte = inpMot.value;
      };
    }

    const inpBusq = document.getElementById("input-buscar-spotify-08");
    const btnBusq = document.getElementById("btn-buscar-spotify-08");
    if (inpBusq) {
      inpBusq.oninput = () => {
        estadoNav0708.busquedaQuery = inpBusq.value;
      };
      inpBusq.onkeydown = e => {
        if (e.key === "Enter") buscarEnCatalogoMusical(inpBusq.value);
      };
    }
    if (btnBusq && inpBusq) {
      btnBusq.onclick = () => buscarEnCatalogoMusical(inpBusq.value);
    }

    vista.querySelectorAll("[data-play-search]").forEach(btn => {
      btn.onclick = () => {
        const res = estadoNav0708.resultadosBuscador[Number(btn.dataset.playSearch)];
        if (!res?.previewUrl) return;
        reproductor.src = res.previewUrl;
        reproductor.play().catch(() => {});
        estadoNav0708.pistaActualId = null;
        estadoNav0708.reproduciendo = true;
        estadoNav0708.mensajeMusica = `Preview: ${res.titulo} — ${res.artista}`;
        renderVista0708();
      };
    });

    vista.querySelectorAll("[data-add-search]").forEach(btn => {
      btn.onclick = () => {
        if (estadoNav0708.votoHoy) return;
        const res = estadoNav0708.resultadosBuscador[Number(btn.dataset.addSearch)];
        if (!res) return;
        const prov =
          document.getElementById("select-provincia-musica-08")?.value ||
          estadoNav0708.provinciaAporte;
        const mot =
          document.getElementById("input-motivo-musica-08")?.value.trim() ||
          "buenos momentos con su gente";

        let objetivo = estadoNav0708.canciones.find(
          c =>
            c.titulo.toLowerCase() === res.titulo.toLowerCase() &&
            c.artista.toLowerCase() === res.artista.toLowerCase()
        );

        if (objetivo) {
          objetivo.votos += 1;
          objetivo.provincia = prov;
          objetivo.motivo = mot;
          if (res.previewUrl) objetivo.previewUrl = res.previewUrl;
          if (res.portada) objetivo.portada = res.portada;
        } else {
          objetivo = {
            id: "u_" + Date.now(),
            titulo: res.titulo,
            artista: res.artista,
            provincia: prov,
            motivo: mot,
            votos: 1,
            previewUrl: res.previewUrl,
            portada: res.portada,
            term: `${res.artista} ${res.titulo}`
          };
          estadoNav0708.canciones.push(objetivo);
        }

        estadoNav0708.votoHoy = {
          fecha: obtenerFechaHoyClave(),
          cancionId: objetivo.id,
          titulo: objetivo.titulo,
          artista: objetivo.artista,
          provincia: prov,
          motivo: mot
        };
        estadoNav0708.cancionMapaSeleccionada = objetivo;
        estadoNav0708.mensajeZonaClic = `${formatearTextoAnonimo(mot)} · ${prov}`;
        guardarEstado08();
        renderVista0708();
      };
    });

    const btnVolver07 = document.getElementById("btn-volver-07-desde-08");
    if (btnVolver07) btnVolver07.onclick = () => activarPasoPropio(7);
  }

  let obsTimer = null;
  const observer = new MutationObserver(() => {
    clearTimeout(obsTimer);
    obsTimer = setTimeout(insertarEnMenuLateral, 100);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      insertarEnMenuLateral();
      observer.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    insertarEnMenuLateral();
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
