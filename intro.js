// INTRO: atardecer sobre la ciudad, aviones, pájaros y palomas que se llevan las letras
(function () {
    const overlay = document.getElementById("intro-sky-overlay");
    const canvas = document.getElementById("intro-canvas");
    const skip = document.getElementById("btn-skip-intro");
    const DUR = 10.5;
    let raf, cerrado = false;

    function cerrar() {
        if (cerrado) return;
        cerrado = true;
        overlay.classList.add("intro-finished");
        setTimeout(() => { cancelAnimationFrame(raf); overlay.style.display = "none"; }, 900);
    }
    skip.onclick = cerrar;

    const ctx = canvas.getContext("2d");
    if (!ctx) return cerrar();

    // Azar con semilla: la ciudad es igual en cada visita
    let semilla = 7;
    const rnd = (a = 0, b = 1) => a + (b - a) * ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
    const clamp = v => Math.max(0, Math.min(1, v));
    const suave = v => { v = clamp(v); return v * v * (3 - 2 * v); };
    const lienzo = (w, h) => Object.assign(document.createElement("canvas"), { width: Math.max(1, w), height: Math.max(1, h) });

    let W, H, dpr, fondo, ciudad, nubes, trozos, palomas, aves;

    function crearNube(w, h) {
        const c = lienzo(w, h), g = c.getContext("2d");
        for (let i = 0; i < 150; i++) {
            const x = w / 2 + rnd(-1, 1) * rnd() * w * 0.4, y = h * 0.58 + rnd(-1, 1) * rnd() * h * 0.25;
            const r = rnd(h * 0.08, h * 0.24);
            const gr = g.createRadialGradient(x, y - r * 0.3, 0, x, y, r);
            const luz = y < h * 0.55 ? "255,214,190" : "150,112,150";
            gr.addColorStop(0, `rgba(${luz},0.2)`);
            gr.addColorStop(1, `rgba(${luz},0)`);
            g.fillStyle = gr;
            g.fillRect(x - r, y - r, r * 2, r * 2);
        }
        return c;
    }

    function crearCiudad() {
        const c = lienzo(W * dpr, H * dpr), g = c.getContext("2d");
        g.scale(dpr, dpr);
        const capas = [
            { color: ["#8d6f93", "#c9909a"], alto: [0.1, 0.24], ancho: [22, 55], luces: 0.04 },
            { color: ["#4a4067", "#7a5a78"], alto: [0.08, 0.3], ancho: [30, 70], luces: 0.14 },
            { color: ["#141a30", "#232142"], alto: [0.07, 0.25], ancho: [40, 95], luces: 0.25 }
        ];
        capas.forEach((capa, n) => {
            for (let x = -20; x < W;) {
                const w = rnd(...capa.ancho), h = H * rnd(...capa.alto), y = H - h;
                const gr = g.createLinearGradient(0, y, 0, H);
                gr.addColorStop(0, capa.color[0]);
                gr.addColorStop(1, capa.color[1]);
                g.fillStyle = gr;
                g.fillRect(x, y, w, h);
                const forma = rnd();
                if (forma < 0.25) g.fillRect(x + w * 0.2, y - h * 0.12, w * 0.6, h * 0.12);
                else if (forma < 0.4) g.fillRect(x + w / 2 - 1, y - rnd(15, 45), 2, 46);
                else if (forma < 0.48) { g.beginPath(); g.arc(x + w / 2, y, w * 0.32, Math.PI, 0); g.fill(); }
                g.fillStyle = "rgba(255,170,130,0.16)";           // canto iluminado por el sol
                g.fillRect(x, y, 1.5, h);
                for (let wy = y + 7; wy < H - 6; wy += 9) {
                    for (let wx = x + 5; wx < x + w - 6; wx += 8) {
                        const on = rnd() < capa.luces;
                        g.fillStyle = on ? `rgba(255,${Math.round(rnd(190, 230))},140,${rnd(0.5, 0.95)})` : "rgba(190,200,255,0.05)";
                        g.fillRect(wx, wy, 3, 4);
                    }
                }
                x += w + rnd(0, n === 2 ? 5 : 2);
            }
            const bruma = g.createLinearGradient(0, H * 0.68, 0, H);
            bruma.addColorStop(0, "rgba(255,160,130,0)");
            bruma.addColorStop(1, `rgba(255,160,130,${[0.35, 0.2, 0][n]})`);
            g.globalCompositeOperation = "source-atop";
            g.fillStyle = bruma;
            g.fillRect(0, 0, W, H);
            g.globalCompositeOperation = "source-over";
        });
        return c;
    }

    // Cada letra es una pieza independiente que una paloma se lleva
    function crearLetras() {
        const w = Math.min(W * 0.92, 1000), tam = Math.max(30, Math.min(66, W / 17));
        const g = lienzo(1, 1).getContext("2d");
        const fuente = (peso, px) => `${peso} ${px}px "Plus Jakarta Sans", sans-serif`;
        const titulo = fuente(800, tam);
        g.font = titulo;
        const lineas = [];
        let linea = "";
        "Bienvenido al camino hacia tu futuro".split(" ").forEach(p => {
            const prueba = linea ? `${linea} ${p}` : p;
            if (g.measureText(prueba).width > w - 30 && linea) { lineas.push(linea); linea = p; }
            else linea = prueba;
        });
        lineas.push(linea);
        const kicker = Math.max(11, tam * 0.22), sub = Math.max(12, tam * 0.27);
        const escritos = [
            { texto: "UNIPATH · ORIENTACIÓN UNIVERSITARIA", y: tam * 0.4, px: kicker, font: fuente(700, kicker) },
            ...lineas.map((texto, i) => ({ texto, y: tam * (1.4 + i * 1.15), px: tam, font: titulo })),
            { texto: "Tu nota, tu estrategia y tu universidad ideal.", y: tam * (1.4 + lineas.length * 1.15), px: sub, font: fuente(500, sub) }
        ];

        const ox = (W - w) / 2, oy = H * 0.36 - tam * 2;
        const lista = [];
        escritos.forEach(({ texto, y, font, px }) => {
            g.font = font;
            let x = w / 2 - g.measureText(texto).width / 2;
            [...texto].forEach((letra, i, todas) => {
                const hasta = g.measureText(todas.slice(0, i + 1).join("")).width;
                const desde = g.measureText(todas.slice(0, i).join("")).width;
                if (letra === " ") return;
                const margen = 20;
                const cw = Math.ceil(hasta - desde) + margen * 2, ch = Math.ceil(px * 1.5) + margen * 2;
                const img = lienzo(cw * dpr, ch * dpr), c = img.getContext("2d");
                c.scale(dpr, dpr);
                c.font = font;
                c.textBaseline = "middle";
                c.shadowColor = "rgba(15,10,35,0.75)";
                c.shadowBlur = 16;
                c.fillStyle = "#ffffff";
                c.fillText(letra, margen, ch / 2);
                lista.push({ img, x: ox + x + desde - margen, y: oy + y - ch / 2, w: cw, h: ch });
            });
        });
        return { lista };
    }

    function preparar() {
        semilla = 7;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;

        fondo = ctx.createLinearGradient(0, 0, 0, H);
        [[0, "#0d1b3e"], [0.35, "#34487f"], [0.6, "#a8668c"], [0.78, "#f29a6b"], [1, "#ffd08a"]]
            .forEach(([p, color]) => fondo.addColorStop(p, color));
        nubes = Array.from({ length: 9 }, () => {
            const w = rnd(300, 620);
            return { img: crearNube(w, w * 0.36), x: rnd(-200, W), y: rnd(0, H * 0.55), v: rnd(5, 18), a: rnd(0.5, 0.95) };
        });
        ciudad = crearCiudad();
        trozos = crearLetras();
        aves = Array.from({ length: 22 }, () => ({
            t0: rnd(-3, 7), y: rnd(H * 0.08, H * 0.6), v: rnd(70, 150), s: rnd(4, 11), f: rnd(7, 11), fase: rnd(0, 6)
        }));

        // Una paloma por trozo de texto (cada una puede llevar varios si hay muchos)
        const porPaloma = Math.max(1, Math.ceil(trozos.lista.length / 140));
        const orden = [...trozos.lista].sort((a, b) => a.x - b.x || a.y - b.y);
        palomas = [];
        for (let i = 0; i < orden.length; i += porPaloma) {
            const carga = orden.slice(i, i + porPaloma);
            const p = carga[0];
            const llega = 5.5 + (p.x / W) * 1.5 + rnd(0, 0.35);
            palomas.push({
                carga, llega, tx: p.x + p.w / 2, ty: p.y + p.h / 2,
                sx: -rnd(60, W * 0.35), sy: p.y + rnd(-H * 0.3, H * 0.35),
                ex: W + rnd(120, W * 0.5), ey: p.y - rnd(H * 0.15, H * 0.6),
                s: rnd(13, 22), fase: rnd(0, 6), f: rnd(13, 18)
            });
        }
        // Palomas sueltas que dan cuerpo a la bandada
        for (let i = 0; i < 35; i++) {
            const y = rnd(H * 0.12, H * 0.65);
            palomas.push({
                carga: [], llega: rnd(5.6, 7.4), tx: rnd(W * 0.1, W * 0.9), ty: y,
                sx: -rnd(80, W * 0.5), sy: y + rnd(-200, 200), ex: W + rnd(100, 500), ey: y - rnd(100, 400),
                s: rnd(9, 30), fase: rnd(0, 6), f: rnd(12, 18)
            });
        }
        palomas.sort((a, b) => a.s - b.s);
    }

    function avion(t, x0, y, v, s) {
        const x = x0 + v * t, yy = y - t * v * 0.07 * Math.sign(v);
        ctx.save();
        ctx.translate(x, yy);
        ctx.scale(Math.sign(v) * s, s);
        ctx.rotate(-0.07);
        const estela = ctx.createLinearGradient(-330, 0, -40, 0);
        estela.addColorStop(0, "rgba(255,220,205,0)");
        estela.addColorStop(1, "rgba(255,232,220,0.6)");
        ctx.fillStyle = estela;
        ctx.fillRect(-330, -1, 290, 2.5);
        ctx.fillRect(-310, 5, 275, 2);
        ctx.fillStyle = "#2b2f4a";                           // alas y cola
        ctx.beginPath();
        ctx.moveTo(8, 0); ctx.lineTo(-22, 19); ctx.lineTo(-13, 1);
        ctx.moveTo(-30, -3); ctx.lineTo(-46, -19); ctx.lineTo(-39, -2);
        ctx.fill();
        const piel = ctx.createLinearGradient(0, -6, 0, 6);
        piel.addColorStop(0, "#8f93b3");
        piel.addColorStop(1, "#ffd2b0");
        ctx.fillStyle = piel;
        ctx.beginPath();
        ctx.moveTo(42, 0);
        ctx.quadraticCurveTo(36, -6, 20, -6);
        ctx.lineTo(-40, -3);
        ctx.lineTo(-40, 2);
        ctx.lineTo(24, 5);
        ctx.quadraticCurveTo(38, 5, 42, 0);
        ctx.fill();
        if (Math.floor(t * 3) % 2 === 0) {
            ctx.fillStyle = "#ff5a5a";
            ctx.beginPath(); ctx.arc(-21, 18, 2.4, 0, 7); ctx.fill();
        }
        ctx.restore();
    }

    function dibujar(t) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = fondo;
        ctx.fillRect(0, 0, W, H);
        const sol = ctx.createRadialGradient(W * 0.72, H * 0.76, 0, W * 0.72, H * 0.76, H * 0.55);
        sol.addColorStop(0, "rgba(255,246,214,1)");
        sol.addColorStop(0.08, "rgba(255,220,160,0.75)");
        sol.addColorStop(1, "rgba(255,150,110,0)");
        ctx.fillStyle = sol;
        ctx.fillRect(0, 0, W, H);
        nubes.forEach(n => {
            ctx.globalAlpha = n.a;
            ctx.drawImage(n.img, n.x + n.v * t, n.y);
        });
        ctx.globalAlpha = 1;

        avion(t, -60, H * 0.2, W / 8.5, 1.15);
        avion(t, W * 1.18, H * 0.1, -W / 14, 0.65);

        ctx.strokeStyle = "rgba(30,24,52,0.85)";             // pájaros lejanos
        ctx.lineCap = "round";
        aves.forEach(a => {
            const x = (t - a.t0) * a.v - 40;
            if (x < -40 || x > W + 40) return;
            const y = a.y + Math.sin(t + a.fase) * 12, b = Math.sin(t * a.f + a.fase) * a.s * 0.7;
            ctx.lineWidth = Math.max(1, a.s * 0.18);
            ctx.beginPath();
            ctx.moveTo(x - a.s, y - b);
            ctx.quadraticCurveTo(x - a.s * 0.4, y - b * 0.2 - a.s * 0.35, x, y);
            ctx.quadraticCurveTo(x + a.s * 0.4, y - b * 0.2 - a.s * 0.35, x + a.s, y - b);
            ctx.stroke();
        });

        const zoom = 1 + t * 0.004;                           // leve acercamiento de cámara
        ctx.drawImage(ciudad, W * (1 - zoom) / 2, H * (1 - zoom), W * zoom, H * zoom);

        // Aparición repentina del mensaje, con un destello
        const entrada = suave((t - 2.2) / 0.45);
        const destello = Math.max(0, 1 - Math.abs(t - 2.35) / 0.35);
        if (destello > 0) {
            ctx.fillStyle = `rgba(255,240,225,${destello * 0.35})`;
            ctx.fillRect(0, 0, W, H);
        }

        const sprites = [];
        palomas.forEach(p => {
            const k = (t - p.llega) / 1.7;                    // aproximación y huida
            let x, y;
            if (t <= p.llega) {
                const u = clamp(1 - (p.llega - t) / 1.5);
                if (u <= 0) { x = null; }
                else {
                    const e = 1 - (1 - u) ** 2;
                    x = p.sx + (p.tx - p.sx) * e;
                    y = p.sy + (p.ty - p.s - p.sy) * e - Math.sin(u * Math.PI) * 40;
                }
            } else {
                x = p.tx + (p.ex - p.tx) * (k * 0.35 + k * k * 0.65);
                y = p.ty - p.s + (p.ey - p.ty) * k * k + Math.sin(k * 5 + p.fase) * 14;
            }
            p.carga.forEach(c => {
                if (entrada <= 0) return;
                const cogido = t > p.llega && x !== null;
                const dx = cogido ? x - p.tx : 0, dy = cogido ? y - (p.ty - p.s) : 0;
                const escala = 1 + (1 - entrada) * 0.25;
                ctx.globalAlpha = entrada;
                ctx.drawImage(c.img, W / 2 + (c.x - W / 2) * escala + dx, c.y + dy, c.w * escala, c.h * escala);
                ctx.globalAlpha = 1;
            });
            if (x !== null && x < W + 80) sprites.push([x, y, p]);
        });
        sprites.forEach(([x, y, p]) => window.dibujarPaloma(ctx, x, y, p.s, t * p.f + p.fase, t > p.llega ? -0.18 : 0.05));
    }

    let inicio;
    function bucle(ahora) {
        inicio ??= ahora;
        const t = (ahora - inicio) / 1000;
        dibujar(t);
        if (t >= DUR - 0.9) cerrar();
        if (t < DUR) raf = requestAnimationFrame(bucle);
    }

    const fuentes = document.fonts ? document.fonts.load('800 40px "Plus Jakarta Sans"') : Promise.resolve();
    Promise.race([fuentes, new Promise(r => setTimeout(r, 900))])
        .catch(() => {})
        .then(() => {
            if (cerrado) return;
            try {
                preparar();
                raf = requestAnimationFrame(bucle);
            } catch (e) { console.error(e); cerrar(); }
        });
    window.addEventListener("resize", () => { if (!cerrado && trozos) preparar(); });
    window.introIr = t => { cancelAnimationFrame(raf); dibujar(t); };   // para revisar un instante concreto
})();
