// ==========================================================================
// CONFIGURACIÓN Y ESCENAS REALES POR MODALIDAD
// ==========================================================================
const MODALIDADES = {
    "Ciencias y Tecnología": {
        tag: "Rama Técnica",
        badgeImg: "Ingeniería · IA · Arquitectura",
        img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85",
        desc: "Ingenierías, Informática, Inteligencia Artificial, Física, Matemáticas y Arquitectura.",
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
        troncal: "Dibujo Artístico II",
        optativas: ["Dibujo Artístico II", "Historia del Arte", "Diseño"],
        bgClass: "bg-scene-arts",
        video: "./media/artes.mp4",
        escenaTitulo: "Clase de dibujo del natural",
        escenaSub: "Entrando al estudio de dibujo del natural, diseño y creación audiovisual..."
    }
};

const FOTOS_CAMPUS_RAMA = {
    "Ingeniería y Arquitectura": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=85",
    "Ciencias de la Salud": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=85",
    "Ciencias": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=85",
    "Ciencias Sociales y Jurídicas": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=85",
    "Artes y Humanidades": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85"
};

const CLAVE_ESTADO_LS = "unipath-estado-v9";
const CLAVE_FAV_LS = "unipath-favoritos-v9";

const state = {
    pasoActual: 1,
    pasoMaximoDesbloqueado: 1,
    modalidad: null,
    destino: "Todas",
    notasB1: {
        "Lengua Castellana I": 8.0,
        "Euskera y Literatura I": 7.5,
        "Inglés I": 8.5,
        "Filosofía": 8.0,
        "Troncal de Modalidad I": 8.25,
        "Optativa de Modalidad I (A)": 8.0,
        "Optativa de Modalidad I (B)": 8.0
    },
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

// Normaliza texto para buscar sin importar tildes ni mayúsculas ("biomedica" -> "Biomédica")
const normalizarTexto = txt =>
    String(txt || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

function guardarProgresoLocal() {
    try {
        const snapshot = {
            pasoMaximoDesbloqueado: state.pasoMaximoDesbloqueado,
            modalidad: state.modalidad,
            destino: state.destino,
            notasB1: state.notasB1,
            notasB2: state.notasB2,
            nmb: state.nmb,
            gradoElegido: state.gradoElegido,
            provinciaElegida: state.provinciaElegida,
            notasObligatorias: state.notasObligatorias,
            optativasFijadas: state.optativasFijadas
        };
        localStorage.setItem(CLAVE_ESTADO_LS, JSON.stringify(snapshot));
    } catch {}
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
            Object.keys(state.notasB1).forEach(k => state.notasB1[k] = nmbUrl);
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
            <h2>${info.escenaTitulo}</h2>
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
        }, 600);
    };
    const temporizador = setTimeout(terminar, 5500);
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

    if (nuevoPaso === 2) renderPaso2();
    if (nuevoPaso === 3) renderPaso3();
    if (nuevoPaso === 4) renderPaso4();
    if (nuevoPaso === 5) renderPaso5();

    document.querySelectorAll(".slide-panel").forEach(sec => {
        sec.classList.remove("active", "anim-next", "anim-prev");
    });

    const panelDestino = $(`paso-${nuevoPaso}`);
    if (!panelDestino) return;
    void panelDestino.offsetWidth;
    panelDestino.classList.add("active", direccion);
    window.ambiente?.titulos(panelDestino);
    window.ambiente?.bandada(direccion === "anim-next" ? 1 : -1);

    const cards = panelDestino.querySelectorAll(".glass-card");
    cards.forEach((c, idx) => {
        c.classList.remove("stagger-item");
        void c.offsetWidth;
        c.style.animationDelay = `${Math.min(idx * 55, 450)}ms`;
        c.classList.add("stagger-item");
    });

    if (nuevoPaso === 5 && state.mapaLeaflet) {
        setTimeout(() => {
            state.mapaLeaflet.invalidateSize(true);
        }, 580);
    }
}

// ==========================================================================
// PASO 1: MODALIDADES
// ==========================================================================
function renderPaso1() {
    const grid = $("grid-modalidades");
    if (!grid) return;
    grid.innerHTML = "";
    Object.entries(MODALIDADES).forEach(([nombre, info], idx) => {
        const card = document.createElement("div");
        card.className = "glass-card spotlight-card card-hover-lift stagger-item";
        card.style.animationDelay = `${idx * 75}ms`;
        card.innerHTML = `
            <div>
                <div class="card-img-wrap">
                    <img src="${info.img}" alt="${nombre}" class="card-img">
                    <span class="card-img-badge">${info.badgeImg}</span>
                </div>
                <span class="pill-tag">${info.tag}</span>
                <h3>${nombre}</h3>
                <p class="muted-text mt-05">${info.desc}</p>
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
    state.pasoMaximoDesbloqueado = 1;
    state.gradoElegido = null;
    state.provinciaElegida = null;
    state.notasObligatorias = {};
    state.optativasFijadas = {};
    state.verCatalogo = false;
    guardarProgresoLocal();
}

// ==========================================================================
// PASO 2: DESTINOS (CON BUSCADOR DE PROVINCIAS)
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

    // Buscador rápido de provincias en Paso 2
    let barraBusqProv = $("barra-buscador-provincias");
    if (!barraBusqProv) {
        barraBusqProv = document.createElement("div");
        barraBusqProv.id = "barra-buscador-provincias";
        barraBusqProv.className = "glass-card mt-1 mb-1";
        barraBusqProv.style.padding = "0.9rem 1.1rem";
        barraBusqProv.innerHTML = `
            <div style="display:flex;gap:0.75rem;align-items:center;flex-wrap:wrap;">
                <input type="search" id="input-busq-provincia" placeholder="🔍 Filtrar provincia o universidad (ej. Bizkaia, Madrid, Granada...)"
                    style="flex:1;min-width:240px;padding:0.65rem 0.95rem;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.75);color:#fff;font-size:0.95rem;">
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
            card.className = "glass-card spotlight-card card-hover-lift";
            card.innerHTML = `
                <div>
                    <span class="pill-tag">${filasProv.length} titulaciones</span>
                    <h4>${prov}</h4>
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
                <h4>Extranjero</h4>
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
    const vals1 = Object.values(state.notasB1);
    const vals2 = Object.values(state.notasB2);
    const todas = [...vals1, ...vals2];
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

    const contB1 = $("inputs-batxi1");
    if (contB1) {
        contB1.innerHTML = "";
        Object.entries(state.notasB1).forEach(([asig, val]) => {
            const row = document.createElement("div");
            row.className = "input-row";
            row.innerHTML = `<label>${asig}</label><input type="number" class="num-input" min="5" max="10" step="0.25" value="${val}">`;
            row.querySelector("input").oninput = e => {
                const num = Math.min(10, Math.max(5, parseFloat(e.target.value) || 5));
                state.notasB1[asig] = num;
                actualizarNMB();
            };
            row.querySelector("input").onchange = e => { e.target.value = state.notasB1[asig]; };
            contB1.appendChild(row);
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
            state.verCatalogo = true;
            irAPaso(4);
        };
    }
}

// ==========================================================================
// CÁLCULO DE ADMISIÓN
// ==========================================================================
function ponderacionesDe(grado, provincia) {
    const listaPonds = window.DATOS_PONDERACIONES || [];
    if (!listaPonds.length) return {};
    let ponds = listaPonds.filter(p => p.grado === grado && p.provincia === provincia);
    if (!ponds.length) ponds = listaPonds.filter(p => p.grado === grado);
    return Object.fromEntries(ponds.map(p => [p.asignatura, p.ponderacion]));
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

// ==========================================================================
// PASO 4: BUSCADOR + FILTROS AVANZADOS + RECOMENDACIONES + SIMULADOR
// ==========================================================================
function calcularRankingGrados() {
    const datos = window.DATOS_CORTES || [];
    if (!datos.length) return [];
    const disp = state.destino === "Todas"
        ? datos
        : datos.filter(d => d.provincia === state.destino);
    const base = disp.length ? disp : datos;

    const listaPonds = window.DATOS_PONDERACIONES || [];

    const resultados = base.map(fila => {
        let pondsUso = listaPonds.filter(p => p.grado === fila.grado && p.provincia === fila.provincia);
        if (!pondsUso.length) pondsUso = listaPonds.filter(p => p.grado === fila.grado);

        let extra = 0;
        const aportes = pondsUso.map(p => {
            const notaAsig = state.notasB2[p.asignatura] || 0;
            return notaAsig >= 5 ? notaAsig * p.ponderacion : 0;
        }).sort((a, b) => b - a);

        if (aportes.length >= 1) extra += aportes[0];
        if (aportes.length >= 2) extra += aportes[1];

        const notaSimulada = state.nmb * 0.6 + state.nmb * 0.4 + extra;
        const diff = notaSimulada - fila.nota_corte;
        let afinidad = Math.max(35, Math.min(99, Math.round(75 + diff * 8 + extra * 3)));

        return {
            grado: fila.grado,
            provincia: fila.provincia,
            universidad: fila.universidad,
            nota_corte: fila.nota_corte,
            afinidad
        };
    });

    resultados.sort((a, b) => b.afinidad - a.afinidad);

    const vistos = new Set();
    return resultados.filter(r => {
        if (vistos.has(r.grado)) return false;
        vistos.add(r.grado);
        return true;
    });
}

function renderPaso4() {
    const datos = window.DATOS_CORTES || [];
    const ranking = calcularRankingGrados();
    if (!ranking.length) return;
    if (!state.gradoElegido) {
        state.gradoElegido = ranking[0].grado;
        state.provinciaElegida = ranking[0].provincia;
    }

    const gridTop = $("grid-top-grados");
    if (gridTop) {
        gridTop.innerHTML = "";
        const top3 = ranking.slice(0, 3);
        const etiquetas = ["Recomendación #1", "Recomendación #2", "Recomendación #3"];

        top3.forEach((item, i) => {
            const esActivo = state.gradoElegido === item.grado;
            const numCampus = datos.filter(d => d.grado === item.grado).length;
            const card = document.createElement("div");
            card.className = "glass-card spotlight-card card-hover-lift";
            card.innerHTML = `
                <div>
                    <span class="pill-tag">${etiquetas[i]} · ${item.afinidad}%</span>
                    <h4>${item.grado}</h4>
                    <p class="muted-text mt-05">Disponible en ${numCampus} campus · Corte ref. ${item.nota_corte.toFixed(2)}</p>
                </div>
                <button class="btn ${esActivo ? "btn-primary btn-glow" : "btn-glass"} btn-full">
                    ${esActivo ? "✓ Seleccionado" : "Simular grado"}
                </button>
            `;
            card.querySelector("button").onclick = () => {
                state.gradoElegido = item.grado;
                state.provinciaElegida = item.provincia;
                guardarProgresoLocal();
                renderPaso4();
            };
            gridTop.appendChild(card);
        });

        const totalGradosUnicos = new Set(datos.map(d => d.grado)).size;
        const cardResto = document.createElement("div");
        cardResto.className = "glass-card spotlight-card card-hover-lift";
        cardResto.innerHTML = `
            <div>
                <span class="pill-tag-muted">Buscador y Filtros</span>
                <h4>Buscar entre ${totalGradosUnicos} grados</h4>
                <p class="muted-text mt-05">Filtra por nombre, rama, nota de corte o tipo de universidad</p>
            </div>
            <button class="btn ${state.verCatalogo ? "btn-primary btn-glow" : "btn-glass"} btn-full">
                ${state.verCatalogo ? "Ocultar buscador" : "🔍 Buscar grado"}
            </button>
        `;
        cardResto.querySelector("button").onclick = () => {
            state.verCatalogo = !state.verCatalogo;
            renderCatalogoRamas();
            cardResto.querySelector("button").textContent = state.verCatalogo ? "Ocultar buscador" : "🔍 Buscar grado";
            cardResto.querySelector("button").className = `btn ${state.verCatalogo ? "btn-primary btn-glow" : "btn-glass"} btn-full`;
        };
        gridTop.appendChild(cardResto);
    }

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

function renderCatalogoRamas() {
    const box = $("catalogo-ramas");
    if (!box) return;
    if (!state.verCatalogo) {
        box.classList.add("hidden");
        return;
    }
    box.classList.remove("hidden");

    const datos = window.DATOS_CORTES || [];
    const ramas = ["Todas", ...new Set(datos.map(d => d.rama)).values()].sort((a, b) => (a === "Todas" ? -1 : b === "Todas" ? 1 : a.localeCompare(b, "es")));
    if (!state.ramaActiva || !ramas.includes(state.ramaActiva)) {
        state.ramaActiva = "Todas";
    }

    // Inyectamos panel de buscador + filtros encima de las pestañas de ramas
    let panelFiltros = $("panel-filtros-catalogo");
    if (!panelFiltros) {
        panelFiltros = document.createElement("div");
        panelFiltros.id = "panel-filtros-catalogo";
        panelFiltros.className = "glass-card mb-1";
        panelFiltros.style.padding = "1rem 1.2rem";
        panelFiltros.innerHTML = `
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:0.85rem;align-items:end;">
                <div style="grid-column:span 2;min-width:240px;">
                    <label style="display:block;font-size:0.8rem;opacity:0.8;margin-bottom:0.35rem;">Buscar grado, doble grado o universidad</label>
                    <input type="search" id="input-busqueda-grado" placeholder="🔍 Ej. Medicina, Ingeniería Informática, ADE, Biotecnología..."
                        style="width:100%;padding:0.65rem 0.9rem;border-radius:10px;border:1px solid rgba(255,255,255,0.18);background:rgba(15,23,42,0.8);color:#fff;font-size:0.95rem;">
                </div>
                <div>
                    <label style="display:block;font-size:0.8rem;opacity:0.8;margin-bottom:0.35rem;">Tipo de universidad</label>
                    <select id="filtro-tipo-catalogo"
                        style="width:100%;padding:0.65rem 0.8rem;border-radius:10px;border:1px solid rgba(255,255,255,0.18);background:rgba(15,23,42,0.85);color:#fff;font-size:0.9rem;">
                        <option value="Todas">Pública y Privada</option>
                        <option value="Pública">Solo Pública</option>
                        <option value="Privada">Solo Privada</option>
                    </select>
                </div>
                <div>
                    <label style="display:block;font-size:0.8rem;opacity:0.8;margin-bottom:0.35rem;">
                        Nota de corte máx: <strong id="lbl-corte-max-catalogo">14.00</strong>
                    </label>
                    <input type="range" id="filtro-corte-catalogo" min="5" max="14" step="0.25" value="14" style="width:100%;">
                </div>
                <div>
                    <label style="display:block;font-size:0.8rem;opacity:0.8;margin-bottom:0.35rem;">Ámbito geográfico</label>
                    <select id="filtro-destino-catalogo"
                        style="width:100%;padding:0.65rem 0.8rem;border-radius:10px;border:1px solid rgba(255,255,255,0.18);background:rgba(15,23,42,0.85);color:#fff;font-size:0.9rem;">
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
            <button class="btn ${esActual ? "btn-primary btn-glow" : "btn-glass"} btn-full">
                ${esActual ? "✓ Grado cargado" : "Cargar grado →"}
            </button>
        `;
        c.querySelector("button").onclick = () => {
            state.gradoElegido = gr;
            const matchDest = campusGr.find(d => d.provincia === state.destino);
            state.provinciaElegida = matchDest ? state.destino : campusGr[0].provincia;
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
    let filaRef = campusGrado.find(d => d.provincia === state.provinciaElegida) || campusGrado[0];
    state.provinciaElegida = filaRef.provincia;

    const pondDict = ponderacionesDe(state.gradoElegido, state.provinciaElegida);

    const pond02 = Object.entries(pondDict).filter(([, v]) => v === 0.2).map(([k]) => k).join(", ") || "Ninguna";
    const bannerGrado = $("banner-grado-activo");
    if (bannerGrado) {
        bannerGrado.innerHTML =
            `<strong>Grado activo:</strong> ${state.gradoElegido} (${campusGrado.length} campus en España) · ` +
            `<strong>Campus referencia:</strong> ${filaRef.universidad} (Corte: <strong>${filaRef.nota_corte.toFixed(2)}</strong>) · ` +
            `<strong>Ponderan 0.2:</strong> ${pond02}`;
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
                state.notasObligatorias[asig] = state.notasB2[asig] || 7.5;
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
                guardarProgresoLocal();
                recalcularEBAU(filaRef, obligatorias, pondDict);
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
            };

            const rangeEl = row.querySelector('input[type="range"]');
            if (rangeEl) {
                const spanEl = row.querySelector(".slider-val");
                rangeEl.oninput = e => {
                    const v = parseFloat(e.target.value);
                    state.optativasFijadas[asig].nota = v;
                    spanEl.textContent = v.toFixed(2);
                    guardarProgresoLocal();
                    recalcularEBAU(filaRef, obligatorias, pondDict);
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

    if ($("seg-bach")) {
        const pctBach = Math.min(100, (r.ptsBach / 14) * 100);
        const pctOblig = Math.min(100 - pctBach, (r.ptsOblig / 14) * 100);
        const pctOpt = Math.min(100 - pctBach - pctOblig, (r.ptsOpt / 14) * 100);
        const pctCorte = Math.min(98, Math.max(2, (notaCorte / 14) * 100));

        $("seg-bach").style.width = `${pctBach}%`;
        $("seg-oblig").style.width = `${pctOblig}%`;
        $("seg-opt").style.width = `${pctOpt}%`;
        $("score-cutoff-marker").style.left = `${pctCorte}%`;
        $("cutoff-flag-label").textContent = `Corte ${notaCorte.toFixed(2)}`;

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
        mostrar("No necesaria", "ok", `Objetivo superado: con tus notas fijadas ya alcanzas ${r.notaActual.toFixed(2)} puntos (el corte es ${notaCorte.toFixed(2)}).`);
    } else if (!r.libres.length || r.notaTecho < notaCorte - 1e-9) {
        mostrar("Inalcanzable", "err", `Techo insuficiente: como máximo llegarías a ${r.notaTecho.toFixed(2)} (faltan ${(notaCorte - r.notaTecho).toFixed(2)} pts).`);
        necesitaPlanB = true;
    } else {
        let c = 500;
        while (c < 1000 && r.notaConLibres(c / 100) < notaCorte - 1e-9) c++;
        const req = (c / 100).toFixed(2);
        mostrar(`${req} / 10`, "warn", `Necesitas al menos un ${req} sobre 10 en las asignaturas específicas libres para alcanzar el corte de ${notaCorte.toFixed(2)}.`);
        if (c >= 900) necesitaPlanB = true;
    }

    const datos = window.DATOS_CORTES || [];
    if (planBBox && gridPlanB && necesitaPlanB && r.tieneAcceso) {
        const pool = state.destino === "Todas"
            ? datos
            : datos.filter(d => d.provincia === state.destino);
        const candidatos = (pool.length ? pool : datos)
            .filter(d => d.grado !== state.gradoElegido)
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
                        <span class="pill-tag">${alt.rama}</span>
                        <h4>${alt.grado}</h4>
                        <p class="muted-text mt-05">${alt.universidad.split("(")[0].trim()} · Corte: <strong>${alt.nota_corte.toFixed(2)}</strong></p>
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
// PASO 5: MAPA CON BUSCADOR DE GRADOS + FICHA + COMPARADOR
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
        const card = document.createElement("div");
        card.className = "glass-card spotlight-card";
        card.innerHTML = `
            <div>
                <span class="${ficha.tipo_universidad === "Pública" ? "pill-tag" : "pill-tag-muted"}">${ficha.provincia} · ${ficha.tipo_universidad}</span>
                <h4>${ficha.universidad.split("(")[0].trim()}</h4>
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

    if (vistaFicha) {
        vistaFicha.classList.add("hidden");
        vistaFicha.classList.remove("anim-expand");
    }

    if (vistaMapa) {
        vistaMapa.classList.remove("hidden", "anim-prev");
        void vistaMapa.offsetWidth;
        vistaMapa.classList.add("anim-prev");
    }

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

    const bc = $("breadcrumb-campus");
    if (bc) bc.textContent = `${ficha.provincia} · Universidad ${ficha.tipo_universidad}`;

    const btnFav = $("btn-toggle-favorito-ficha");
    if (btnFav) {
        const actualizarBotonFav = () => {
            const existe = state.favoritos.some(f => idCampusUnico(f) === idCampusUnico(ficha));
            btnFav.textContent = existe ? "★ Guardado en comparador" : "⭐ Guardar en comparador";
            btnFav.className = `btn ${existe ? "btn-primary btn-glow" : "btn-glass"}`;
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
                ${otros.map((o, i) => `
                    <div class="glass-card spotlight-card stagger-item" style="animation-delay: ${Math.min(i * 45, 450)}ms">
                        <div>
                            <span class="pill-tag">${o.rama}</span>
                            <h4>${o.grado}</h4>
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
                    <span class="${ficha.tipo_universidad === "Pública" ? "pill-tag" : "pill-tag-muted"}">Universidad ${ficha.tipo_universidad} · ${ficha.provincia}</span>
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
    if (vistaFicha) {
        vistaFicha.classList.remove("hidden", "anim-expand");
        void vistaFicha.offsetWidth;
        vistaFicha.classList.add("anim-expand");
    }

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
    if (!selectGrado) return;

    const gradosUnicos = ["Todos los grados", ...new Set(datos.map(d => d.grado))].sort((a, b) => {
        if (a === "Todos los grados") return -1;
        if (b === "Todos los grados") return 1;
        return a.localeCompare(b, "es");
    });

    // Añadimos un buscador rápido encima del desplegable del mapa para no hacer scroll entre 3.000 opciones
    let inputBusqMapa = $("buscador-grado-mapa");
    if (!inputBusqMapa) {
        inputBusqMapa = document.createElement("input");
        inputBusqMapa.id = "buscador-grado-mapa";
        inputBusqMapa.type = "search";
        inputBusqMapa.placeholder = "🔍 Buscar grado en el mapa...";
        inputBusqMapa.style.cssText = "width:100%;padding:0.55rem 0.8rem;margin-bottom:0.45rem;border-radius:9px;border:1px solid rgba(255,255,255,0.18);background:rgba(15,23,42,0.85);color:#fff;font-size:0.88rem;";
        selectGrado.parentNode.insertBefore(inputBusqMapa, selectGrado);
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
        if ($("mapa-leaflet")) $("mapa-leaflet").textContent = "No se ha podido cargar el mapa. Revisa tu conexión y recarga la página.";
        return;
    }

    if (!state.mapaLeaflet) {
        state.mapaLeaflet = L.map("mapa-leaflet", {
            center: [40.45, -3.70],
            zoom: 6
        });
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(state.mapaLeaflet);
        state.marcadoresLayer = L.layerGroup().addTo(state.mapaLeaflet);
    }

    const pintarMarcadores = () => {
        state.marcadoresLayer.clearLayers();
        const gFiltro = selectGrado.value;
        const tFiltro = selectTipo ? selectTipo.value : "Todas";
        const pMax = sliderPrecio ? parseInt(sliderPrecio.value, 10) : 22000;
        if (labelPrecio) labelPrecio.textContent = pMax >= 22000 ? "Sin límite" : `Hasta ${pMax.toLocaleString("es-ES")} €`;

        let filtrados = datos.filter(d => {
            const okG = gFiltro === "Todos los grados" || d.grado === gFiltro;
            const okT = tFiltro === "Todas" || d.tipo_universidad === tFiltro;
            const okP = (Number(d.precio_anual_eur) || 0) <= pMax;
            const lat = parseFloat(d.lat);
            const lon = parseFloat(d.lon);
            return okG && okT && okP && !isNaN(lat) && !isNaN(lon);
        });

        if (gFiltro === "Todos los grados") {
            const centrosVistos = new Set();
            filtrados = filtrados.filter(d => {
                if (centrosVistos.has(d.universidad)) return false;
                centrosVistos.add(d.universidad);
                return true;
            });
        }

        filtrados.forEach(fila => {
            const lat = parseFloat(fila.lat);
            const lon = parseFloat(fila.lon);
            const colorPin = fila.tipo_universidad === "Pública" ? "#3B82F6" : "#F59E0B";
            const iconoCustom = L.divIcon({
                className: "custom-pin",
                html: `<div style="width:18px;height:18px;border-radius:50%;background:${colorPin};border:2.5px solid #fff;box-shadow:0 0 14px ${colorPin};cursor:pointer;"></div>`,
                iconSize: [18, 18],
                iconAnchor: [9, 9]
            });

            const marker = L.marker([lat, lon], { icon: iconoCustom })
                .bindTooltip(`${fila.universidad} · ${fila.grado} (${fila.precio_anual_eur} €/año)`);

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
    setTimeout(() => state.mapaLeaflet.invalidateSize(true), 580);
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
            <div class="input-row" style="flex-direction:column; align-items:flex-start; gap:0.2rem;">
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
