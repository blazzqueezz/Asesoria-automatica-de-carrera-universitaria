// AMBIENTE DE TODA LA WEB: cielo vivo, bandadas, títulos y estela del cursor
(function () {
    function ala(ctx, s, ang, color, punta) {
        ctx.save();
        ctx.scale(1, Math.sin(ang));
        const gr = ctx.createLinearGradient(0, 0, 0, -s * 2);
        gr.addColorStop(0, color);
        gr.addColorStop(0.65, color);
        gr.addColorStop(1, punta);
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.moveTo(s * 0.45, 0);
        ctx.quadraticCurveTo(s * 0.5, -s * 1.1, -s * 0.35, -s * 2.05);
        for (let i = 0; i < 5; i++) {                       // plumas primarias
            const x = -s * (0.35 + i * 0.17), y = -s * (2.05 - i * 0.37);
            ctx.lineTo(x - s * 0.28, y + s * 0.12);
            ctx.lineTo(x - s * 0.12, y + s * 0.3);
        }
        ctx.lineTo(-s * 0.55, 0);
        ctx.fill();
        ctx.restore();
    }

    function paloma(ctx, x, y, s, fase, giro) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(giro);
        const aleteo = Math.sin(fase) * 1.25 + 0.2;
        ala(ctx, s * 0.9, aleteo * 0.85, "#4d5468", "#1f2433");
        ctx.fillStyle = "#3b4153";                           // cola
        ctx.beginPath();
        ctx.moveTo(-s * 0.7, -s * 0.12);
        ctx.lineTo(-s * 1.75, -s * 0.22);
        ctx.lineTo(-s * 1.7, s * 0.28);
        ctx.lineTo(-s * 0.7, s * 0.2);
        ctx.fill();
        const cuerpo = ctx.createLinearGradient(0, -s * 0.5, 0, s * 0.5);
        cuerpo.addColorStop(0, "#6d7589");
        cuerpo.addColorStop(0.55, "#9aa2b5");
        cuerpo.addColorStop(1, "#e5c4b8");                   // reflejo cálido del atardecer
        ctx.fillStyle = cuerpo;
        ctx.beginPath();
        ctx.ellipse(0, 0, s, s * 0.43, -0.05, 0, 7);
        ctx.fill();
        ctx.fillStyle = "#5d6a7e";
        ctx.beginPath();
        ctx.ellipse(s * 0.8, -s * 0.22, s * 0.36, s * 0.26, -0.55, 0, 7);
        ctx.fill();
        ctx.fillStyle = "rgba(100,190,160,0.35)";            // irisado del cuello
        ctx.beginPath();
        ctx.ellipse(s * 0.82, -s * 0.2, s * 0.2, s * 0.17, -0.55, 0, 7);
        ctx.fill();
        ctx.fillStyle = "#535c70";
        ctx.beginPath();
        ctx.arc(s * 1.08, -s * 0.4, s * 0.23, 0, 7);
        ctx.fill();
        ctx.fillStyle = "#2a2d38";
        ctx.beginPath();
        ctx.moveTo(s * 1.26, -s * 0.46);
        ctx.lineTo(s * 1.55, -s * 0.34);
        ctx.lineTo(s * 1.25, -s * 0.3);
        ctx.fill();
        ctx.fillStyle = "#ff9b45";
        ctx.beginPath();
        ctx.arc(s * 1.13, -s * 0.44, Math.max(0.8, s * 0.045), 0, 7);
        ctx.fill();
        ala(ctx, s, aleteo, "#8c94a8", "#272c3d");
        ctx.restore();
    }

    window.dibujarPaloma = paloma;

    const rnd = (a, b) => a + Math.random() * (b - a);
    const cielo = document.getElementById("cielo-vivo");
    const capa = document.getElementById("capa-efectos");
    const boton = document.getElementById("btn-animaciones");
    const bg = cielo.getContext("2d");
    const fg = capa.getContext("2d");
    const raton = matchMedia("(pointer: fine)").matches;

    let activo = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
        const guardado = localStorage.getItem("unipath-animaciones");
        if (guardado) activo = guardado === "si";
    } catch (e) { /* sin almacenamiento: se usa la preferencia del sistema */ }

    let W, H, dpr, degradado, ciudad, nubes = [], aves = [], aviones = [];
    let bandada = [], plumas = [], estela = [];

    function crearNube(ancho) {
        const c = Object.assign(document.createElement("canvas"), { width: ancho, height: ancho * 0.36 });
        const g = c.getContext("2d");
        for (let i = 0; i < 70; i++) {
            const x = c.width / 2 + rnd(-1, 1) * Math.random() * c.width * 0.38;
            const y = c.height * 0.55 + rnd(-1, 1) * Math.random() * c.height * 0.22;
            const radio = rnd(c.height * 0.1, c.height * 0.24);
            const gr = g.createRadialGradient(x, y, 0, x, y, radio);
            gr.addColorStop(0, y < c.height * 0.53 ? "rgba(255,190,170,0.17)" : "rgba(140,100,160,0.17)");
            gr.addColorStop(1, "rgba(150,100,150,0)");
            g.fillStyle = gr;
            g.fillRect(x - radio, y - radio, radio * 2, radio * 2);
        }
        return c;
    }

    function preparar() {
        dpr = Math.min(2, window.devicePixelRatio || 1);
        W = window.innerWidth;
        H = window.innerHeight;
        cielo.width = W; cielo.height = H;
        capa.width = W * dpr; capa.height = H * dpr;

        degradado = bg.createLinearGradient(0, 0, 0, H);
        [[0, "#070d22"], [0.45, "#18234a"], [0.72, "#4a3560"], [0.9, "#8d5160"], [1, "#b87358"]]
            .forEach(([p, c]) => degradado.addColorStop(p, c));
        nubes = Array.from({ length: 6 }, () => {
            const ancho = rnd(320, 620);
            return { img: crearNube(ancho), x: rnd(-200, W), y: rnd(0, H * 0.6), v: rnd(4, 14) };
        });

        ciudad = Object.assign(document.createElement("canvas"), { width: W, height: H });
        const g = ciudad.getContext("2d");
        [["#2c2750", 0.2, 0.04], ["#0b1022", 0.14, 0.1]].forEach(([color, alto, luces]) => {
            for (let x = -10; x < W;) {
                const ancho = rnd(28, 80), h = H * rnd(alto * 0.35, alto);
                g.fillStyle = color;
                g.fillRect(x, H - h, ancho, h);
                if (Math.random() < 0.2) g.fillRect(x + ancho / 2, H - h - 22, 2, 22);
                for (let y = H - h + 8; y < H - 5; y += 10) {
                    for (let wx = x + 5; wx < x + ancho - 6; wx += 9) {
                        if (Math.random() < luces) { g.fillStyle = "rgba(255,200,130,0.55)"; g.fillRect(wx, y, 3, 4); }
                    }
                }
                x += ancho + 1;
            }
        });

        aves = Array.from({ length: 11 }, () => ({ x: rnd(0, W), y: rnd(H * 0.05, H * 0.65), v: rnd(30, 80), s: rnd(4, 9), f: rnd(6, 10), fase: rnd(0, 6) }));
        aviones = [{ x: rnd(0, W), y: H * 0.16, v: 38 }, { x: rnd(0, W), y: H * 0.38, v: -22 }];
        pintarCielo(0, 0);
    }

    function pintarCielo(t, dt) {
        bg.fillStyle = degradado;
        bg.fillRect(0, 0, W, H);
        nubes.forEach(n => {
            n.x += n.v * dt;
            if (n.x > W) n.x = -n.img.width;
            bg.drawImage(n.img, n.x, n.y);
        });
        aviones.forEach(a => {
            a.x += a.v * dt;
            if (a.x > W + 260) a.x = -60;
            if (a.x < -260) a.x = W + 60;
            const d = Math.sign(a.v);
            const gr = bg.createLinearGradient(a.x - d * 220, 0, a.x, 0);
            gr.addColorStop(0, "rgba(255,210,200,0)");
            gr.addColorStop(1, "rgba(255,225,215,0.4)");
            bg.fillStyle = gr;
            bg.fillRect(Math.min(a.x, a.x - d * 220), a.y, 220, 1.5);
            bg.fillStyle = "#c9b8cc";
            bg.beginPath(); bg.ellipse(a.x, a.y, 13, 2.6, 0, 0, 7); bg.fill();
            bg.beginPath(); bg.moveTo(a.x + d * 2, a.y); bg.lineTo(a.x - d * 8, a.y + 8); bg.lineTo(a.x - d * 4, a.y); bg.fill();
            bg.fillStyle = Math.floor(t * 2) % 2 ? "#ff6b6b" : "#7a3345";
            bg.fillRect(a.x - d * 8, a.y + 7, 3, 3);
        });
        bg.strokeStyle = "rgba(205,190,220,0.55)";
        bg.lineCap = "round";
        aves.forEach(a => {
            a.x += a.v * dt;
            if (a.x > W + 20) { a.x = -20; a.y = rnd(H * 0.05, H * 0.65); }
            const y = a.y + Math.sin(t + a.fase) * 10, b = Math.sin(t * a.f + a.fase) * a.s * 0.7;
            bg.lineWidth = Math.max(1, a.s * 0.18);
            bg.beginPath();
            bg.moveTo(a.x - a.s, y - b);
            bg.quadraticCurveTo(a.x - a.s * 0.4, y - a.s * 0.4, a.x, y);
            bg.quadraticCurveTo(a.x + a.s * 0.4, y - a.s * 0.4, a.x + a.s, y - b);
            bg.stroke();
        });
        bg.drawImage(ciudad, 0, 0);
    }

    // Bandada que cruza la pantalla al cambiar de apartado
    function lanzarBandada(direccion = 1, cantidad = 22) {
        if (!activo) return;
        const base = rnd(H * 0.25, H * 0.7);
        for (let i = 0; i < cantidad; i++) {
            bandada.push({
                x: direccion > 0 ? -rnd(30, W * 0.45) : W + rnd(30, W * 0.45),
                y: base + rnd(-H * 0.22, H * 0.22),
                vx: direccion * rnd(W * 0.75, W * 1.1), vy: -rnd(20, 190),
                s: rnd(7, 22), f: rnd(12, 18), fase: rnd(0, 6), vida: 2.4
            });
        }
    }

    function soltarPluma(x, y, fuerza) {
        if (plumas.length > 90) return;
        plumas.push({ x, y, vx: rnd(-fuerza, fuerza), vy: rnd(-fuerza, fuerza * 0.4), giro: rnd(0, 6), vg: rnd(-2, 2), s: rnd(5, 11), vida: 1, fase: rnd(0, 6) });
    }

    function pintarEfectos(t, dt) {
        fg.setTransform(dpr, 0, 0, dpr, 0, 0);
        fg.clearRect(0, 0, W, H);

        // Estela del cursor: cinta de luz que se afina y se apaga
        estela = estela.filter(p => (p.edad += dt) < 0.45);
        fg.lineCap = "round";
        for (let i = 1; i < estela.length; i++) {
            const a = estela[i - 1], b = estela[i], v = 1 - b.edad / 0.45;
            const inicio = i > 1 ? { x: (estela[i - 2].x + a.x) / 2, y: (estela[i - 2].y + a.y) / 2 } : a;
            fg.strokeStyle = `rgba(255,${Math.round(150 + 90 * v)},${Math.round(120 + 80 * v)},${v * 0.75})`;
            fg.lineWidth = 1 + v * 7;
            fg.beginPath();
            fg.moveTo(inicio.x, inicio.y);
            fg.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
            fg.stroke();
        }

        plumas = plumas.filter(p => (p.vida -= dt * 0.75) > 0);
        plumas.forEach(p => {
            p.vx *= 0.97;
            p.vy = p.vy * 0.97 + 45 * dt;
            p.x += (p.vx + Math.sin(t * 3 + p.fase) * 22) * dt;
            p.y += p.vy * dt;
            p.giro += p.vg * dt;
            fg.save();
            fg.translate(p.x, p.y);
            fg.rotate(p.giro);
            fg.globalAlpha = Math.min(1, p.vida * 1.6) * 0.85;
            fg.fillStyle = "#e9e4f2";
            fg.beginPath();
            fg.moveTo(-p.s, 0);
            fg.quadraticCurveTo(0, -p.s * 0.55, p.s, 0);
            fg.quadraticCurveTo(0, p.s * 0.3, -p.s, 0);
            fg.fill();
            fg.strokeStyle = "#9a8fae";
            fg.lineWidth = 0.8;
            fg.beginPath(); fg.moveTo(-p.s * 1.35, p.s * 0.05); fg.lineTo(p.s * 0.8, 0); fg.stroke();
            fg.restore();
        });

        bandada = bandada.filter(b => (b.vida -= dt) > 0);
        bandada.forEach(b => {
            b.x += b.vx * dt;
            b.y += (b.vy + Math.sin(t * 4 + b.fase) * 40) * dt;
            fg.save();
            fg.translate(b.x, b.y);
            fg.scale(Math.sign(b.vx), 1);
            fg.globalAlpha = Math.min(1, b.vida * 1.5);
            paloma(fg, 0, 0, b.s, t * b.f + b.fase, -0.15);
            fg.restore();
        });
    }

    let ultimoPunto = 0;
    document.addEventListener("pointermove", e => {
        if (!activo || e.pointerType !== "mouse") return;
        const previo = estela[estela.length - 1];
        estela.push({ x: e.clientX, y: e.clientY, edad: 0 });
        if (estela.length > 40) estela.shift();
        const ahora = performance.now();
        if (previo && ahora - ultimoPunto > 90 && Math.hypot(e.clientX - previo.x, e.clientY - previo.y) > 9) {
            soltarPluma(e.clientX, e.clientY, 35);
            ultimoPunto = ahora;
        }
    });
    document.addEventListener("pointerdown", e => {
        if (activo) for (let i = 0; i < 10; i++) soltarPluma(e.clientX, e.clientY, 160);
    });

    // Las tarjetas se inclinan suavemente siguiendo al cursor
    let inclinada = null;
    const enderezar = () => { if (inclinada) inclinada.style.transform = ""; inclinada = null; };
    document.addEventListener("pointermove", e => {
        if (!activo || !raton) return;
        const card = e.target.closest?.(".card-hover-lift");
        if (card !== inclinada) enderezar();
        if (!card) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg)`;
        inclinada = card;
    });
    document.documentElement.addEventListener("pointerleave", enderezar);

    // Los títulos entran letra a letra, como las de la intro
    function animarTitulos(raiz) {
        if (!activo || !raiz) return;
        raiz.querySelectorAll(".section-head h2, .section-head h3").forEach(titulo => {
            const texto = titulo.getAttribute("aria-label") || titulo.textContent;
            titulo.setAttribute("aria-label", texto);
            titulo.textContent = "";
            let i = 0;
            texto.split(" ").forEach((palabra, n) => {
                if (n) titulo.append(" ");
                const grupo = document.createElement("span");
                grupo.className = "palabra";
                grupo.setAttribute("aria-hidden", "true");
                [...palabra].forEach(letra => {
                    const span = document.createElement("span");
                    span.className = "letra";
                    span.style.animationDelay = `${i++ * 18}ms`;
                    span.textContent = letra;
                    grupo.appendChild(span);
                });
                titulo.appendChild(grupo);
            });
        });
    }

    let anterior = performance.now(), acumulado = 0, reloj = 0, proximaSuelta = 9;
    function bucle(ahora) {
        requestAnimationFrame(bucle);
        const dt = Math.min(0.05, (ahora - anterior) / 1000);
        anterior = ahora;
        if (!activo) return;
        reloj += dt;
        // Mientras la intro o una escena 3D tapan la página, no se dibuja
        const intro = document.getElementById("intro-sky-overlay");
        const escena = document.getElementById("modality-immersive-stage");
        const tapado = intro.style.display !== "none" && !intro.classList.contains("intro-finished");
        if (tapado || (!escena.classList.contains("hidden") && !escena.classList.contains("leaving"))) {
            fg.clearRect(0, 0, capa.width, capa.height);
            return;
        }
        acumulado += dt;
        if (acumulado >= 1 / 30) { pintarCielo(reloj, acumulado); acumulado = 0; }
        if (reloj > proximaSuelta) { lanzarBandada(Math.random() < 0.5 ? 1 : -1, 4); proximaSuelta = reloj + rnd(14, 24); }
        pintarEfectos(reloj, dt);
    }

    function actualizarBoton() {
        boton.textContent = activo ? "Pausar animaciones" : "Activar animaciones";
        document.body.classList.toggle("sin-animaciones", !activo);
    }
    boton.onclick = () => {
        activo = !activo;
        try { localStorage.setItem("unipath-animaciones", activo ? "si" : "no"); } catch (e) { /* opcional */ }
        if (!activo) { bandada = []; plumas = []; estela = []; enderezar(); fg.clearRect(0, 0, capa.width, capa.height); }
        actualizarBoton();
    };

    window.ambiente = { bandada: lanzarBandada, titulos: animarTitulos };
    window.addEventListener("resize", preparar);
    preparar();
    actualizarBoton();
    requestAnimationFrame(bucle);
})();