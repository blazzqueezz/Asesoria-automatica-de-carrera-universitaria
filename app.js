// ==========================================================================
// INYECCIÓN DE ESTILOS PROFESIONALES (ASESORÍA + AUTOCOMPLETADO + MAPA)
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
            height: 5px;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.08);
            overflow: hidden;
        }
        .criterio-fill {
            height: 100%;
            border-radius: 999px;
            background: linear-gradient(90deg, #fbbf24, #f43f5e);
        }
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
        #mapa-leaflet {
            width: 100% !important;
            height: 510px !important;
            min-height: 510px !important;
            background: #090811 !important;
            border-radius: 14px;
            position: relative;
            z-index: 1;
        }
        .leaflet-container { background: #090811 !important; }
        .leaflet-tile-pane img { max-width: none !important; }

        /* PINES DISTINTIVOS DE UNIVERSIDAD PÚBLICA VS PRIVADA */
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
        label: "⚖️ Equilibrado",
        desc: "Evalúa tu viabilidad real frente al corte de Universidad Pública, encaje con tus optativas y salida profesional."
    },
    segura: {
        label: "🛡️ Entrada Segura",
        desc: "Ordena primero los grados de Universidad Pública donde tu nota entra hoy con margen positivo."
    },
    ambicion: {
        label: "🚀 Máxima Ambición",
        desc: "Prioriza grados de Universidad Pública de alta exigencia donde tus asignaturas ponderan ×0.2."
    },
    empleabilidad: {
        label: "💼 Alta Empleabilidad",
        desc: "Prioriza carreras con máxima inserción laboral viables en Universidad Pública."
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

const CLAVE_ESTADO_LS = "unipath-estado-v15";
const CLAVE_FAV_LS = "unipath-favoritos-v15";

const state = {
    pasoActual: 1,
    pasoMaximoDesbloqueado: 1,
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
    marcadoresLayer: null
};

const $ = id => document.getElementById(id);

const normalizarTexto = txt =>
    String(txt || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

const esUniversidadPublica = tipo => normalizarTexto(tipo).includes("public");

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
        state.modalidad = modUrl;
        state.pasoMaximoDesbloqueado = 4;
        if (!isNaN(nmbUrl) && nmbUrl >= 5 && nmbUrl <= 10) {
            state.nmb = nmbUrl;
            Object.keys(state.notasB1Comunes).forEach(k => state.notasB1Comunes[k] = nmbUrl);
            state.notaTroncalB1 = nmbUrl;
            state.eleccionesB1.forEach(e => e.nota = nmbUrl);
        }
        if (gradoUrl) state.gradoElegido = gradoUrl;
        setTimeout(() => irAPaso(4), 150);
        return;
    }

    try {
        const guardado = JSON.parse(localStorage.getItem(CLAVE_ESTADO_LS));
        const bar = $("banner-sesion-guardada");
        if (bar && guardado && guardado.modalidad && MODALIDADES[guardado.modalidad]) {
            bar.classList.remove("hidden");
            bar.innerHTML = `
                <span>📂 Tienes un expediente guardado de <strong>${guardado.modalidad}</strong> (NMB: <strong>${Number(guardado.nmb || 8).toFixed(3)}</strong>).</span>
                <button type="button" class="btn btn-primary" id="btn-restaurar-sesion" style="padding:0.42rem 0.9rem;font-size:0.8rem;">Continuar donde lo dejé →</button>
            `;
            const btnRest = $("btn-restaurar-sesion");
            if (btnRest) {
                btnRest.onclick = () => {
                    Object.assign(state, guardado);
                    bar.classList.add("hidden");
                    const pasoDestino = Math.min(4, Math.max(2, state.pasoMaximoDesbloqueado || 2));
                    irAPaso(pasoDestino);
                };
            }
        }
    } catch {}
}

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
        videoEl.onerror = () => { videoEl.style.display = "none"; };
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
        try { localStorage.removeItem(CLAVE_ESTADO_LS); } catch {}
        window.history.replaceState({}, "", window.location.pathname);
        window.location.reload();
    };
}

// ==========================================================================
// 3. NAVEGACIÓN Y PANEL LATERAL VERTICAL
// ==========================================================================
function irAPaso(nuevoPaso) {
    const direccion = nuevoPaso >= state.pasoActual ? "anim-next" : "anim-prev";
    state.pasoActual = nuevoPaso;
    if (nuevoPaso > state.pasoMaximoDesbloqueado && nuevoPaso < 6) {
        state.pasoMaximoDesbloqueado = nuevoPaso;
    }
    guardarProgresoLocal();

    window.scrollTo({ top: 0, behavior: "smooth" });
    if (dock) dock.classList.remove("open");

    const navLabel = $("nav-current-label");
    if (navLabel) navLabel.textContent = `Paso 0${nuevoPaso} de 06`;

    document.querySelectorAll(".nav-drop-item").forEach(btn => {
        const p = parseInt(btn.dataset.step, 10);
        const stateTag = btn.querySelector(".step-state");
        btn.classList.remove("active", "done");

        if (p === nuevoPaso) {
            btn.disabled = false;
            btn.classList.add("active");
            if (stateTag) stateTag.textContent = "Actual";
            btn.onclick = () => {};
        } else if (p === 6) {
            btn.disabled = false;
            btn.classList.add("done");
            if (stateTag) stateTag.textContent = "Abierto";
            btn.onclick = () => irAPaso(6);
        } else if (p <= state.pasoMaximoDesbloqueado) {
            btn.disabled = false;
            btn.classList.add("done");
            if (stateTag) stateTag.textContent = "Listo";
            btn.onclick = () => irAPaso(p);
        } else {
            btn.disabled = true;
            btn.onclick = null;
            if (stateTag) stateTag.textContent = "Bloqueado";
        }
    });

    document.querySelectorAll(".slide-panel").forEach(sec => {
        sec.classList.remove("active", "anim-next", "anim-prev");
    });

    const panelDestino = $(`paso-${nuevoPaso}`);
    if (!panelDestino) return;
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
            lanzarTransicionModalidad(nombre, () => irAPaso(2));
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
            irAPaso(3);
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
            <div style="display:flex;gap:0.75rem;align-items:center;flex-wrap:wrap;">
                <input type="search" id="input-busq-provincia" placeholder="🔍 Filtrar provincia o universidad (ej. Bizkaia, Madrid, Granada...)"
                    style="flex:1;min-width:240px;">
                <span id="contador-provincias" class="muted-text" style="font-size:0.85rem;"></span>
            </div>
        `;
        grid.parentNode.insertBefore(barraBusqProv, grid);
    }

    const provincias = [...new Set(datos.map(d => d.provincia))].sort((a, b) => a.localeCompare(b, "es"));
    const inputBusq = $("input-busq-provincia");
    const contadorProv = $("contador-provincias");

    const pintarProvincias = () => {
        const q = normalizarTexto(inputBusq ? inputBusq.value : "");
        grid.innerHTML = "";
        const filtradas = provincias.filter(prov => {
            if (!q) return true;
            if (normalizarTexto(prov).includes(q)) return true;
            return datos.some(d => d.provincia === prov && normalizarTexto(d.universidad).includes(q));
        });

        if (contadorProv) contadorProv.textContent = `${filtradas.length} de ${provincias.length} provincias`;

        filtradas.forEach(prov => {
            const filasProv = datos.filter(d => d.provincia === prov);
            const unis = [...new Set(filasProv.map(d => d.universidad.split("(")[0].trim()))].slice(0, 2).join(", ");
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
                irAPaso(3);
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
        bannerNmb.innerHTML = `Nota Media de Bachillerato (NMB): <strong>${state.nmb.toFixed(3)} / 10</strong> — Aporta <strong>${(state.nmb * 0.6).toFixed(3)} puntos</strong> directos sobre 14.`;
    }
    guardarProgresoLocal();
}

function renderPaso3() {
    if (!state.modalidad || !MODALIDADES[state.modalidad]) state.modalidad = "Ciencias y Tecnología";
    const infoMod = MODALIDADES[state.modalidad];
    const titExp = $("titulo-expediente");
    const subDest = $("subtitulo-destino");
    if (titExp) titExp.textContent = `Expediente de Bachillerato · ${state.modalidad}`;
    if (subDest) subDest.textContent = `Destino seleccionado: ${state.destino === "Todas" ? "Toda España" : state.destino}`;

    const opcionesDisponibles = infoMod.opcionesB1;
    if (!opcionesDisponibles.includes(state.eleccionesB1[0]?.asig)) {
        state.eleccionesB1[0] = { asig: opcionesDisponibles[0], nota: state.eleccionesB1[0]?.nota || 8.0 };
    }
    if (!opcionesDisponibles.includes(state.eleccionesB1[1]?.asig) || state.eleccionesB1[1].asig === state.eleccionesB1[0].asig) {
        const segunda = opcionesDisponibles.find(o => o !== state.eleccionesB1[0].asig) || opcionesDisponibles[1];
        state.eleccionesB1[1] = { asig: segunda, nota: state.eleccionesB1[1]?.nota || 8.0 };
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
            row.querySelector("input").onchange = e => { e.target.value = state.notasB1Comunes[asig]; };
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
        rowTroncal.querySelector("input").onchange = e => { e.target.value = state.notaTroncalB1; };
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
            numEl.onchange = e => { e.target.value = state.eleccionesB1[idx].nota; };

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
            row.querySelector("input").onchange = e => { e.target.value = state.notasB2[asig]; };
            contB2.appendChild(row);
        });
    }

    actualizarNMB();

    const btnPond = $("btn-a-ponderaciones");
    if (btnPond) {
        btnPond.onclick = () => {
            state.verCatalogo = false;
            irAPaso(4);
        };
    }
}

// ==========================================================================
// CÁLCULO DE ADMISIÓN Y VIABILIDAD ESTRICTAMENTE EN UNIVERSIDAD PÚBLICA
// ==========================================================================
function ponderacionesDe(grado, provincia) {
    const listaPonds = window.DATOS_PONDERACIONES || [];
    if (!listaPonds.length) return {};
    let ponds = listaPonds.filter(p => p.grado === grado && p.provincia === provincia);
    if (!ponds.length) ponds = listaPonds.filter(p => p.grado === grado);
    return Object.fromEntries(ponds.map(p => [p.asignatura, p.ponderacion]));
}

function seleccionarMejorSede(lista) {
    const conNotaReal = lista.filter(d => d.nota_oficial !== false && d.nota_corte > 5.0);
    const pool = conNotaReal.length ? conNotaReal : lista;
    return [...pool].sort((a, b) => b.nota_corte - a.nota_corte)[0];
}

function obtenerSedePublicaReferencia(nombreGrado, provinciaPreferida) {
    const todos = window.DATOS_CORTES || [];
    const filasGrado = todos.filter(d => d.grado === nombreGrado);
    const todasPublicas = filasGrado.filter(d => esUniversidadPublica(d.tipo_universidad));

    if (todasPublicas.length > 0) {
        const publicasEnProv = provinciaPreferida && provinciaPreferida !== "Todas"
            ? todasPublicas.filter(d => d.provincia === provinciaPreferida)
            : [];

        if (publicasEnProv.length > 0) {
            const elegida = seleccionarMejorSede(publicasEnProv);
            return { ...elegida, tienePublica: true, publicaEnDestino: true };
        }

        const elegidaNac = seleccionarMejorSede(todasPublicas);
        return { ...elegidaNac, tienePublica: true, publicaEnDestino: provinciaPreferida === "Todas" };
    }

    const fallbackPriv = seleccionarMejorSede(filasGrado);
    return { ...fallbackPriv, tienePublica: false, publicaEnDestino: false };
}

const aporte = (nota, factor) => (nota >= 5 ? nota * factor : 0);
const sumaDosMejores = lista => [...lista].sort((a, b) => b - a).slice(0, 2).reduce((a, b) => a + b, 0);

function evaluarAdmision(pondDict) {
    if (!state.modalidad || !MODALIDADES[state.modalidad]) state.modalidad = "Ciencias y Tecnología";
    const troncal = MODALIDADES[state.modalidad].troncal;
    const obligatorias = ["Lengua Castellana II", "Euskera y Literatura II", "Historia de España", "Inglés II", troncal];
    obligatorias.forEach(a => {
        if (state.notasObligatorias[a] === undefined) state.notasObligatorias[a] = state.notasB2[a] ?? 7.5;
    });
    const mediaGen = obligatorias.reduce((acc, a) => acc + state.notasObligatorias[a], 0) / obligatorias.length;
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
    const notaConLibres = x => notaAcceso + sumaDosMejores([...fijos, ...libres.map(f => aporte(x, f))]);
    return {
        mediaGen, ptsBach, ptsOblig, ptsOpt, notaAcceso, tieneAcceso, libres, notaConLibres,
        notaActual: notaAcceso + ptsOpt,
        notaTecho: notaConLibres(10)
    };
}

function calcularNotaSimuladaGrado(pondDict) {
    const infoMod = MODALIDADES[state.modalidad] || MODALIDADES["Ciencias y Tecnología"];
    const troncal = infoMod.troncal;
    const obligatorias = ["Lengua Castellana II", "Euskera y Literatura II", "Historia de España", "Inglés II", troncal];
    const mediaGen = obligatorias.reduce((acc, a) => acc + (state.notasObligatorias[a] ?? state.notasB2[a] ?? 7.5), 0) / obligatorias.length;
    const notaAcceso = state.nmb * 0.6 + mediaGen * 0.4;

    const asignaturasB1Elegidas = state.eleccionesB1.map(e => e.asig);
    const materiasContinuadas = new Set();
    asignaturasB1Elegidas.forEach(b1 => {
        (CONTINUIDAD_B1_B2[b1] || []).forEach(b2 => materiasContinuadas.add(b2));
    });

    const aportes = Object.entries(pondDict).map(([asig, factor]) => {
        let notaEfectiva = 0;
        const cfgVol = state.optativasFijadas[asig];
        if (cfgVol && cfgVol.fijada) {
            notaEfectiva = cfgVol.nota;
        } else if (asig === troncal && state.notasObligatorias[troncal] !== undefined) {
            notaEfectiva = state.notasObligatorias[troncal];
        } else if (state.notasB2[asig] !== undefined) {
            notaEfectiva = state.notasB2[asig];
        }
        const pts = notaEfectiva >= 5 ? notaEfectiva * factor : 0;
        const vieneDeBatxi1 = materiasContinuadas.has(asig) || asig === troncal;
        return { asig, factor, notaEfectiva, pts, vieneDeBatxi1 };
    }).sort((a, b) => b.pts - a.pts);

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

    const dispDestino = state.destino === "Todas"
        ? datos
        : datos.filter(d => d.provincia === state.destino);
    const basePool = dispDestino.length ? dispDestino : datos;
    const gradosUnicos = [...new Set(basePool.map(d => d.grado))];

    const evaluados = [];
    gradosUnicos.forEach(nombreGrado => {
        const fila = obtenerSedePublicaReferencia(nombreGrado, state.destino);
        if (!fila) return;

        const esPublica = fila.tienePublica;
        const pondDict = ponderacionesDe(fila.grado, fila.provincia);
        const sim = calcularNotaSimuladaGrado(pondDict);
        const margen = sim.notaTotal - fila.nota_corte;

        const scoreAdmision = esPublica
            ? Math.max(10, Math.min(100, Math.round(78 + margen * 32)))
            : 25;

        const sumaFactoresTop2 = sim.top2.reduce((acc, it) => acc + it.factor, 0);
        const bonusContinuidadB1 = sim.top2.filter(it => it.vieneDeBatxi1).length * 8;
        const afinidadRama = infoMod.ramasAfines.includes(fila.rama) ? 16 : 0;
        const scoreEncaje = Math.min(100, Math.round((sumaFactoresTop2 / 0.4) * 68 + bonusContinuidadB1 + afinidadRama));

        const nombreNorm = normalizarTexto(fila.grado);
        const matchAltaEmpleo = PALABRAS_ALTA_EMPLEABILIDAD.some(p => nombreNorm.includes(p));
        let scoreEmpleo = 68;
        if (fila.rama === "Ingeniería y Arquitectura" || fila.rama === "Ciencias de la Salud") scoreEmpleo = 90;
        else if (fila.rama === "Ciencias" || fila.rama === "Ciencias Sociales y Jurídicas") scoreEmpleo = 80;
        if (matchAltaEmpleo) scoreEmpleo = Math.min(100, scoreEmpleo + 10);

        const penalizacionSinPublica = esPublica ? 1 : 0.45;
        let indiceGlobal = 0;
        if (estrategia === "segura") {
            const bonusColchon = margen >= 0 ? Math.min(25, margen * 12) : margen * 25;
            indiceGlobal = Math.round((scoreAdmision * 0.65 + scoreEncaje * 0.25 + scoreEmpleo * 0.10 + bonusColchon * 0.3) * penalizacionSinPublica);
        } else if (estrategia === "ambicion") {
            const factorExigencia = Math.min(100, Math.round((fila.nota_corte / 14) * 100));
            const viabilidadMinima = margen >= -0.8 ? 1 : 0.65;
            indiceGlobal = Math.round((scoreEncaje * 0.45 + factorExigencia * 0.35 + scoreAdmision * 0.20) * viabilidadMinima * penalizacionSinPublica);
        } else if (estrategia === "empleabilidad") {
            const viabilidadFactor = margen >= -0.6 ? 1 : 0.72;
            indiceGlobal = Math.round((scoreEmpleo * 0.55 + scoreEncaje * 0.25 + scoreAdmision * 0.20) * viabilidadFactor * penalizacionSinPublica);
        } else {
            indiceGlobal = Math.round((scoreAdmision * 0.45 + scoreEncaje * 0.32 + scoreEmpleo * 0.23) * penalizacionSinPublica);
        }

        indiceGlobal = Math.max(15, Math.min(99, indiceGlobal));

        let veredictoClase = "verdict-warn";
        let veredictoTexto = "🟡 Zona de Corte (Pública)";
        if (!esPublica) {
            veredictoClase = "verdict-priv";
            veredictoTexto = "🏛️ Solo Univ. Privada";
        } else if (margen >= 0.40) {
            veredictoClase = "verdict-ok";
            veredictoTexto = "🟢 Viable en Pública";
        } else if (margen < -0.35) {
            veredictoClase = "verdict-risk";
            veredictoTexto = "🔴 Difícil en Pública";
        }

        const asigClave = sim.top2.map(a => `${a.asig} (×${a.factor})`).join(" + ") || "Sin ponderación directa";
        const origenB1 = sim.top2.some(a => a.vieneDeBatxi1) ? " · Alineado con tu 1º Batxi" : "";
        const uniCorta = fila.universidad.split("(")[0].trim();
        const avisoFueraProv = (esPublica && !fila.publicaEnDestino && state.destino !== "Todas")
            ? ` (en ${state.destino} solo hay privada; ref. pública en <strong>${fila.provincia}</strong>)`
            : "";

        let diagnostico = "";
        if (!esPublica) {
            diagnostico = `Este grado <strong>no se imparte en Universidad Pública</strong> en España; solo está disponible en privada (${uniCorta}).`;
        } else if (margen >= 0.40) {
            diagnostico = `Viable en pública (<strong>${uniCorta}</strong>${avisoFueraProv}): tienes <strong>+${margen.toFixed(2)} pts</strong> de margen (${sim.notaTotal.toFixed(2)} vs ${fila.nota_corte.toFixed(2)}). Clave: <strong>${asigClave}</strong>${origenB1}.`;
        } else if (margen >= -0.35) {
            diagnostico = `Al límite en pública (<strong>${uniCorta}</strong>${avisoFueraProv}: ${margen >= 0 ? "+" : ""}${margen.toFixed(2)} pts). Subir en <strong>${asigClave}</strong> te asegura plaza${origenB1}.`;
        } else {
            diagnostico = `Te faltan <strong>${Math.abs(margen).toFixed(2)} pts</strong> para el corte público de <strong>${uniCorta}</strong> (${fila.nota_corte.toFixed(2)})${avisoFueraProv}. Exprime <strong>${asigClave}</strong>.`;
        }

        evaluados.push({
            grado: fila.grado,
            provincia: fila.provincia,
            universidad: fila.universidad,
            rama: fila.rama,
            esPublica,
            nota_corte: fila.nota_corte,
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
    }, 180);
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

    const estActual = ESTRATEGIAS_ASESORIA[state.estrategiaAsesoria] || ESTRATEGIAS_ASESORIA.equilibrado;
    const resumenBatxi1 = state.eleccionesB1.map(e => e.asig).filter(Boolean).join(" + ");
    toolbar.innerHTML = `
        <div style="max-width:540px;">
            <strong style="font-size:0.88rem;color:#fef3c7;">🎯 Viabilidad calculada sobre Universidad Pública · 1º Batxi: ${resumenBatxi1}</strong>
            <p class="muted-text" style="font-size:0.78rem;margin-top:0.2rem;">${estActual.desc}</p>
        </div>
        <div class="asesoria-pills">
            ${Object.entries(ESTRATEGIAS_ASESORIA).map(([key, cfg]) => `
                <button type="button" class="asesoria-pill-btn ${state.estrategiaAsesoria === key ? "active" : ""}" data-est="${key}">
                    ${cfg.label}
                </button>
            `).join("")}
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
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                    <span class="pill-tag">#${i + 1} · Índice ${item.indiceGlobal}/100</span>
                    <span class="verdict-badge ${item.veredictoClase}">${item.veredictoTexto}</span>
                </div>
                <h4 style="margin-top:0.55rem;">${item.grado}</h4>
                <p class="muted-text" style="font-size:0.78rem;margin-top:0.25rem;">
                    ${numCampus} campus · ${etiquetaCorte}: <strong>${item.nota_corte.toFixed(2)}</strong> · Tu nota: <strong>${item.notaProyectada.toFixed(2)}</strong>
                </p>

                <div class="criterio-mini-grid">
                    <div class="criterio-row">
                        <div class="criterio-row-top"><span>Viabilidad en Pública</span><strong>${item.scoreAdmision}%</strong></div>
                        <div class="criterio-track"><div class="criterio-fill" style="width:${item.scoreAdmision}%;"></div></div>
                    </div>
                    <div class="criterio-row">
                        <div class="criterio-row-top"><span>Encaje Batxi + Ponderaciones</span><strong>${item.scoreEncaje}%</strong></div>
                        <div class="criterio-track"><div class="criterio-fill" style="width:${item.scoreEncaje}%;"></div></div>
                    </div>
                    <div class="criterio-row">
                        <div class="criterio-row-top"><span>Empleabilidad y proyección</span><strong>${item.scoreEmpleo}%</strong></div>
                        <div class="criterio-track"><div class="criterio-fill" style="width:${item.scoreEmpleo}%;"></div></div>
                    </div>
                </div>

                <div class="diagnostico-box">${item.diagnostico}</div>
            </div>
            <button class="btn ${esActivo ? "btn-primary" : "btn-glass"} btn-full">
                ${esActivo ? "✓ Simulando este grado" : "Simular este grado →"}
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
            ${state.verCatalogo ? "Ocultar buscador" : "🔍 Buscar grado"}
        </button>
    `;
    cardResto.querySelector("button").onclick = () => {
        state.verCatalogo = !state.verCatalogo;
        renderCatalogoRamas();
        const b = cardResto.querySelector("button");
        b.textContent = state.verCatalogo ? "Ocultar buscador" : "🔍 Buscar grado";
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
            btnShare.textContent = "✓ Enlace copiado al portapapeles";
            setTimeout(() => { btnShare.textContent = "🔗 Copiar enlace con mi simulación"; }, 2800);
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
            if (!mapaGrados.has(d.grado)) {
                mapaGrados.set(d.grado, {
                    grado: d.grado,
                    rama: d.rama,
                    corteRef: d.nota_corte,
                    tienePublica: esPub,
                    campus: 1
                });
            } else {
                const prev = mapaGrados.get(d.grado);
                if (esPub && !prev.tienePublica) {
                    prev.corteRef = d.nota_corte;
                    prev.tienePublica = true;
                } else if (esPub === prev.tienePublica) {
                    prev.corteRef = Math.min(prev.corteRef, d.nota_corte);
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

        dropdown.innerHTML = sugerencias.map(s => `
            <div class="autocomplete-item" data-grado="${s.grado.replace(/"/g, "&quot;")}">
                <div>
                    <strong>${s.grado}</strong>
                    <div style="font-size:0.7rem;color:#94a3b8;">${s.rama} · ${s.campus} campus</div>
                </div>
                <span class="autocomplete-meta">${s.tienePublica ? "Pública" : "Solo Privada"} desde ${s.corteRef.toFixed(2)}</span>
            </div>
        `).join("");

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
    const ramas = ["Todas", ...new Set(datos.map(d => d.rama))].sort((a, b) => (a === "Todas" ? -1 : b === "Todas" ? 1 : a.localeCompare(b, "es")));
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
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:0.85rem;align-items:end;">
                <div style="grid-column:span 2;min-width:240px;">
                    <label style="display:block;font-size:0.8rem;opacity:0.8;margin-bottom:0.35rem;">Escribe para ver sugerencias de grados oficiales</label>
                    <input type="search" id="input-busqueda-grado" autocomplete="off" placeholder="🔍 Empieza a escribir (ej. Medi, Infor, Biot, ADE...)">
                </div>
                <div>
                    <label style="display:block;font-size:0.8rem;opacity:0.8;margin-bottom:0.35rem;">Tipo de universidad</label>
                    <select id="filtro-tipo-catalogo">
                        <option value="Todas">Pública y Privada</option>
                        <option value="Pública">Solo Pública</option>
                        <option value="Privada">Solo Privada</option>
                    </select>
                </div>
                <div>
                    <label style="display:block;font-size:0.8rem;opacity:0.8;margin-bottom:0.35rem;">
                        Nota de corte máx: <strong id="lbl-corte-max-catalogo">14.00</strong>
                    </label>
                    <input type="range" id="filtro-corte-catalogo" min="5" max="14" step="0.25" value="14">
                </div>
                <div>
                    <label style="display:block;font-size:0.8rem;opacity:0.8;margin-bottom:0.35rem;">Ámbito geográfico</label>
                    <select id="filtro-destino-catalogo">
                        <option value="destino">Mi destino (${state.destino === "Todas" ? "Toda España" : state.destino})</option>
                        <option value="espana">Toda España</option>
                    </select>
                </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.8rem;flex-wrap:wrap;gap:0.5rem;">
                <span id="resumen-resultados-catalogo" class="muted-text" style="font-size:0.85rem;"></span>
                <button type="button" id="btn-limpiar-filtros-catalogo" class="btn btn-glass" style="padding:0.35rem 0.75rem;font-size:0.8rem;">Limpiar filtros</button>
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
        if (d.nota_corte > state.filtroCorteMaxCatalogo) return false;
        if (q) {
            const matchGrado = normalizarTexto(d.grado).includes(q);
            const matchUni = normalizarTexto(d.universidad).includes(q);
            const matchProv = normalizarTexto(d.provincia).includes(q);
            if (!matchGrado && !matchUni && !matchProv) return false;
        }
        return true;
    });

    const gradosUnicos = [...new Set(filasFiltradas.map(d => d.grado))].sort((a, b) => a.localeCompare(b, "es"));
    const LIMITE_RENDER = 60;
    const visibles = gradosUnicos.slice(0, LIMITE_RENDER);

    if (resumenEl) {
        resumenEl.textContent = gradosUnicos.length > LIMITE_RENDER
            ? `Mostrando ${LIMITE_RENDER} de ${gradosUnicos.length} titulaciones encontradas (afina tu búsqueda para ver menos)`
            : `${gradosUnicos.length} titulaciones encontradas (${filasFiltradas.length} campus)`;
    }

    gridRama.innerHTML = "";
    if (!visibles.length) {
        gridRama.innerHTML = `
            <div class="glass-card" style="grid-column:1/-1;text-align:center;padding:1.5rem;">
                <h4>No hemos encontrado grados con esos filtros</h4>
                <p class="muted-text mt-05">Prueba a subir la nota de corte máxima, cambiar a "Toda España" o limpiar la búsqueda.</p>
            </div>
        `;
        return;
    }

    visibles.forEach(gr => {
        const campusGr = filasFiltradas.filter(d => d.grado === gr);
        const cortes = campusGr.map(d => d.nota_corte);
        const minC = Math.min(...cortes);
        const maxC = Math.max(...cortes);
        const rangoTxt = minC === maxC ? maxC.toFixed(2) : `${minC.toFixed(2)} – ${maxC.toFixed(2)}`;
        const esActual = state.gradoElegido === gr;

        const c = document.createElement("div");
        c.className = "glass-card spotlight-card";
        c.innerHTML = `
            <div>
                <span class="pill-tag-muted" style="font-size:0.72rem;">${campusGr[0].rama}</span>
                <strong style="display:block;margin-top:0.35rem;">${gr}</strong>
                <p class="muted-text mt-05">${campusGr.length} campus · Corte: ${rangoTxt}</p>
            </div>
            <button class="btn ${esActual ? "btn-primary" : "btn-glass"} btn-full">
                ${esActual ? "✓ Grado cargado" : "Cargar grado →"}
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
    if (!state.modalidad || !MODALIDADES[state.modalidad]) state.modalidad = "Ciencias y Tecnología";
    const infoMod = MODALIDADES[state.modalidad];
    const troncal = infoMod.troncal;
    const datos = window.DATOS_CORTES || [];
    const campusGrado = datos.filter(d => d.grado === state.gradoElegido);
    if (!campusGrado.length) return;

    const filaRef = obtenerSedePublicaReferencia(state.gradoElegido, state.destino);
    state.provinciaElegida = filaRef.provincia;

    const pondDict = ponderacionesDe(state.gradoElegido, state.provinciaElegida);

    const pond02 = Object.entries(pondDict).filter(([, v]) => v === 0.2).map(([k]) => k).join(", ") || "Ninguna";
    const bannerGrado = $("banner-grado-activo");
    if (bannerGrado) {
        const avisoSede = filaRef.tienePublica
            ? `<strong>Sede Pública de ref.:</strong> ${filaRef.universidad} (Corte: <strong>${filaRef.nota_corte.toFixed(2)}</strong>)`
            : `<strong style="color:#fb7185;">Sin oferta Pública en España (ref. Privada):</strong> ${filaRef.universidad} (Corte: <strong>${filaRef.nota_corte.toFixed(2)}</strong>)`;

        bannerGrado.innerHTML =
            `<strong>Grado activo:</strong> ${state.gradoElegido} (${campusGrado.length} campus) · ` +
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
                    <div class="opt-top"><span class="toggle-label">Troncal (×${factor})</span></div>
                    <span class="muted-text"><strong>${asig}</strong> · Usa la nota de la fase obligatoria</span>`;
                contVol.appendChild(row);
                return;
            }
            row.innerHTML = `
                <div class="opt-top">
                    <label class="toggle-label">
                        <input type="checkbox" ${cfg.fijada ? "checked" : ""}>
                        Fijar (×${factor})
                    </label>
                    <span class="slider-val">${cfg.fijada ? cfg.nota.toFixed(2) : "Automático"}</span>
                </div>
                <div class="opt-body">
                    ${cfg.fijada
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
        btnMapa.onclick = () => irAPaso(5);
    }
}

function recalcularEBAU(filaRef, obligatorias, pondDict) {
    const notaCorte = filaRef.nota_corte;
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
        $("score-cutoff-marker").style.left = `${pctCorte}%`;
        $("cutoff-flag-label").textContent = `${filaRef.tienePublica ? "Pública" : "Privada"} ${notaCorte.toFixed(2)}`;

        $("leg-bach").textContent = `${r.ptsBach.toFixed(2)} pts`;
        $("leg-oblig").textContent = `${r.ptsOblig.toFixed(2)} pts`;
        $("leg-opt").textContent = `+${r.ptsOpt.toFixed(2)} pts`;
        $("leg-total").textContent = `${r.notaActual.toFixed(2)} / 14`;
    }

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
        mostrar("—", "err", `Sin acceso todavía: necesitas al menos un 4 de media en la fase obligatoria (tienes ${r.mediaGen.toFixed(2)}) y un 5 de nota de acceso (tienes ${r.notaAcceso.toFixed(2)}).`);
    } else if (r.notaActual >= notaCorte) {
        mostrar("No necesaria", "ok", `Viable en ${filaRef.tienePublica ? "Universidad Pública" : "Universidad Privada"}: con tus notas fijadas ya alcanzas ${r.notaActual.toFixed(2)} puntos (el ${tipoLabel} es ${notaCorte.toFixed(2)}).`);
    } else if (!r.libres.length || r.notaTecho < notaCorte - 1e-9) {
        mostrar("Inalcanzable", "err", `Techo insuficiente para el ${tipoLabel}: como máximo llegarías a ${r.notaTecho.toFixed(2)} (faltan ${(notaCorte - r.notaTecho).toFixed(2)} pts).`);
        necesitaPlanB = true;
    } else {
        let c = 500;
        while (c < 1000 && r.notaConLibres(c / 100) < notaCorte - 1e-9) c++;
        const req = (c / 100).toFixed(2);
        mostrar(`${req} / 10`, "warn", `Necesitas al menos un ${req} sobre 10 en las asignaturas específicas libres para alcanzar el ${tipoLabel} de ${notaCorte.toFixed(2)}.`);
        if (c >= 900) necesitaPlanB = true;
    }

    const datos = window.DATOS_CORTES || [];
    if (planBBox && gridPlanB && necesitaPlanB && r.tieneAcceso) {
        const pool = state.destino === "Todas"
            ? datos
            : datos.filter(d => d.provincia === state.destino);
        const candidatos = (pool.length ? pool : datos)
            .filter(d => d.grado !== state.gradoElegido && esUniversidadPublica(d.tipo_universidad))
            .map(d => {
                const ev = evaluarAdmision(ponderacionesDe(d.grado, d.provincia));
                return { ...d, techoUser: ev.notaTecho };
            })
            .filter(d => d.techoUser >= d.nota_corte)
            .sort((a, b) => (a.rama === filaRef.rama ? -1 : 1) || b.nota_corte - a.nota_corte);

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
                        <p class="muted-text mt-05">${alt.universidad.split("(")[0].trim()} · Corte Pública: <strong>${alt.nota_corte.toFixed(2)}</strong></p>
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
// PASO 5: MAPA CON DISTINTIVOS CLAROS DE PÚBLICA Y PRIVADA
// ==========================================================================
function idCampusUnico(ficha) {
    return `${ficha.universidad}__${ficha.grado}__${ficha.provincia}`;
}

function guardarFavoritosLS() {
    try { localStorage.setItem(CLAVE_FAV_LS, JSON.stringify(state.favoritos)); } catch {}
}

function renderComparadorFavoritos() {
    const grid = $("grid-favoritos-comparador");
    const btnVaciar = $("btn-vaciar-favoritos");
    if (!grid) return;

    if (!state.favoritos.length) {
        if (btnVaciar) btnVaciar.classList.add("hidden");
        grid.innerHTML = `<p class="muted-text">Todavía no has guardado ningún campus en favoritos.</p>`;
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
        const margen = res.notaTecho - ficha.nota_corte;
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
            state.mapaLeaflet.flyTo([40.45, -3.70], 6, { duration: 0.7 });
        }, 120);
    }
}

function abrirFichaPantallaCompleta(ficha) {
    const vistaMapa = $("vista-solo-mapa");
    const vistaFicha = $("vista-ficha-fullscreen");
    const datos = window.DATOS_CORTES || [];

    const resultado = evaluarAdmision(ponderacionesDe(ficha.grado, ficha.provincia));
    const techo = resultado.notaTecho;
    const supera = resultado.tieneAcceso && techo >= ficha.nota_corte;
    const diff = Math.abs(techo - ficha.nota_corte).toFixed(2);
    const otros = datos.filter(d => d.universidad === ficha.universidad);
    const fotoCampus = FOTOS_CAMPUS_RAMA[ficha.rama] || FOTOS_CAMPUS_RAMA["Ingeniería y Arquitectura"];
    const esPub = esUniversidadPublica(ficha.tipo_universidad);

    const bc = $("breadcrumb-campus");
    if (bc) bc.textContent = `${ficha.provincia} · Universidad ${esPub ? "Pública" : "Privada"}`;

    const btnFav = $("btn-toggle-favorito-ficha");
    if (btnFav) {
        const actualizarBotonFav = () => {
            const existe = state.favoritos.some(f => idCampusUnico(f) === idCampusUnico(ficha));
            btnFav.textContent = existe ? "★ Guardado en comparador" : "⭐ Guardar en comparador";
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
                ${otros.map(o => `
                    <div class="glass-card spotlight-card">
                        <div>
                            <span class="pill-tag">${o.rama}</span>
                            <h4 style="margin-top:0.45rem;">${o.grado}</h4>
                            <p class="muted-text mt-05">Nota de corte: <strong>${Number(o.nota_corte).toFixed(2)} / 14</strong></p>
                            <p class="muted-text">Precio 1er curso: <strong>${o.precio_anual_eur} € / año</strong></p>
                        </div>
                    </div>
                `).join("")}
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
                ${supera
                    ? `Admisión viable: con tu techo simulado (${techo.toFixed(2)}) superas la nota de corte por +${diff} puntos.`
                    : !resultado.tieneAcceso
                        ? `Sin acceso todavía: revisa las notas de la fase obligatoria.`
                        : `Margen insuficiente: con tu techo simulado (${techo.toFixed(2)}) te faltan ${diff} puntos para alcanzar el corte.`}
            </div>

            ${otrosHtml}
        `;
    }

    if (vistaMapa) vistaMapa.classList.add("hidden");
    if (vistaFicha) vistaFicha.classList.remove("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderPaso5() {
    if ($("vista-solo-mapa")) $("vista-solo-mapa").classList.remove("hidden");
    if ($("vista-ficha-fullscreen")) $("vista-ficha-fullscreen").classList.add("hidden");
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
        inputBusqMapa.placeholder = "🔍 Escribe para elegir grado en el mapa...";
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
        contenedorMapa.innerHTML = `<div style="padding:2rem;text-align:center;color:#f87171;">No se ha podido cargar Leaflet. Revisa el script en index.html.</div>`;
        return;
    }

    if (!state.mapaLeaflet) {
        contenedorMapa.innerHTML = "";
        state.mapaLeaflet = L.map("mapa-leaflet", {
            center: [40.45, -3.70],
            zoom: 6,
            zoomControl: true
        });

        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; OpenStreetMap · UNIPATH',
            maxZoom: 19,
            className: "osm-dark-tiles"
        }).addTo(state.mapaLeaflet);

        state.marcadoresLayer = L.layerGroup().addTo(state.mapaLeaflet);

        const leyenda = L.control({ position: "bottomleft" });
        leyenda.onAdd = () => {
            const div = L.DomUtil.create("div");
            div.style.cssText = "background:rgba(14,11,24,0.95);border:1px solid rgba(251,191,36,0.45);border-radius:12px;padding:0.65rem 0.9rem;color:#fef3c7;font-size:0.78rem;display:flex;flex-wrap:wrap;gap:1rem;align-items:center;box-shadow:0 10px 26px rgba(0,0,0,0.75);";
            div.innerHTML = `
                <span style="display:inline-flex;align-items:center;gap:0.45rem;font-weight:700;">
                    <i style="width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#0d0b14;border:1.5px solid #fef3c7;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:9px;font-weight:900;box-shadow:0 0 8px #fbbf24;">P</i>
                    Universidad Pública
                </span>
                <span style="display:inline-flex;align-items:center;gap:0.45rem;font-weight:700;">
                    <i style="width:20px;height:20px;border-radius:5px;background:linear-gradient(135deg,#be123c,#f43f5e);color:#fff;border:1.5px solid #ffe4e6;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:8px;font-weight:900;box-shadow:0 0 8px #f43f5e;">PR</i>
                    Universidad Privada
                </span>
                <span id="contador-pines-mapa" style="color:#cbd5e1;font-size:0.74rem;"></span>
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
        if (labelPrecio) labelPrecio.textContent = pMax >= 22000 ? "Sin límite" : `Hasta ${pMax.toLocaleString("es-ES")} €`;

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
                const claveCentro = `${d.universidad}__${esUniversidadPublica(d.tipo_universidad) ? "PUB" : "PRIV"}`;
                if (centrosVistos.has(claveCentro)) return false;
                centrosVistos.add(claveCentro);
                return true;
            });
        }

        const totalPub = filtrados.filter(d => esUniversidadPublica(d.tipo_universidad)).length;
        const totalPriv = filtrados.length - totalPub;
        const contPines = $("contador-pines-mapa");
        if (contPines) contPines.textContent = `(${totalPub} públicas · ${totalPriv} privadas)`;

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
                <div style="line-height:1.4;min-width:195px;">
                    <span class="map-type-pill ${esPub ? "map-type-pub" : "map-type-priv"}">
                        ${esPub ? "🏛️ Universidad Pública" : "🏢 Universidad Privada"}
                    </span><br>
                    <strong style="color:${esPub ? "#fbbf24" : "#fda4af"};">${fila.universidad.split("(")[0].trim()}</strong><br>
                    <span style="font-size:0.75rem;opacity:0.9;">${fila.grado}</span><br>
                    <span style="font-size:0.74rem;opacity:0.82;">Corte: <strong>${Number(fila.nota_corte).toFixed(2)}</strong> · ${fila.precio_anual_eur} €/año</span>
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
            state.mapaLeaflet.flyTo([40.45, -3.70], 6, { duration: 0.8 });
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

    const CLAVE_LS = "unipath-sugerencias-v1";
    const leerGuardadas = () => {
        try { return JSON.parse(localStorage.getItem(CLAVE_LS)) || []; }
        catch { return []; }
    };

    const pintarHistorial = () => {
        if (!lista) return;
        const items = leerGuardadas();
        if (!items.length) {
            lista.innerHTML = `<p class="muted-text">Aún no has enviado ninguna sugerencia desde este navegador.</p>`;
            return;
        }
        lista.innerHTML = items.slice(0, 4).map(it => `
            <div class="input-row" style="flex-direction:column !important; align-items:flex-start !important; gap:0.2rem !important;">
                <strong>${it.tipo} · <span style="color:var(--cyan-accent)">${it.nombre}</span></strong>
                <span class="muted-text">${it.mensaje}</span>
            </div>
        `).join("");
    };

    form.onsubmit = e => {
        e.preventDefault();
        const nombre = $("sug-nombre")?.value.trim() || "";
        const tipo = $("sug-tipo")?.value || "Sugerencia";
        const mensaje = $("sug-mensaje")?.value.trim() || "";
        if (!nombre || !mensaje) return;

        const actuales = leerGuardadas();
        actuales.unshift({ nombre, tipo, mensaje, fecha: new Date().toLocaleDateString("es-ES") });
        try { localStorage.setItem(CLAVE_LS, JSON.stringify(actuales)); } catch {}
        pintarHistorial();

        const destinatario = "enautproyectos@gmail.com";
        const asunto = encodeURIComponent(`[UNIPATH · ${tipo}] Sugerencia de ${nombre}`);
        const cuerpo = encodeURIComponent(`Nombre/Centro: ${nombre}\nCategoría: ${tipo}\n\nSugerencia:\n${mensaje}`);
        window.location.href = `mailto:${destinatario}?subject=${asunto}&body=${cuerpo}`;

        if (feedback) {
            feedback.textContent = "✓ Sugerencia registrada y preparada en tu aplicación de correo.";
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
// LIMPIEZA DEL 05 + 07 CUESTIONARIO + 08 TOP 10 DIARIO Y MAPA POR VOTACIONES
// ==========================================================================
(function initUnipathLimpio07y08() {
    const STORAGE_KEY_08 = "unipath_top10_votos_mapa_v4";
    const TOP_LIMITE = 10;

    // Limpia cualquier resto inyectado anteriormente en el paso 05
    function limpiarBugPaso05() {
        document.getElementById("unipath-map-mode-switcher")?.remove();
        document.getElementById("vista-mapa-calor-social")?.remove();
        document.getElementById("vista-oraculo-tiktok")?.remove();
        document.getElementById("unipath-social-styles")?.remove();
        const vistaMapa = document.getElementById("vista-solo-mapa");
        if (vistaMapa) vistaMapa.classList.remove("hidden");
    }

    const ZONAS_MUSICA_ES = [
        { ciudad: "Madrid", provincia: "Madrid", lat: 40.4168, lon: -3.7038, pesoBase: 0.20 },
        { ciudad: "Barcelona", provincia: "Barcelona", lat: 41.3874, lon: 2.1686, pesoBase: 0.18 },
        { ciudad: "Bilbao / Bizkaia", provincia: "Bizkaia", lat: 43.2630, lon: -2.9350, pesoBase: 0.10 },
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

    const PREGUNTAS_07_COMPLETO = [
        {
            id: "criterio_propio",
            bloque: "Decisión propia",
            pregunta: "¿Hasta qué punto eliges tu carrera por convicción propia y no por inercia o presión ajena?",
            opciones: [
                {
                    texto: "Tengo criterio propio y contrasto opciones antes de decidir",
                    aFavor: "Asumes el camino con convicción y reduces el arrepentimiento por terceros.",
                    enContra: "Si te equivocas, la decisión fue tuya y toca reajustar con madurez."
                },
                {
                    texto: "Me pesa bastante lo que esperan en casa o mi entorno",
                    aFavor: "Menos fricción inicial y sensación de respaldo cercano.",
                    enContra: "Riesgo alto de estudiar algo que no encaja contigo y perder motivación."
                },
                {
                    texto: "Voy un poco a ciegas o siguiendo lo que hace la mayoría",
                    aFavor: "Sensación rápida de ir acompañado al principio.",
                    enContra: "Seguir la masa suele pasar factura cuando sube la exigencia real."
                }
            ]
        },
        {
            id: "plan_notas",
            bloque: "Nota y alternativas",
            pregunta: "Si la nota de corte está ajustada o no te llega a la primera, ¿cómo respondes?",
            opciones: [
                {
                    texto: "Tengo Plan A, Plan B (otra provincia o grado similar) y Plan C",
                    aFavor: "Evitas quedarte bloqueado y mantienes rutas reales abiertas.",
                    enContra: "Exige comparar planes de estudio y moverse si el Plan B está fuera."
                },
                {
                    texto: "Solo contemplo una carrera y un campus concreto",
                    aFavor: "Foco absoluto en un único objetivo.",
                    enContra: "Te dejas muy expuesto a unas décimas de corte o listas de espera."
                },
                {
                    texto: "Priorizo quedarme en mi ciudad antes que cambiar de destino",
                    aFavor: "Conservas tu entorno actual y reduces gastos de mudanza.",
                    enContra: "Puedes renunciar a una carrera o ambiente que te iría mucho mejor."
                }
            ]
        },
        {
            id: "salir_de_casa",
            bloque: "Emancipación y vida",
            pregunta: "¿Qué buscas si te vas a estudiar fuera de casa?",
            opciones: [
                {
                    texto: "Independencia, hacer círculo nuevo y vivir la etapa universitaria a fondo",
                    aFavor: "Impulsa tu autonomía, madurez y vínculos de larga duración.",
                    enContra: "Requiere gestionar dinero, convivencia y ritmo sin red diaria en casa."
                },
                {
                    texto: "Un punto intermedio: buen ambiente social pero con orden para estudiar",
                    aFavor: "Facilita compaginar vida personal, amistades y rendimiento.",
                    enContra: "Si no eliges bien la zona o el grupo, puede quedarse corto o dispersarte."
                },
                {
                    texto: "Prefiero empezar cerca o en casa de momento",
                    aFavor: "Menor coste inicial y transición más progresiva.",
                    enContra: "Menos convivencia diaria con gente de fuera y menos roce nuevo."
                }
            ]
        },
        {
            id: "presupuesto",
            bloque: "Dinero y costes",
            pregunta: "¿Cómo llevas el tema económico (matrícula, alquiler, transporte, día a día)?",
            opciones: [
                {
                    texto: "He revisado costes reales, becas o ciudades más asequibles",
                    aFavor: "Evitas agobios económicos a mitad de curso y ganas tranquilidad.",
                    enContra: "A veces obliga a descartar opciones más caras."
                },
                {
                    texto: "No he calculado gastos todavía",
                    aFavor: "Cero fricción previa.",
                    enContra: "Vivir fuera suele costar más de lo que se calcula a ojo."
                },
                {
                    texto: "Necesito controlar gastos al máximo para que me cuadre el presupuesto",
                    aFavor: "Refuerza el control del gasto y priorizar lo importante.",
                    enContra: "Limita ciertas ciudades o tipos de alojamiento."
                }
            ]
        },
        {
            id: "ritmo_estudio",
            bloque: "Exigencia y hábitos",
            pregunta: "¿Cómo respondes cuando el temario aprieta o hay entregas y exámenes seguidos?",
            opciones: [
                {
                    texto: "Sostengo un ritmo constante y ajusto método cuando me atasco",
                    aFavor: "Aguanta mejor carreras técnicas, sanitarias o con mucha práctica.",
                    enContra: "Si no mides descansos, puedes saturarte."
                },
                {
                    texto: "Funciono a arreones y dejo lo fuerte para cerca de exámenes",
                    aFavor: "Más margen libre en las primeras semanas del cuatrimestre.",
                    enContra: "En grados con prácticas o evaluación continua penaliza mucho."
                },
                {
                    texto: "Necesito ver aplicación práctica para engancharme",
                    aFavor: "Te lleva a buscar proyectos, casos reales y enfoque aplicado.",
                    enContra: "Los bloques muy teóricos o iniciales pueden hacerse pesados."
                }
            ]
        },
        {
            id: "ambiente_vinculos",
            bloque: "Ambiente y vínculos",
            pregunta: "¿Qué importancia tiene para ti el ambiente universitario y la facilidad para hacer grupo?",
            opciones: [
                {
                    texto: "Clave: quiero una ciudad con mucha vida y fácil para conectar con gente",
                    aFavor: "Multiplica amistades, planes y red de contactos desde el inicio.",
                    enContra: "Si hay demasiado ruido social y poca disciplina, puede distraerte."
                },
                {
                    texto: "Moderada: busco un grupo sano y buen rollo sin excesos",
                    aFavor: "Equilibrio estable entre vida social, descanso y estudio.",
                    enContra: "En entornos más fríos puede costar más arrancar."
                },
                {
                    texto: "Secundaria: pesa más el enfoque académico que el ambiente",
                    aFavor: "Concentración alta en la especialidad o prestigio del centro.",
                    enContra: "Puedes sentirte más desconectado a nivel social."
                }
            ]
        },
        {
            id: "salida_futuro",
            bloque: "Proyección laboral",
            pregunta: "¿Cómo planteas lo que viene después de la carrera?",
            opciones: [
                {
                    texto: "Busco base sólida con salidas amplias y margen para especializarme",
                    aFavor: "Ofrece versatilidad y varias puertas abiertas en el mercado.",
                    enContra: "Requiere moverse en prácticas, idiomas o habilidades extra."
                },
                {
                    texto: "Me tira una meta concreta (puesto, posgrado, oposición o proyecto)",
                    aFavor: "Dirección clara desde el principio.",
                    enContra: "El proceso hasta llegar puede ser largo o exigente."
                },
                {
                    texto: "Aún no me planteo el empleo a largo plazo",
                    aFavor: "Menos presión anticipada en los primeros meses.",
                    enContra: "Esperar demasiado resta tiempo para prácticas y contactos."
                }
            ]
        },
        {
            id: "flexibilidad_cambio",
            bloque: "Margen de rectificación",
            pregunta: "Si ves que una elección no te convence tras empezar, ¿cómo actúas?",
            opciones: [
                {
                    texto: "Lo valoro con objetividad y rectifico si hace falta",
                    aFavor: "Evita perder años enteros por inercia o orgullo.",
                    enContra: "Implica asumir cambios y explicar la decisión."
                },
                {
                    texto: "Me costaría muchísimo cambiar por qué dirán o miedo a fallar",
                    aFavor: "Alta resistencia a tirar la toalla rápido.",
                    enContra: "Riesgo de alargar una opción equivocada por miedo."
                },
                {
                    texto: "Lo hablo con gente de confianza antes de dar el paso",
                    aFavor: "Contrastas puntos de vista antes de moverte.",
                    enContra: "Demasiadas opiniones pueden retrasar la decisión."
                }
            ]
        }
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
                    const votoHoy = parsed.votoDiario && parsed.votoDiario.fecha === hoy ? parsed.votoDiario : null;
                    return { canciones: parsed.canciones, votoHoy };
                }
            }
        } catch (_) {}
        return { canciones: CANCIONES_BASE_TOP10.map(c => ({ ...c })), votoHoy: null };
    }

    const inicial08 = cargarEstado08();

    const estadoNav0708 = {
        pasoActivo: null,
        respuestas07: {},
        verResumen07: false,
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

    const reproductor = new Audio();
    reproductor.preload = "none";

    function guardarEstado08() {
        try {
            localStorage.setItem(STORAGE_KEY_08, JSON.stringify({
                canciones: estadoNav0708.canciones.map(({ previewUrl, ...rest }) => ({ ...rest, previewUrl: previewUrl || "" })),
                votoDiario: estadoNav0708.votoHoy
            }));
        } catch (_) {}
    }

    // Distribuye los votos reales de la canción entre zonas para mostrar VOTACIONES (no grados)
    function calcularVotosPorZona(cancion) {
        const totalVotos = Math.max(1, Number(cancion.votos) || 1);
        const provCancion = (cancion.provincia || "").toLowerCase();

        const pesos = ZONAS_MUSICA_ES.map(z => {
            const coincide = provCancion && (z.provincia.toLowerCase().includes(provCancion) || z.ciudad.toLowerCase().includes(provCancion));
            return coincide ? z.pesoBase + 0.16 : z.pesoBase;
        });
        const sumaPesos = pesos.reduce((acc, p) => acc + p, 0);

        let asignados = 0;
        const zonasConVotos = ZONAS_MUSICA_ES.map((z, idx) => {
            const esUltima = idx === ZONAS_MUSICA_ES.length - 1;
            const votosZona = esUltima
                ? Math.max(0, totalVotos - asignados)
                : Math.round((pesos[idx] / sumaPesos) * totalVotos);
            asignados += votosZona;
            return { ...z, votosZona };
        }).sort((a, b) => b.votosZona - a.votosZona);

        return zonasConVotos;
    }

    function formatearTextoAnonimo(motivo) {
        const limpio = (motivo || "").trim() || "los momentos especiales con su gente";
        const sinPrefijo = limpio.replace(/^que\s+le\s+recuerda\s+a\s+/i, "").replace(/^le\s+recuerda\s+a\s+/i, "");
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
            const color = ratio >= 0.75 ? "#ff1e56" : ratio >= 0.45 ? "#f97316" : ratio >= 0.2 ? "#facc15" : "#38bdf8";
            const radioMetros = 25000 + ratio * 55000;

            const alPulsarZona = () => {
                estadoNav0708.mensajeZonaClic = `${fraseAnonimo} · ${z.ciudad} (${z.votosZona} votos en zona)`;
                const boxNota = document.getElementById("nota-anonimo-zona-08");
                if (boxNota) boxNota.textContent = estadoNav0708.mensajeZonaClic;
                mapa.flyTo([z.lat, z.lon], 7, { duration: 0.45 });
            };

            L.circle([z.lat, z.lon], {
                radius: radioMetros,
                color: color,
                fillColor: color,
                fillOpacity: 0.34,
                weight: 1.5
            }).addTo(mapa).on("click", alPulsarZona);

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
            #unipath-vista-0708 { padding: 1.35rem; }
            .q07-box {
                padding: 1.05rem 1.15rem;
                border-radius: 15px;
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.09);
                margin-bottom: 0.85rem;
            }
            .q07-choice {
                display: block;
                width: 100%;
                text-align: left;
                padding: 0.7rem 0.9rem;
                margin-top: 0.45rem;
                border-radius: 11px;
                background: rgba(12, 10, 24, 0.78);
                border: 1px solid rgba(255, 255, 255, 0.1);
                color: #e2e8f0;
                font-size: 0.84rem;
                cursor: pointer;
            }
            .q07-choice.selected {
                background: rgba(251, 191, 36, 0.16);
                border-color: #fbbf24;
                color: #fef3c7;
                font-weight: 700;
            }
            .pros-contras-07 {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 0.7rem;
                margin-top: 0.65rem;
            }
            @media (max-width: 720px) { .pros-contras-07 { grid-template-columns: 1fr; } }
            .pro-07-card {
                padding: 0.7rem 0.85rem;
                border-radius: 12px;
                background: rgba(16, 185, 129, 0.09);
                border: 1px solid rgba(52, 211, 153, 0.35);
                font-size: 0.8rem;
                color: #d1fae5;
            }
            .contra-07-card {
                padding: 0.7rem 0.85rem;
                border-radius: 12px;
                background: rgba(244, 63, 94, 0.09);
                border: 1px solid rgba(251, 113, 133, 0.35);
                font-size: 0.8rem;
                color: #ffe4e6;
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
            hijo.style.display = ocultar ? "none" : "";
        });
    }

    function activarPasoPropio(numPaso) {
        limpiarBugPaso05();
        estadoNav0708.pasoActivo = numPaso;
        document.querySelectorAll(".nav-step-item.nav-0708-clean").forEach(item => {
            item.classList.toggle("is-active", Number(item.dataset.step0708) === numPaso);
        });
        document.querySelectorAll(".nav-step-item:not(.nav-0708-clean)").forEach(item => {
            item.classList.remove("active", "current");
        });

        ocultarVistasPrincipales(true);
        let vista = document.getElementById("unipath-vista-0708");
        if (!vista) {
            vista = document.createElement("section");
            vista.id = "unipath-vista-0708";
            vista.className = "glass-card";
            encontrarContenedorPrincipal().appendChild(vista);
        }
        vista.style.display = "block";
        renderVista0708();
        vista.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function volverAFlujoNormal(pasoDestino) {
        limpiarBugPaso05();
        estadoNav0708.pasoActivo = null;
        document.querySelectorAll(".nav-step-item.nav-0708-clean").forEach(item => item.classList.remove("is-active"));
        const vista = document.getElementById("unipath-vista-0708");
        if (vista) vista.style.display = "none";
        ocultarVistasPrincipales(false);
        if (typeof irAPaso === "function" && typeof pasoDestino === "number") irAPaso(pasoDestino);
    }

    function insertarEnMenuLateral() {
        limpiarBugPaso05();
        inyectarEstilosSidebar0708();
        actualizarTextoTotalPasos();

        const items = [...document.querySelectorAll("aside a, aside button, nav a, nav button, [class*='nav'] a, [class*='nav'] button, [class*='step']")];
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
                <span style="display:flex;align-items:center;gap:0.75rem;min-width:0;">
                    <strong style="color:#fbbf24;font-variant-numeric:tabular-nums;">${codigo}</strong>
                    <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${titulo}</span>
                </span>
                <span class="nav-0708-tag">${tag}</span>
            `;
            btn.onclick = () => activarPasoPropio(num);
            return btn;
        };

        const item07 = crearItem(7, "07", "Cuestionario", "Abierto");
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
                limpiarBugPaso05();
                if (estadoNav0708.pasoActivo !== null) {
                    estadoNav0708.pasoActivo = null;
                    document.querySelectorAll(".nav-step-item.nav-0708-clean").forEach(x => x.classList.remove("is-active"));
                    const v = document.getElementById("unipath-vista-0708");
                    if (v) v.style.display = "none";
                    ocultarVistasPrincipales(false);
                }
            });
        });
    }

    function renderApartado07Html() {
        const respondidas = Object.keys(estadoNav0708.respuestas07).length;
        return `
            <div>
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap;margin-bottom:1.1rem;">
                    <div>
                        <span class="pill-tag">07 · Cuestionario de Decisión</span>
                        <h2 style="margin-top:0.45rem;">Cuestionario y balance con puntos a favor y en contra</h2>
                        <p class="muted-text mt-05" style="font-size:0.85rem;max-width:740px;">
                            8 preguntas desarrolladas sobre cómo eliges tu futuro, qué margen tienes ante la nota o la salida de casa, y qué gana y qué arriesga cada postura.
                        </p>
                    </div>
                    <span class="pill-tag-muted">${respondidas} / ${PREGUNTAS_07_COMPLETO.length} respondidas</span>
                </div>

                ${PREGUNTAS_07_COMPLETO.map((p, idx) => {
                    const sel = estadoNav0708.respuestas07[p.id];
                    const op = typeof sel === "number" ? p.opciones[sel] : null;
                    return `
                        <div class="q07-box">
                            <span style="font-size:0.74rem;font-weight:800;color:#fbbf24;text-transform:uppercase;letter-spacing:0.05em;">
                                ${idx + 1}. ${p.bloque}
                            </span>
                            <h4 style="margin-top:0.3rem;font-size:0.95rem;">${p.pregunta}</h4>
                            <div>
                                ${p.opciones.map((o, oIdx) => `
                                    <button type="button" class="q07-choice ${sel === oIdx ? "selected" : ""}" data-qid="${p.id}" data-oidx="${oIdx}">
                                        ${o.texto}
                                    </button>
                                `).join("")}
                            </div>
                            ${op ? `
                                <div class="pros-contras-07">
                                    <div class="pro-07-card"><strong>✓ Puntos a favor:</strong> ${op.aFavor}</div>
                                    <div class="contra-07-card"><strong>✕ Puntos en contra / riesgo:</strong> ${op.enContra}</div>
                                </div>
                            ` : ""}
                        </div>
                    `;
                }).join("")}

                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.8rem;flex-wrap:wrap;margin-top:1rem;">
                    <button type="button" id="btn-volver-06" class="btn btn-glass">← Volver a 06 Sugerencias y Guía</button>
                    <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
                        <button type="button" id="btn-resumen-07" class="btn btn-glass">
                            ${estadoNav0708.verResumen07 ? "Ocultar resumen" : "Ver resumen de pros y contras"}
                        </button>
                        <button type="button" id="btn-ir-08-desde-07" class="btn btn-primary">Ir a 08 · Música y Ranking →</button>
                    </div>
                </div>

                ${estadoNav0708.verResumen07 ? `
                    <div class="glass-card mt-1" style="border-color:rgba(251,191,36,0.4);">
                        <h4 style="color:#fbbf24;margin-bottom:0.65rem;">Resumen de pros y contras (${respondidas}/${PREGUNTAS_07_COMPLETO.length})</h4>
                        ${respondidas ? PREGUNTAS_07_COMPLETO.filter(p => typeof estadoNav0708.respuestas07[p.id] === "number").map(p => {
                            const o = p.opciones[estadoNav0708.respuestas07[p.id]];
                            return `
                                <div style="padding:0.65rem 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:0.82rem;">
                                    <strong>${p.bloque}:</strong> ${o.texto}
                                    <div style="color:#6ee7b7;margin-top:0.2rem;">✓ A favor: ${o.aFavor}</div>
                                    <div style="color:#fda4af;margin-top:0.15rem;">✕ En contra: ${o.enContra}</div>
                                </div>
                            `;
                        }).join("") : `<p class="muted-text" style="font-size:0.82rem;">Aún no has marcado ninguna opción.</p>`}
                    </div>
                ` : ""}
            </div>
        `;
    }

    async function reproducirOAlternarCancion(cancion) {
        if (!cancion) return;
        estadoNav0708.cancionMapaSeleccionada = cancion;
        estadoNav0708.mensajeZonaClic = "";

        if (estadoNav0708.pistaActualId === cancion.id && !reproductor.paused) {
            reproductor.pause();
            estadoNav0708.reproduciendo = false;
            renderVista0708();
            return;
        }

        let url = cancion.previewUrl;
        if (!url) {
            try {
                const q = cancion.term || `${cancion.titulo} ${cancion.artista}`;
                const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&limit=1`);
                const data = await res.json();
                const hit = data.results && data.results[0];
                if (hit && hit.previewUrl) {
                    url = hit.previewUrl;
                    cancion.previewUrl = url;
                    cancion.portada = hit.artworkUrl100 || cancion.portada || "";
                    guardarEstado08();
                }
            } catch (_) {}
        }

        if (!url) {
            estadoNav0708.mensajeMusica = `No hay preview disponible para "${cancion.titulo}" ahora mismo; puedes ver su mapa de votaciones.`;
            renderVista0708();
            return;
        }

        estadoNav0708.mensajeMusica = "";
        estadoNav0708.pistaActualId = cancion.id;
        reproductor.src = url;
        reproductor.play().then(() => {
            estadoNav0708.reproduciendo = true;
            renderVista0708();
        }).catch(() => {
            estadoNav0708.reproduciendo = false;
            renderVista0708();
        });
    }

    reproductor.onended = () => {
        estadoNav0708.reproduciendo = false;
        renderVista0708();
    };

    async function buscarEnCatalogo(texto) {
        const q = (texto || "").trim();
        if (!q) return;
        estadoNav0708.buscando = true;
        estadoNav0708.mensajeMusica = "";
        renderVista0708();

        try {
            const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&limit=8`);
            const data = await res.json();
            estadoNav0708.resultadosBuscador = (data.results || [])
                .filter(r => r.previewUrl)
                .map(r => ({
                    id: `cat-${r.trackId}`,
                    titulo: r.trackName,
                    artista: r.artistName,
                    provincia: estadoNav0708.provinciaAporte,
                    motivo: "las tardes de música y desconexión",
                    votos: 1,
                    portada: r.artworkUrl100 || "",
                    previewUrl: r.previewUrl,
                    term: `${r.trackName} ${r.artistName}`
                }));
            if (!estadoNav0708.resultadosBuscador.length) {
                estadoNav0708.mensajeMusica = "No se encontraron canciones con preview para esa búsqueda.";
            }
        } catch (_) {
            estadoNav0708.mensajeMusica = "No se pudo consultar el catálogo en este momento.";
        } finally {
            estadoNav0708.buscando = false;
            renderVista0708();
        }
    }

    function votarCancionDiario(cancionId) {
        const hoy = obtenerFechaHoyClave();
        if (estadoNav0708.votoHoy && estadoNav0708.votoHoy.fecha !== hoy) estadoNav0708.votoHoy = null;
        if (estadoNav0708.votoHoy) {
            estadoNav0708.mensajeMusica = `Ya emitiste tu voto diario de hoy (${hoy}). Podrás volver a votar mañana.`;
            renderVista0708();
            return;
        }
        const cancion = estadoNav0708.canciones.find(c => c.id === cancionId);
        if (!cancion) return;
        const motivoLimpio = (estadoNav0708.motivoAporte || "").trim();
        cancion.votos = (Number(cancion.votos) || 0) + 1;
        cancion.provincia = estadoNav0708.provinciaAporte;
        if (motivoLimpio) cancion.motivo = motivoLimpio;
        estadoNav0708.votoHoy = { fecha: hoy, cancionId: cancion.id, provincia: estadoNav0708.provinciaAporte, motivo: motivoLimpio };
        estadoNav0708.cancionMapaSeleccionada = cancion;
        estadoNav0708.mensajeZonaClic = "";
        estadoNav0708.mensajeMusica = "";
        guardarEstado08();
        renderVista0708();
    }

    function votarDesdeBuscadorDiario(item) {
        const hoy = obtenerFechaHoyClave();
        if (estadoNav0708.votoHoy && estadoNav0708.votoHoy.fecha !== hoy) estadoNav0708.votoHoy = null;
        if (estadoNav0708.votoHoy) {
            estadoNav0708.mensajeMusica = `Ya emitiste tu voto diario de hoy (${hoy}). Podrás volver a votar mañana.`;
            renderVista0708();
            return;
        }
        const motivoLimpio = (estadoNav0708.motivoAporte || "").trim() || "las tardes de música y desconexión";
        let target = estadoNav0708.canciones.find(
            c => c.titulo.toLowerCase() === item.titulo.toLowerCase() && c.artista.toLowerCase() === item.artista.toLowerCase()
        );
        if (target) {
            target.votos = (Number(target.votos) || 0) + 1;
            target.provincia = estadoNav0708.provinciaAporte;
            target.motivo = motivoLimpio;
            if (item.previewUrl) target.previewUrl = item.previewUrl;
            if (item.portada) target.portada = item.portada;
        } else {
            target = {
                id: `usr-${Date.now()}`,
                titulo: item.titulo,
                artista: item.artista,
                provincia: estadoNav0708.provinciaAporte,
                motivo: motivoLimpio,
                votos: 1,
                previewUrl: item.previewUrl || "",
                portada: item.portada || "",
                term: `${item.titulo} ${item.artista}`
            };
            estadoNav0708.canciones.push(target);
        }
        estadoNav0708.votoHoy = { fecha: hoy, cancionId: target.id, provincia: estadoNav0708.provinciaAporte, motivo: motivoLimpio };
        estadoNav0708.cancionMapaSeleccionada = target;
        estadoNav0708.mensajeZonaClic = "";
        estadoNav0708.mensajeMusica = "";
        guardarEstado08();
        renderVista0708();
    }

    function renderApartado08Html() {
        const hoy = obtenerFechaHoyClave();
        const yaVotoHoy = Boolean(estadoNav0708.votoHoy && estadoNav0708.votoHoy.fecha === hoy);
        const top10 = [...estadoNav0708.canciones].sort((a, b) => (b.votos || 0) - (a.votos || 0)).slice(0, TOP_LIMITE);
        const cancionMapa = estadoNav0708.cancionMapaSeleccionada || top10[0] || null;
        const zonasVotos = cancionMapa ? calcularVotosPorZona(cancionMapa) : [];
        const zonasTop = zonasVotos.slice(0, 4);

        const pistaActiva =
            estadoNav0708.canciones.find(c => c.id === estadoNav0708.pistaActualId) ||
            estadoNav0708.resultadosBuscador.find(c => c.id === estadoNav0708.pistaActualId) ||
            null;

        return `
            <div>
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap;margin-bottom:1.1rem;">
                    <div>
                        <span class="pill-tag">08 · Top 10 Musical y Mapa por Votaciones</span>
                        <h2 style="margin-top:0.45rem;">Top 10 por votos · 1 voto al día · Mapa de votaciones por zona</h2>
                        <p class="muted-text mt-05" style="font-size:0.85rem;max-width:760px;">
                            Haz clic en cualquier canción para desplegar su <strong>mapa por votaciones</strong> y haz clic en cualquier zona para leer lo que ha puesto Anónimo. Solo entran las <strong>10 más votadas</strong> y cada persona tiene <strong>1 voto diario</strong> (${hoy}).
                        </p>
                    </div>
                    <span class="pill-tag-muted">${yaVotoHoy ? "Voto de hoy usado (1/1)" : "Voto de hoy disponible (0/1)"}</span>
                </div>

                <div class="glass-card mb-1" style="border-color:rgba(251,191,36,0.35);">
                    <strong style="color:#fbbf24;font-size:0.85rem;">Datos de tu voto diario</strong>
                    <div class="song-form-grid">
                        <div>
                            <label style="display:block;font-size:0.75rem;color:#cbd5e1;margin-bottom:0.25rem;">Tu provincia</label>
                            <select id="sel-08-provincia">
                                ${PROVINCIAS_ES.map(prov => `<option value="${prov}" ${estadoNav0708.provinciaAporte === prov ? "selected" : ""}>${prov}</option>`).join("")}
                            </select>
                        </div>
                        <div>
                            <label style="display:block;font-size:0.75rem;color:#cbd5e1;margin-bottom:0.25rem;">¿A qué te recuerda o por qué te gusta?</label>
                            <input type="text" id="inp-08-motivo" value="${estadoNav0708.motivoAporte.replace(/"/g, "&quot;")}" placeholder="Ej: los viajes en coche con colegas...">
                        </div>
                    </div>
                </div>

                <div class="music-08-grid">
                    <div class="glass-card">
                        <h4 style="color:#fbbf24;margin-bottom:0.7rem;">Top 10 canciones más votadas (clic para ver mapa)</h4>
                        ${top10.map((c, idx) => {
                            const esMiVotoHoy = yaVotoHoy && estadoNav0708.votoHoy.cancionId === c.id;
                            const sonando = estadoNav0708.pistaActualId === c.id && estadoNav0708.reproduciendo;
                            const esMapaActual = cancionMapa && cancionMapa.id === c.id;
                            return `
                                <div class="rank-song-card ${sonando ? "is-playing" : ""} ${esMapaActual ? "is-selected" : ""}" data-sel-mapa="${c.id}">
                                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.65rem;">
                                        <div style="display:flex;align-items:flex-start;gap:0.65rem;min-width:0;">
                                            <span class="rank-pos-badge ${idx < 3 ? `rank-pos-${idx + 1}` : ""}">#${idx + 1}</span>
                                            <div style="min-width:0;">
                                                <strong style="display:block;font-size:0.88rem;">${c.titulo}</strong>
                                                <span style="font-size:0.76rem;color:#94a3b8;">
                                                    ${c.artista} · Provincia: <strong style="color:#fef3c7;">${c.provincia}</strong>
                                                </span>
                                            </div>
                                        </div>
                                        <div style="display:flex;align-items:center;gap:0.4rem;flex-shrink:0;">
                                            <button type="button" class="btn btn-glass btn-08-preview" data-cid="${c.id}" style="padding:0.36rem 0.65rem;font-size:0.75rem;">
                                                ${sonando ? "⏸ Pausa" : "▶ Preview"}
                                            </button>
                                            <button type="button" class="btn ${esMiVotoHoy ? "btn-primary" : "btn-glass"} btn-08-votar"
                                                data-cid="${c.id}" ${yaVotoHoy ? "disabled" : ""}
                                                style="padding:0.36rem 0.68rem;font-size:0.75rem;${yaVotoHoy && !esMiVotoHoy ? "opacity:0.5;cursor:not-allowed;" : ""}">
                                                ▲ ${c.votos}
                                            </button>
                                        </div>
                                    </div>
                                    <p style="margin:0.45rem 0 0 2.55rem;font-size:0.78rem;color:#cbd5e1;line-height:1.4;">
                                        <em>${formatearTextoAnonimo(c.motivo)}</em>
                                    </p>
                                </div>
                            `;
                        }).join("")}
                    </div>

                    <div class="glass-card">
                        <h4 style="color:#fbbf24;">Buscar canción y escuchar preview</h4>
                        <div style="display:flex;gap:0.5rem;margin-top:0.6rem;">
                            <input type="search" id="inp-08-buscar" value="${estadoNav0708.busquedaQuery.replace(/"/g, "&quot;")}" placeholder="Escribe canción o artista...">
                            <button type="button" id="btn-08-buscar" class="btn btn-primary" style="white-space:nowrap;">Buscar</button>
                        </div>

                        ${estadoNav0708.buscando ? `<p class="muted-text mt-05" style="font-size:0.8rem;">Buscando temas...</p>` : ""}
                        ${estadoNav0708.mensajeMusica ? `<p class="mt-05" style="font-size:0.8rem;color:#fbbf24;">${estadoNav0708.mensajeMusica}</p>` : ""}

                        <div class="mt-05">
                            ${estadoNav0708.resultadosBuscador.map(r => {
                                const sonando = estadoNav0708.pistaActualId === r.id && estadoNav0708.reproduciendo;
                                return `
                                    <div class="rank-song-card ${sonando ? "is-playing" : ""}" style="padding:0.6rem 0.75rem;" data-sel-busq="${r.id}">
                                        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;">
                                            <div style="display:flex;align-items:center;gap:0.6rem;min-width:0;">
                                                ${r.portada
                                                    ? `<img src="${r.portada}" alt="" style="width:40px;height:40px;border-radius:8px;object-fit:cover;flex-shrink:0;">`
                                                    : `<div style="width:40px;height:40px;border-radius:8px;background:rgba(251,191,36,0.14);display:flex;align-items:center;justify-content:center;color:#fbbf24;font-weight:800;flex-shrink:0;">♪</div>`
                                                }
                                                <div style="min-width:0;">
                                                    <strong style="display:block;font-size:0.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.titulo}</strong>
                                                    <span style="font-size:0.73rem;color:#94a3b8;">${r.artista}</span>
                                                </div>
                                            </div>
                                            <div style="display:flex;gap:0.35rem;flex-shrink:0;">
                                                <button type="button" class="btn btn-glass btn-08-res-play" data-rid="${r.id}" style="padding:0.34rem 0.58rem;font-size:0.74rem;">${sonando ? "⏸" : "▶"}</button>
                                                <button type="button" class="btn btn-primary btn-08-res-add" data-rid="${r.id}" ${yaVotoHoy ? "disabled" : ""}
                                                    style="padding:0.34rem 0.62rem;font-size:0.74rem;${yaVotoHoy ? "opacity:0.5;cursor:not-allowed;" : ""}">${yaVotoHoy ? "Votado hoy" : "+ Votar"}</button>
                                            </div>
                                        </div>
                                    </div>
                                `;
                            }).join("")}
                        </div>

                        <div class="glass-card mt-1" style="padding:0.85rem 1rem;background:rgba(10,8,20,0.88);border-color:rgba(251,191,36,0.4);">
                            <span style="font-size:0.7rem;font-weight:800;color:#fbbf24;text-transform:uppercase;letter-spacing:0.06em;">Reproductor de Preview</span>
                            ${pistaActiva ? `
                                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;margin-top:0.35rem;flex-wrap:wrap;">
                                    <div>
                                        <strong style="font-size:0.86rem;display:block;">${pistaActiva.titulo}</strong>
                                        <span style="font-size:0.74rem;color:#cbd5e1;">${pistaActiva.artista} · ${estadoNav0708.reproduciendo ? "Reproduciendo" : "Pausada"}</span>
                                    </div>
                                    <button type="button" id="btn-08-dock-play" class="btn btn-primary" style="padding:0.38rem 0.75rem;font-size:0.76rem;">
                                        ${estadoNav0708.reproduciendo ? "⏸ Pausar" : "▶ Reproducir"}
                                    </button>
                                </div>
                            ` : `<p class="muted-text mt-05" style="font-size:0.78rem;margin-bottom:0;">Pulsa Preview en cualquier canción para escuchar su fragmento.</p>`}
                        </div>
                    </div>
                </div>

                ${cancionMapa ? `
                    <div class="glass-card mt-1" id="panel-mapa-cancion-08" style="border-color:rgba(251,191,36,0.45);">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                            <div>
                                <span class="pill-tag">Mapa por Votaciones · ${cancionMapa.votos} votos totales</span>
                                <h4 style="margin-top:0.4rem;">Votaciones por zona · ${cancionMapa.titulo} (${cancionMapa.artista})</h4>
                            </div>
                            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                                ${zonasTop.map(z => `<span class="pill-tag-muted">${z.ciudad.split("/")[0].trim()}: ${z.votosZona} votos</span>`).join("")}
                            </div>
                        </div>
                        <div class="diagnostico-box mt-05" id="nota-anonimo-zona-08">
                            ${estadoNav0708.mensajeZonaClic || formatearTextoAnonimo(cancionMapa.motivo)}
                        </div>
                        <div id="mapa-calor-cancion-08"></div>
                    </div>
                ` : ""}

                <div style="margin-top:1.15rem;">
                    <button type="button" id="btn-volver-07" class="btn btn-glass">← Ir a 07 · Cuestionario</button>
                </div>
            </div>
        `;
    }

    function renderVista0708() {
        const vista = document.getElementById("unipath-vista-0708");
        if (!vista || estadoNav0708.pasoActivo === null) return;

        vista.innerHTML = estadoNav0708.pasoActivo === 7 ? renderApartado07Html() : renderApartado08Html();

        if (estadoNav0708.pasoActivo === 7) {
            vista.querySelectorAll(".q07-choice").forEach(btn => {
                btn.onclick = () => {
                    estadoNav0708.respuestas07[btn.dataset.qid] = Number(btn.dataset.oidx);
                    renderVista0708();
                };
            });
            document.getElementById("btn-resumen-07")?.addEventListener("click", () => {
                estadoNav0708.verResumen07 = !estadoNav0708.verResumen07;
                renderVista0708();
            });
            document.getElementById("btn-ir-08-desde-07")?.addEventListener("click", () => activarPasoPropio(8));
            document.getElementById("btn-volver-06")?.addEventListener("click", () => volverAFlujoNormal(6));
        } else {
            const selProv = document.getElementById("sel-08-provincia");
            const inpMot = document.getElementById("inp-08-motivo");
            const inpBus = document.getElementById("inp-08-buscar");
            const btnBus = document.getElementById("btn-08-buscar");

            if (selProv) selProv.onchange = e => { estadoNav0708.provinciaAporte = e.target.value; };
            if (inpMot) inpMot.oninput = e => { estadoNav0708.motivoAporte = e.target.value; };
            if (inpBus) {
                inpBus.oninput = e => { estadoNav0708.busquedaQuery = e.target.value; };
                inpBus.onkeydown = e => { if (e.key === "Enter") buscarEnCatalogo(estadoNav0708.busquedaQuery); };
            }
            if (btnBus) btnBus.onclick = () => buscarEnCatalogo(estadoNav0708.busquedaQuery);

            vista.querySelectorAll(".rank-song-card[data-sel-mapa]").forEach(card => {
                card.onclick = e => {
                    if (e.target.closest("button")) return;
                    const item = estadoNav0708.canciones.find(c => c.id === card.dataset.selMapa);
                    if (item) {
                        estadoNav0708.cancionMapaSeleccionada = item;
                        estadoNav0708.mensajeZonaClic = formatearTextoAnonimo(item.motivo);
                        renderVista0708();
                        document.getElementById("panel-mapa-cancion-08")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                    }
                };
            });

            vista.querySelectorAll(".rank-song-card[data-sel-busq]").forEach(card => {
                card.onclick = e => {
                    if (e.target.closest("button")) return;
                    const item = estadoNav0708.resultadosBuscador.find(c => c.id === card.dataset.selBusq);
                    if (item) {
                        estadoNav0708.cancionMapaSeleccionada = item;
                        estadoNav0708.mensajeZonaClic = formatearTextoAnonimo(item.motivo);
                        renderVista0708();
                    }
                };
            });

            vista.querySelectorAll(".btn-08-votar").forEach(btn => {
                btn.onclick = e => { e.stopPropagation(); votarCancionDiario(btn.dataset.cid); };
            });
            vista.querySelectorAll(".btn-08-preview").forEach(btn => {
                btn.onclick = e => {
                    e.stopPropagation();
                    const item = estadoNav0708.canciones.find(c => c.id === btn.dataset.cid);
                    reproducirOAlternarCancion(item);
                };
            });
            vista.querySelectorAll(".btn-08-res-play").forEach(btn => {
                btn.onclick = e => {
                    e.stopPropagation();
                    const item = estadoNav0708.resultadosBuscador.find(c => c.id === btn.dataset.rid);
                    reproducirOAlternarCancion(item);
                };
            });
            vista.querySelectorAll(".btn-08-res-add").forEach(btn => {
                btn.onclick = e => {
                    e.stopPropagation();
                    const item = estadoNav0708.resultadosBuscador.find(c => c.id === btn.dataset.rid);
                    if (item) votarDesdeBuscadorDiario(item);
                };
            });
            document.getElementById("btn-08-dock-play")?.addEventListener("click", () => {
                const actual =
                    estadoNav0708.canciones.find(c => c.id === estadoNav0708.pistaActualId) ||
                    estadoNav0708.resultadosBuscador.find(c => c.id === estadoNav0708.pistaActualId);
                if (actual) reproducirOAlternarCancion(actual);
            });
            document.getElementById("btn-volver-07")?.addEventListener("click", () => activarPasoPropio(7));

            const activaMapa = estadoNav0708.cancionMapaSeleccionada ||
                [...estadoNav0708.canciones].sort((a, b) => (b.votos || 0) - (a.votos || 0))[0];
            if (activaMapa) montarMapaVotacionesCancion(activaMapa);
        }
    }

    const observarMenu = () => {
        limpiarBugPaso05();
        insertarEnMenuLateral();
        const obs = new MutationObserver(() => {
            limpiarBugPaso05();
            insertarEnMenuLateral();
        });
        obs.observe(document.body, { childList: true, subtree: true });
    };

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", observarMenu);
    else observarMenu();
})();
// ==========================================================================
// AJUSTE QUIRÚRGICO DE ETIQUETAS 07/08 EN ANCHO ESTRECHO (SIN TOCAR SIDEBAR)
// ==========================================================================
(function ajusteQuirurgico0708() {
    function revisarAncho() {
        if (!document.getElementById("unipath-0708-narrow-css")) {
            const st = document.createElement("style");
            st.id = "unipath-0708-narrow-css";
            st.textContent = `
                @media (max-width: 768px) {
                    .nav-step-item.nav-0708-clean .nav-0708-tag {
                        display: none !important;
                    }
                }
            `;
            document.head.appendChild(st);
        }

        document.querySelectorAll(".nav-step-item.nav-0708-clean").forEach(btn => {
            const host = btn.closest("aside, nav, [class*='sidebar']");
            const estrecho = host ? host.getBoundingClientRect().width < 115 : false;
            const tag = btn.querySelector(".nav-0708-tag");
            if (tag) tag.style.display = estrecho ? "none" : "";
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", revisarAncho);
    } else {
        revisarAncho();
    }
    window.addEventListener("resize", revisarAncho);
})();
// ==========================================================================
// BARRA DE SELECTIVIDAD / CORTE SOBRE UNIVERSIDAD PÚBLICA (AL FINAL DE app.js)
// ==========================================================================
(function corregirBarraSelectividadPublica() {
    function esPublica(fila) {
        if (!fila) return false;
        if (typeof esUniversidadPublica === "function") {
            return Boolean(esUniversidadPublica(fila.tipo_universidad));
        }
        const tipo = String(fila.tipo_universidad || fila.tipo || "").toLowerCase();
        if (tipo.includes("priv")) return false;
        if (tipo.includes("púb") || tipo.includes("pub")) return true;
        const uni = String(fila.universidad || "").toLowerCase();
        return !uni.includes("privada") && !uni.includes("ceu") && !uni.includes("ie ") && !uni.includes("cunef") && !uni.includes("deusto") && !uni.includes("mondragon") && !uni.includes("navarra");
    }

    function getCortesPublicos() {
        const datos = Array.isArray(window.DATOS_CORTES) ? window.DATOS_CORTES : [];
        return datos.filter(d => esPublica(d) && Number(d.nota_corte) > 0);
    }

    function sincronizarSlidersPublicos() {
        const publicas = getCortesPublicos();
        if (!publicas.length) return;

        const notas = publicas.map(d => Number(d.nota_corte)).filter(n => !Number.isNaN(n) && n > 0);
        if (!notas.length) return;

        // En pública la nota de admisión va de 5.000 a 14.000; ajustamos min/max/step si el slider está capado o desfasado
        const minCorte = Math.max(5, Math.min(...notas));
        const maxCorte = Math.min(14, Math.max(...notas, 14));

        const sliders = [...document.querySelectorAll('input[type="range"]')].filter(el => {
            const contexto = `${el.id || ""} ${el.name || ""} ${el.className || ""} ${el.parentElement?.textContent || ""}`.toLowerCase();
            return /nota|corte|selectividad|ebau|evau|admision|admisión|pondera|expediente/.test(contexto);
        });

        sliders.forEach(slider => {
            if (slider.dataset.publicaBound === "1") return;
            slider.dataset.publicaBound = "1";

            const stepActual = parseFloat(slider.step);
            if (!stepActual || stepActual > 0.1) slider.step = "0.01";

            const minActual = parseFloat(slider.min);
            const maxActual = parseFloat(slider.max);
            if (Number.isNaN(minActual) || minActual < 5) slider.min = minCorte.toFixed(2);
            if (Number.isNaN(maxActual) || maxActual <= 5) slider.max = maxCorte.toFixed(2);

            const actualizarAlMover = () => {
                const valNum = parseFloat(slider.value);
                if (Number.isNaN(valNum)) return;

                // Actualiza etiquetas/spans cercanos que muestren la nota si existen
                const cont = slider.closest("div, section, form") || slider.parentElement;
                if (cont) {
                    cont.querySelectorAll("[data-nota-valor], .valor-nota, .nota-actual, output").forEach(out => {
                        if (out.children.length === 0) out.textContent = valNum.toFixed(2);
                    });
                }

                // Si existe alguna función global de recálculo o render de pasos/simulador, la refresca sin pisar 07/08
                if (typeof window.recalcularSimulador === "function") {
                    window.recalcularSimulador(valNum);
                } else if (typeof window.renderPaso4 === "function" && document.getElementById("paso-4") && !document.getElementById("paso-4").classList.contains("hidden")) {
                    window.renderPaso4();
                }
            };

            slider.addEventListener("input", actualizarAlMover);
            slider.addEventListener("change", actualizarAlMover);
        });
    }

    // Expone un método rápido por si quieres filtrar directamente en tu lógica
    window.UNIPATH_NOTA_PUBLICA = {
        esPublica,
        getCortesPublicos,
        filtrarGradosPublicos(lista) {
            return (Array.isArray(lista) ? lista : []).filter(esPublica);
        }
    };

    const arrancar = () => {
        sincronizarSlidersPublicos();
        new MutationObserver(sincronizarSlidersPublicos).observe(document.body, {
            childList: true,
            subtree: true
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", arrancar);
    } else {
        arrancar();
    }
})();
// ==========================================================================
// MOVER BARRAS DE AFINIDAD Y PORCENTAJES AL CAMBIAR LA NOTA (AL FINAL)
// ==========================================================================
(function moverBarrasAfinidadPublica() {
    function esPublica(fila) {
        if (!fila) return false;
        if (typeof esUniversidadPublica === "function") {
            return Boolean(esUniversidadPublica(fila.tipo_universidad));
        }
        const tipo = String(fila.tipo_universidad || fila.tipo || "").toLowerCase();
        if (tipo.includes("priv")) return false;
        if (tipo.includes("púb") || tipo.includes("pub")) return true;
        const uni = String(fila.universidad || "").toLowerCase();
        return !uni.includes("privada") && !uni.includes("ceu") && !uni.includes("ie ") && !uni.includes("cunef") && !uni.includes("deusto") && !uni.includes("mondragon") && !uni.includes("navarra");
    }

    function calcularAfinidad(notaUsuario, cortePublico) {
        const nota = Number(notaUsuario);
        if (Number.isNaN(nota)) return 50;
        const corte = Number(cortePublico);
        // Si no hay corte público válido, compara contra una referencia base de 8.00 sobre 14
        const ref = (!Number.isNaN(corte) && corte >= 5 && corte <= 14) ? corte : 8.0;
        const diff = nota - ref;
        const pct = 65 + diff * 18;
        return Math.max(5, Math.min(100, Math.round(pct)));
    }

    function refrescarBarrasAfinidad(notaActual) {
        const nota = parseFloat(notaActual);
        if (Number.isNaN(nota)) return;

        const datos = Array.isArray(window.DATOS_CORTES) ? window.DATOS_CORTES : [];
        const cortesPub = datos
            .filter(d => esPublica(d) && Number(d.nota_corte) > 0)
            .map(d => Number(d.nota_corte));

        const corteMedioPub = cortesPub.length
            ? cortesPub.reduce((a, b) => a + b, 0) / cortesPub.length
            : 8.5;

        // Busca barras/progresos relacionados con afinidad, encaje o progreso
        const candidatosBarra = [...document.querySelectorAll(
            '[class*="afinidad"], [id*="afinidad"], [data-afinidad], [class*="affinity"], [class*="progress-bar"], [class*="barra"], progress, [role="progressbar"]'
        )].filter(el => {
            if (el.matches('input[type="range"]')) return false;
            const desc = `${el.id || ""} ${el.className || ""} ${el.dataset?.afinidad || ""} ${el.parentElement?.textContent || ""}`.toLowerCase();
            return /afinidad|affinity|encaje|compatibilidad|match|viabilidad/.test(desc);
        });

        candidatosBarra.forEach((el, idx) => {
            const corteItem = cortesPub.length ? cortesPub[idx % cortesPub.length] : corteMedioPub;
            const pct = calcularAfinidad(nota, corteItem);

            if (el.tagName === "PROGRESS") {
                el.max = 100;
                el.value = pct;
            } else {
                el.style.width = `${pct}%`;
                el.setAttribute("aria-valuenow", String(pct));
                el.dataset.afinidadActual = String(pct);
            }

            // Si tiene texto de porcentaje dentro o justo al lado, lo actualiza
            const fila = el.closest("div, li, tr, article, .card, .glass-card") || el.parentElement;
            if (fila) {
                fila.querySelectorAll("span, strong, small, b").forEach(txtEl => {
                    if (txtEl === el || txtEl.children.length > 0) return;
                    const t = (txtEl.textContent || "").trim();
                    if (/^\d{1,3}(\.\d+)?\s*%$/.test(t) || /afinidad.*\d{1,3}\s*%/i.test(t)) {
                        txtEl.textContent = /afinidad/i.test(t)
                            ? t.replace(/\d{1,3}(\.\d+)?\s*%/, `${pct}%`)
                            : `${pct}%`;
                    }
                });
            }
        });
    }

    function engancharEventosNota() {
        const sliders = [...document.querySelectorAll('input[type="range"]')].filter(el => {
            const ctx = `${el.id || ""} ${el.name || ""} ${el.className || ""} ${el.parentElement?.textContent || ""}`.toLowerCase();
            return /nota|corte|selectividad|ebau|evau|admision|admisión|pondera|expediente/.test(ctx);
        });

        sliders.forEach(slider => {
            if (slider.dataset.afinidadSyncBound === "1") return;
            slider.dataset.afinidadSyncBound = "1";

            const alMover = () => refrescarBarrasAfinidad(slider.value);
            slider.addEventListener("input", alMover);
            slider.addEventListener("change", alMover);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", engancharEventosNota);
    } else {
        engancharEventosNota();
    }
    new MutationObserver(engancharEventosNota).observe(document.body, { childList: true, subtree: true });
})();
// ==========================================================================
// RECALCULO REAL DE BACHILLERATO + PONDERACIONES Y BARRAS (AL FINAL DE app.js)
// ==========================================================================
(function recalcularBachYPonderaciones() {
    function esPublica(fila) {
        if (!fila) return false;
        if (typeof esUniversidadPublica === "function") {
            return Boolean(esUniversidadPublica(fila.tipo_universidad));
        }
        const tipo = String(fila.tipo_universidad || fila.tipo || "").toLowerCase();
        if (tipo.includes("priv")) return false;
        if (tipo.includes("púb") || tipo.includes("pub")) return true;
        const uni = String(fila.universidad || "").toLowerCase();
        return !uni.includes("privada") && !uni.includes("ceu") && !uni.includes("ie ") && !uni.includes("cunef") && !uni.includes("deusto") && !uni.includes("mondragon") && !uni.includes("navarra");
    }

    function leerNumeroControl(el) {
        if (!el) return NaN;
        if (el.tagName === "SELECT") {
            const opt = el.options[el.selectedIndex];
            const raw = (opt?.dataset?.pond ?? opt?.dataset?.valor ?? opt?.value ?? "").toString().replace(",", ".");
            const n = parseFloat(raw);
            return Number.isNaN(n) ? 0 : n;
        }
        const raw = (el.value ?? "").toString().replace(",", ".");
        const n = parseFloat(raw);
        return Number.isNaN(n) ? NaN : n;
    }

    function calcularNotaAdmisionActual() {
        // Busca controles de Bachillerato, fase general y ponderaciones (0.1 / 0.2 / notas específicas)
        const inputs = [...document.querySelectorAll('input[type="range"], input[type="number"], select')];

        let bach = NaN;
        let general = NaN;
        let sumaPonderaciones = 0;
        let tienePonderaciones = false;

        inputs.forEach(el => {
            const ctx = `${el.id || ""} ${el.name || ""} ${el.className || ""} ${el.dataset?.tipo || ""} ${el.parentElement?.textContent || ""}`.toLowerCase();
            const val = leerNumeroControl(el);
            if (Number.isNaN(val)) return;

            if (/bach|bachillerato|expediente|nmb|selectividad|ebau|evau|nota/.test(ctx) && !/pond|especif|0[.,][12]/.test(ctx)) {
                if (Number.isNaN(bach)) bach = val;
            } else if (/general|fase/.test(ctx) && !/pond|especif/.test(ctx)) {
                if (Number.isNaN(general)) general = val;
            } else if (/pond|especif|asignatura|materia/.test(ctx)) {
                tienePonderaciones = true;
                sumaPonderaciones += val;
            }
        });

        // Si el control principal ya es una nota de admisión directa (p. ej. > 10 o etiquetada como admisión)
        if (!Number.isNaN(bach) && bach > 10 && !tienePonderaciones) {
            return { notaFinal: Math.min(14, Math.max(0, bach)), bach, general, sumaPonderaciones };
        }

        const b = Number.isNaN(bach) ? 0 : bach;
        const g = Number.isNaN(general) ? b : general;

        // Fórmula estándar EBAU/PAU: 0.6 * Bach + 0.2 * Fase General + Ponderaciones (si hay ponderaciones explícitas)
        const baseEbau = (0.6 * b) + (0.2 * g);
        const notaFinal = tienePonderaciones ? (baseEbau + sumaPonderaciones) : b;

        return {
            notaFinal: Math.max(0, Math.min(14, Number(notaFinal.toFixed(3)))),
            bach: b,
            general: g,
            sumaPonderaciones: Number(sumaPonderaciones.toFixed(2))
        };
    }

    function actualizarTodoConNota() {
        const calc = calcularNotaAdmisionActual();
        const nota = calc.notaFinal;

        // 1. Actualiza textos visibles de nota total / admisión / ponderaciones
        document.querySelectorAll("[data-nota-admision], [data-nota-total], .nota-admision, .nota-total, .total-nota, output").forEach(el => {
            if (el.children.length > 0) return;
            const ctx = `${el.id || ""} ${el.className || ""} ${el.parentElement?.textContent || ""}`.toLowerCase();
            if (/admision|admisión|total|corte|nota|selectividad|ebau|evau/.test(ctx)) {
                el.textContent = nota.toFixed(2);
            }
        });

        // 2. Actualiza todas las barras / indicadores de afinidad o encaje sobre cortes públicos
        const datos = Array.isArray(window.DATOS_CORTES) ? window.DATOS_CORTES : [];
        const cortesPub = datos
            .filter(d => esPublica(d) && Number(d.nota_corte) > 0)
            .map(d => Number(d.nota_corte));

        const corteRefBase = cortesPub.length
            ? cortesPub.reduce((a, b) => a + b, 0) / cortesPub.length
            : 8.5;

        const barras = [...document.querySelectorAll(
            '[class*="afinidad"], [id*="afinidad"], [data-afinidad], [class*="affinity"], [class*="progress"], [class*="barra"], [role="progressbar"], progress'
        )].filter(el => {
            if (el.matches('input[type="range"]')) return false;
            const desc = `${el.id || ""} ${el.className || ""} ${el.dataset?.afinidad || ""} ${el.parentElement?.textContent || ""}`.toLowerCase();
            return /afinidad|affinity|encaje|compatibilidad|match|viabilidad|nota/.test(desc);
        });

        barras.forEach((bar, i) => {
            const attrCorte = parseFloat(bar.dataset?.corte || bar.closest("[data-corte]")?.dataset?.corte || "");
            const corteItem = (!Number.isNaN(attrCorte) && attrCorte >= 5 && attrCorte <= 14)
                ? attrCorte
                : (cortesPub.length ? cortesPub[i % cortesPub.length] : corteRefBase);

            const pct = Math.max(5, Math.min(100, Math.round(65 + (nota - corteItem) * 18)));

            if (bar.tagName === "PROGRESS") {
                bar.max = 100;
                bar.value = pct;
            } else {
                bar.style.width = `${pct}%`;
                bar.setAttribute("aria-valuenow", String(pct));
                bar.dataset.afinidadPct = String(pct);
            }

            const cont = bar.closest("div, li, tr, article, .card, .glass-card") || bar.parentElement;
            if (cont) {
                cont.querySelectorAll("span, strong, small, b").forEach(t => {
                    if (t === bar || t.children.length > 0) return;
                    const txt = (t.textContent || "").trim();
                    if (/^\d{1,3}(\.\d+)?\s*%$/.test(txt)) {
                        t.textContent = `${pct}%`;
                    }
                });
            }
        });
    }

    function engancharControles() {
        const controles = document.querySelectorAll('input[type="range"], input[type="number"], select');
        controles.forEach(el => {
            if (el.dataset.bachPondBound === "1") return;
            const ctx = `${el.id || ""} ${el.name || ""} ${el.className || ""} ${el.parentElement?.textContent || ""}`.toLowerCase();
            if (/bach|bachillerato|pond|especif|general|fase|nota|corte|selectividad|ebau|evau|asignatura|materia/.test(ctx)) {
                el.dataset.bachPondBound = "1";
                el.addEventListener("input", actualizarTodoConNota);
                el.addEventListener("change", actualizarTodoConNota);
            }
        });
    }

    const iniciar = () => {
        engancharControles();
        actualizarTodoConNota();
        new MutationObserver(() => {
            engancharControles();
        }).observe(document.body, { childList: true, subtree: true });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciar);
    } else {
        iniciar();
    }
})();
