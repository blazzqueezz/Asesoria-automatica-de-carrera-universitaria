// ==========================================================================
// UNIPATH · CINEMÁTICA DE ENTRADA LIMPIA + ESCENARIO CAMPUS UNIVERSITARIO
// ==========================================================================
(function () {
    let rafFxId = null;

    const style = document.createElement("style");
    style.id = "unipath-campus-principal-css";
    style.textContent = `
        /* 1. ANULAR LA ANTIGUA INTRO DE CIELO/PALOMAS Y SUS LIENZOS */
        #intro-sky-overlay,
        .intro-sky-overlay,
        #btn-skip-intro,
        #intro-canvas,
        #cielo-vivo,
        #capa-efectos,
        body canvas:not(#campus-fx-canvas) {
            display: none !important;
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none !important;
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
            filter: saturate(1.12) contrast(1.06) brightness(0.56);
            transition: transform 0.22s ease-out;
            will-change: transform;
        }
        #campus-cine-bg::after {
            content: "";
            position: absolute;
            inset: 0;
            background:
                radial-gradient(circle at 50% 35%, rgba(251, 191, 36, 0.16), transparent 58%),
                linear-gradient(180deg, rgba(16, 14, 30, 0.55) 0%, rgba(16, 14, 30, 0.42) 55%, rgba(10, 9, 20, 0.86) 100%);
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
            top: 26px;
            left: 50%;
            transform: translateX(-50%) translateY(-8px);
            z-index: 100000;
            pointer-events: none;
            text-align: center;
            padding: 10px 28px;
            border-radius: 999px;
            background: rgba(14, 11, 24, 0.62);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border: 1px solid rgba(251, 191, 36, 0.3);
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
            font-size: 0.66rem;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            color: rgba(253, 230, 138, 0.72);
            font-weight: 600;
            margin-bottom: 2px;
        }
        #unipath-bienvenida-top .unipath-titulo {
            margin: 0;
            font-size: clamp(1.15rem, 2.2vw, 1.65rem);
            font-weight: 700;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #fef3c7;
            text-shadow: 0 2px 18px rgba(251, 191, 36, 0.22);
        }
        #unipath-bienvenida-top .unipath-titulo span {
            color: #fbbf24;
        }

        /* 5. VÍDEO DE ENTRADA A PANTALLA COMPLETA (LIMPIO + DESVANECIDO SUAVE) */
        #campus-cine-intro {
            position: fixed;
            inset: 0;
            z-index: 99999;
            background: #080712;
            overflow: hidden;
            opacity: 1;
            transform: scale(1);
            transition: opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1),
                        transform 0.95s cubic-bezier(0.22, 1, 0.36, 1);
        }
        #campus-cine-intro.desvanecer {
            opacity: 0 !important;
            transform: scale(1.06);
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
            box-shadow: inset 0 0 110px rgba(0, 0, 0, 0.55);
        }

        /* 6. PALETA PRINCIPAL UNIVERSITARIA (BURDEOS · COBALTO · ORO OTOÑO) */
        body {
            --cyan-accent: #fbbf24 !important;
            --primary-glow: rgba(251, 191, 36, 0.38) !important;
            background: #140e1d !important;
        }
        body .glass-card {
            background: linear-gradient(160deg, rgba(28, 20, 44, 0.76), rgba(14, 12, 26, 0.88)) !important;
            border: 1px solid rgba(251, 191, 36, 0.34) !important;
            box-shadow: 0 18px 42px rgba(5, 4, 14, 0.68), inset 0 1px 0 rgba(254, 243, 199, 0.16) !important;
        }
        body .btn-primary {
            background: linear-gradient(135deg, #9f1239 0%, #7f1d1d 100%) !important;
            border: 1px solid rgba(251, 191, 36, 0.75) !important;
            color: #fef3c7 !important;
            box-shadow: 0 8px 24px rgba(159, 18, 57, 0.48) !important;
        }
        body .btn-primary:hover {
            background: linear-gradient(135deg, #be123c 0%, #991b1b 100%) !important;
            transform: translateY(-1px);
        }
        body .pill-tag {
            background: rgba(251, 191, 36, 0.18) !important;
            color: #fde68a !important;
            border: 1px solid rgba(251, 191, 36, 0.45) !important;
        }
    `;
    document.head.appendChild(style);

    // Escenario de fondo con ./media/campus_fondo.jpg
    const IMAGEN_RESPALDO = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2000&q=90";
    const bgWrap = document.createElement("div");
    bgWrap.id = "campus-cine-bg";
    const bgImg = document.createElement("img");
    bgImg.id = "campus-cine-img";
    bgImg.src = "./media/campus_fondo.jpg";
    bgImg.alt = "Campus Universitario";
    bgImg.onerror = () => { bgImg.src = IMAGEN_RESPALDO; };
    bgWrap.appendChild(bgImg);

    // Canvas de rayos de sol, hojas de arce y estela del cursor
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
        cineIntro.innerHTML = `<video id="video-campus-entrada" src="./media/campus_entrada.mp4" muted playsinline autoplay preload="auto"></video>`;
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
            }, 880);
        };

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

        const timerRespaldo = setTimeout(iniciarDesvanecido, 3800);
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