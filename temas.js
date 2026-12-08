// ==========================================================================
// UNIPATH · CINEMÁTICA INTEGRADA + ESCENARIO CAMPUS UNIVERSITARIO
// ==========================================================================
(function () {
    let rafFxId = null;

    const style = document.createElement("style");
    style.id = "unipath-campus-principal-css";
    style.textContent = `
        /* 1. ANULAR SOLO LA ANTIGUA INTRO SIN OCULTAR EL CANVAS DEL MAPA */
        #intro-sky-overlay,
        .intro-sky-overlay,
        #btn-skip-intro,
        #intro-canvas,
        #cielo-vivo,
        #capa-efectos {
            display: none !important;
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none !important;
        }
        #mapa-leaflet canvas,
        .leaflet-container canvas {
            display: block !important;
            opacity: 1 !important;
            visibility: visible !important;
        }

        /* 2. FONDO PRINCIPAL DEL CAMPUS CON PARALLAX 3D */
        #campus-cine-bg {
            position: fixed;
            inset: -4%;
            width: 108%;
            height: 108%;
            z-index: 0;
            pointer-events: none;
            overflow: hidden;
            background: #140e1d;
        }
        #campus-cine-bg img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            filter: saturate(1.1) contrast(1.06) brightness(0.54);
            transition: transform 0.22s ease-out;
            will-change: transform;
        }
        #campus-cine-bg::after {
            content: "";
            position: absolute;
            inset: 0;
            background:
                radial-gradient(circle at 50% 35%, rgba(251, 191, 36, 0.14), transparent 58%),
                linear-gradient(180deg, rgba(16, 14, 30, 0.58) 0%, rgba(16, 14, 30, 0.45) 55%, rgba(10, 9, 20, 0.88) 100%);
        }

        /* 3. CANVAS DE RAYOS DE SOL, HOJAS DE ARCE Y ESTELA DEL CURSOR */
        #campus-fx-canvas {
            position: fixed;
            inset: 0;
            width: 100vw;
            height: 100vh;
            z-index: 1;
            pointer-events: none;
        }

        /* 4. ENCABEZADO EDITORIAL SUPERIOR SIN EMOJIS */
        #unipath-bienvenida-top {
            position: fixed;
            top: 22px;
            left: calc(50% + 32px);
            transform: translateX(-50%) translateY(-8px);
            z-index: 2500;
            pointer-events: none;
            text-align: center;
            padding: 9px 26px;
            border-radius: 999px;
            background: rgba(14, 11, 24, 0.68);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(251, 191, 36, 0.28);
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.48);
            opacity: 0;
            transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1),
                        transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
        }
        #unipath-bienvenida-top.visible {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        #unipath-bienvenida-top.salida {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px);
        }
        #unipath-bienvenida-top .unipath-eyebrow {
            display: block;
            font-size: 0.64rem;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            color: rgba(253, 230, 138, 0.72);
            font-weight: 600;
            margin-bottom: 2px;
        }
        #unipath-bienvenida-top .unipath-titulo {
            margin: 0;
            font-size: clamp(1.05rem, 2vw, 1.5rem);
            font-weight: 700;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #fef3c7;
        }
        #unipath-bienvenida-top .unipath-titulo span {
            color: #fbbf24;
        }

        /* 5. VÍDEO DE ENTRADA INTEGRADO (NO TAPA EL MENÚ IZQUIERDO) */
        #campus-cine-intro {
            position: fixed;
            top: 0;
            right: 0;
            bottom: 0;
            left: 68px;
            z-index: 2200;
            background: #080712;
            overflow: hidden;
            opacity: 1;
            transition: opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1);
        }
        #campus-cine-intro.desvanecer {
            opacity: 0 !important;
            pointer-events: none !important;
        }
        #video-campus-entrada {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        #campus-cine-intro::after {
            content: "";
            position: absolute;
            inset: 0;
            pointer-events: none;
            background: linear-gradient(180deg, rgba(10, 8, 20, 0.35) 0%, transparent 25%, transparent 75%, rgba(10, 8, 20, 0.65) 100%);
            box-shadow: inset 0 0 90px rgba(0, 0, 0, 0.5);
        }

        /* BOTÓN EDITORIAL DISCRETO PARA SALTAR INTRO */
        #btn-saltar-cinematica {
            position: absolute;
            bottom: 26px;
            right: 28px;
            z-index: 10;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 8px 16px;
            border-radius: 8px;
            background: rgba(14, 11, 24, 0.65);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border: 1px solid rgba(254, 243, 199, 0.22);
            color: rgba(254, 243, 199, 0.86);
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 0.74rem;
            font-weight: 600;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            cursor: pointer;
            transition: border-color 0.25s ease, color 0.25s ease, background 0.25s ease;
        }
        #btn-saltar-cinematica:hover {
            background: rgba(28, 20, 44, 0.88);
            border-color: rgba(251, 191, 36, 0.65);
            color: #fbbf24;
        }
        #btn-saltar-cinematica svg {
            width: 13px;
            height: 13px;
            stroke: currentColor;
            transition: transform 0.25s ease;
        }
        #btn-saltar-cinematica:hover svg {
            transform: translateX(2px);
        }

        /* 6. PALETA PRINCIPAL UNIVERSITARIA (BURDEOS · COBALTO · ORO OTOÑO) */
        body {
            --cyan-accent: #fbbf24 !important;
            --primary-glow: rgba(251, 191, 36, 0.35) !important;
            background: #140e1d !important;
        }
        body .glass-card {
            background: linear-gradient(160deg, rgba(24, 18, 38, 0.82), rgba(13, 11, 24, 0.92)) !important;
            border: 1px solid rgba(251, 191, 36, 0.24) !important;
            box-shadow: 0 18px 42px rgba(5, 4, 14, 0.62), inset 0 1px 0 rgba(254, 243, 199, 0.1) !important;
        }
        body .btn-primary {
            background: linear-gradient(135deg, #9f1239 0%, #7f1d1d 100%) !important;
            border: 1px solid rgba(251, 191, 36, 0.65) !important;
            color: #fef3c7 !important;
            box-shadow: 0 8px 24px rgba(159, 18, 57, 0.42) !important;
        }
        body .btn-primary:hover {
            background: linear-gradient(135deg, #be123c 0%, #991b1b 100%) !important;
            transform: translateY(-1px);
        }
        body .pill-tag {
            background: rgba(251, 191, 36, 0.14) !important;
            color: #fde68a !important;
            border: 1px solid rgba(251, 191, 36, 0.36) !important;
        }

        @media (max-width: 720px) {
            #campus-cine-intro {
                left: 0;
                bottom: 64px;
            }
            #unipath-bienvenida-top {
                left: 50%;
                top: 14px;
                padding: 8px 18px;
            }
        }
    `;
    document.head.appendChild(style);

    const IMAGEN_RESPALDO = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2000&q=90";
    const bgWrap = document.createElement("div");
    bgWrap.id = "campus-cine-bg";
    const bgImg = document.createElement("img");
    bgImg.id = "campus-cine-img";
    bgImg.src = "./media/campus_fondo.jpg";
    bgImg.alt = "Campus Universitario";
    bgImg.onerror = () => { bgImg.src = IMAGEN_RESPALDO; };
    bgWrap.appendChild(bgImg);

    const fxCanvas = document.createElement("canvas");
    fxCanvas.id = "campus-fx-canvas";
    const fxCtx = fxCanvas.getContext("2d");

    const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, active: false };
    const estelaCursor = [];
    const hojasBokeh = [];

    window.addEventListener("mousemove", e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;

        const dx = ((e.clientX / window.innerWidth) - 0.5) * -22;
        const dy = ((e.clientY / window.innerHeight) - 0.5) * -14;
        bgImg.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.04)`;

        const tonos = ["#fde047", "#fb923c", "#f97316", "#38bdf8"];
        for (let i = 0; i < 2; i++) {
            estelaCursor.push({
                x: e.clientX + (Math.random() - 0.5) * 12,
                y: e.clientY + (Math.random() - 0.5) * 12,
                vx: (Math.random() - 0.5) * 1.8,
                vy: -0.6 - Math.random() * 1.4,
                r: 3 + Math.random() * 5,
                rot: Math.random() * 6,
                vrot: (Math.random() - 0.5) * 0.14,
                life: 1,
                isLeaf: Math.random() > 0.45,
                color: tonos[Math.floor(Math.random() * tonos.length)]
            });
        }
    });

    window.addEventListener("mousedown", e => {
        const tonos = ["#fde047", "#f97316", "#e11d48", "#3b82f6"];
        for (let i = 0; i < 22; i++) {
            const ang = (Math.PI * 2 * i) / 22;
            const spd = 2 + Math.random() * 4.5;
            estelaCursor.push({
                x: e.clientX,
                y: e.clientY,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 1.2,
                r: 4 + Math.random() * 6,
                rot: Math.random() * 6,
                vrot: (Math.random() - 0.5) * 0.2,
                life: 1.2,
                isLeaf: true,
                color: tonos[i % tonos.length]
            });
        }
    });

    function iniciarEfectosCampus() {
        if (rafFxId) cancelAnimationFrame(rafFxId);
        const resize = () => {
            fxCanvas.width = window.innerWidth;
            fxCanvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        if (!hojasBokeh.length) {
            const tonos = ["rgba(251,191,36,0.75)", "rgba(249,115,22,0.75)", "rgba(225,29,72,0.65)", "rgba(254,240,138,0.65)"];
            for (let i = 0; i < 36; i++) {
                const depth = 0.45 + Math.random() * 1.15;
                hojasBokeh.push({
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * window.innerHeight,
                    vy: (0.45 + Math.random() * 0.9) * depth,
                    vx: (Math.random() - 0.5) * 0.7,
                    size: 5 * depth,
                    rot: Math.random() * 6,
                    vrot: (Math.random() - 0.5) * 0.04,
                    color: tonos[i % tonos.length]
                });
            }
        }

        const loop = now => {
            const w = fxCanvas.width;
            const h = fxCanvas.height;
            fxCtx.clearRect(0, 0, w, h);

            fxCtx.save();
            fxCtx.globalCompositeOperation = "screen";
            for (let r = 0; r < 4; r++) {
                const baseX = w * (0.28 + r * 0.15) + Math.sin(now * 0.0005 + r) * 35;
                const rayGrad = fxCtx.createLinearGradient(baseX, 0, baseX + 140, h * 0.85);
                rayGrad.addColorStop(0, "rgba(254, 243, 199, 0.09)");
                rayGrad.addColorStop(1, "rgba(254, 243, 199, 0)");
                fxCtx.fillStyle = rayGrad;
                fxCtx.beginPath();
                fxCtx.moveTo(baseX - 45, 0);
                fxCtx.lineTo(baseX + 55, 0);
                fxCtx.lineTo(baseX + 240, h * 0.85);
                fxCtx.lineTo(baseX - 90, h * 0.85);
                fxCtx.closePath();
                fxCtx.fill();
            }
            fxCtx.restore();

            hojasBokeh.forEach(hb => {
                hb.y += hb.vy;
                hb.x += hb.vx + Math.sin(now * 0.0012 + hb.rot) * 0.45;
                hb.rot += hb.vrot;
                if (hb.y > h + 20) { hb.y = -15; hb.x = Math.random() * w; }

                fxCtx.save();
                fxCtx.translate(hb.x, hb.y);
                fxCtx.rotate(hb.rot);
                fxCtx.fillStyle = hb.color;
                fxCtx.beginPath();
                fxCtx.ellipse(0, 0, hb.size, hb.size * 0.52, 0, 0, Math.PI * 2);
                fxCtx.fill();
                fxCtx.restore();
            });

            if (mouse.active) {
                const halo = fxCtx.createRadialGradient(mouse.x, mouse.y, 2, mouse.x, mouse.y, 110);
                halo.addColorStop(0, "rgba(251, 191, 36, 0.22)");
                halo.addColorStop(1, "rgba(251, 191, 36, 0)");
                fxCtx.fillStyle = halo;
                fxCtx.beginPath();
                fxCtx.arc(mouse.x, mouse.y, 110, 0, Math.PI * 2);
                fxCtx.fill();
            }

            for (let i = estelaCursor.length - 1; i >= 0; i--) {
                const p = estelaCursor[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.04;
                p.rot += p.vrot;
                p.life -= 0.025;
                if (p.life <= 0) {
                    estelaCursor.splice(i, 1);
                    continue;
                }
                fxCtx.save();
                fxCtx.globalAlpha = Math.max(0, p.life);
                fxCtx.translate(p.x, p.y);
                fxCtx.rotate(p.rot);
                fxCtx.fillStyle = p.color;
                if (p.isLeaf) {
                    fxCtx.beginPath();
                    fxCtx.ellipse(0, 0, p.r, p.r * 0.52, 0, 0, Math.PI * 2);
                    fxCtx.fill();
                } else {
                    fxCtx.beginPath();
                    fxCtx.arc(0, 0, p.r * 0.45, 0, Math.PI * 2);
                    fxCtx.fill();
                }
                fxCtx.restore();
            }

            rafFxId = requestAnimationFrame(loop);
        };
        rafFxId = requestAnimationFrame(loop);
    }

    function eliminarAntiguaIntro() {
        document.querySelectorAll("#intro-sky-overlay, .intro-sky-overlay, #cielo-vivo, #capa-efectos").forEach(el => el.remove());
    }

    function lanzarCinematicaEntrada() {
        eliminarAntiguaIntro();

        const cineIntro = document.createElement("div");
        cineIntro.id = "campus-cine-intro";
        cineIntro.innerHTML = `
            <video id="video-campus-entrada" src="./media/campus_entrada.mp4" muted playsinline autoplay preload="auto"></video>
            <button type="button" id="btn-saltar-cinematica" aria-label="Saltar introducción">
                <span>Saltar intro</span>
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
            </button>
        `;
        document.body.appendChild(cineIntro);

        const cartelTop = document.createElement("header");
        cartelTop.id = "unipath-bienvenida-top";
        cartelTop.innerHTML = `
            <span class="unipath-eyebrow">Acceso Universitario · EBAU</span>
            <h1 class="unipath-titulo">Bienvenido a <span>UNIPATH</span></h1>
        `;
        document.body.appendChild(cartelTop);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => cartelTop.classList.add("visible"));
        });

        const videoEl = cineIntro.querySelector("#video-campus-entrada");
        const btnSaltar = cineIntro.querySelector("#btn-saltar-cinematica");
        let desvaneciendo = false;

        const iniciarDesvanecido = () => {
            if (desvaneciendo) return;
            desvaneciendo = true;
            clearTimeout(timerRespaldo);
            eliminarAntiguaIntro();

            cineIntro.classList.add("desvanecer");
            cartelTop.classList.remove("visible");
            cartelTop.classList.add("salida");

            setTimeout(() => {
                if (videoEl) videoEl.pause();
                cineIntro.remove();
                cartelTop.remove();
            }, 850);
        };

        if (btnSaltar) {
            btnSaltar.onclick = iniciarDesvanecido;
        }

        document.querySelectorAll(".nav-drop-item").forEach(item => {
            item.addEventListener("click", () => {
                if (!item.disabled) iniciarDesvanecido();
            });
        });

        if (videoEl) {
            videoEl.currentTime = 0;
            videoEl.ontimeupdate = () => {
                if (videoEl.duration && (videoEl.duration - videoEl.currentTime) <= 0.65) {
                    iniciarDesvanecido();
                }
            };
            videoEl.onended = iniciarDesvanecido;
            videoEl.onerror = iniciarDesvanecido;
            videoEl.play().catch(iniciarDesvanecido);
        }

        const timerRespaldo = setTimeout(iniciarDesvanecido, 4200);
    }

    function montar() {
        eliminarAntiguaIntro();
        document.body.insertBefore(fxCanvas, document.body.firstChild);
        document.body.insertBefore(bgWrap, document.body.firstChild);

        iniciarEfectosCampus();
        lanzarCinematicaEntrada();
    }

    if (document.body) montar();
    else window.addEventListener("DOMContentLoaded", montar);

    window.UNIPATH_TEMAS = { lanzarCinematicaEntrada };
})();
