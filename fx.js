// ESCENAS 3D (Three.js) de cada modalidad: luces, sombras y materiales físicos
window.crearEscena3D = function (tipo, contenedor) {
    if (typeof THREE === "undefined") return () => {};
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch (e) { return () => {}; }
    const T = THREE;
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    contenedor.appendChild(renderer.domElement);

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(35, 1, 0.1, 100);

    // Entorno con paneles de luz para que metal, vidrio y piel tengan reflejos
    const estudio = new T.Scene();
    estudio.background = new T.Color(0x20252f);
    [[0xffffff, 0, 6, 2, 3], [0x9cc4ff, -6, 2, 1, 2], [0xffc49a, 6, 1, -1, 2]].forEach(([c, x, y, z, i]) => {
        const panel = new T.Mesh(new T.PlaneGeometry(5, 5), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide }));
        panel.position.set(x, y, z);
        panel.lookAt(0, 0, 0);
        estudio.add(panel);
    });
    const pmrem = new T.PMREMGenerator(renderer);
    const entorno = pmrem.fromScene(estudio, 0.04);
    scene.environment = entorno.texture;

    const mat = (color, o = {}) => new T.MeshPhysicalMaterial({ color: new T.Color(color).convertSRGBToLinear(), roughness: 0.6, metalness: 0, envMapIntensity: 0.6, ...o });
    function malla(geo, material, x = 0, y = 0, z = 0, padre = scene) {
        const m = new T.Mesh(geo, material);
        m.position.set(x, y, z);
        m.castShadow = m.receiveShadow = true;
        padre.add(m);
        return m;
    }
    const esfera = (r, m, x, y, z, p, e = [1, 1, 1]) => { const o = malla(new T.SphereGeometry(r, 48, 32), m, x, y, z, p); o.scale.set(...e); return o; };
    const caja = (w, h, d, m, x, y, z, p) => malla(new T.BoxGeometry(w, h, d), m, x, y, z, p);
    const cil = (r1, r2, h, m, x, y, z, p) => malla(new T.CylinderGeometry(r1, r2, h, 40), m, x, y, z, p);
    const torno = (puntos, m, x, y, z, p) => malla(new T.LatheGeometry(puntos.map(([r, h]) => new T.Vector2(r, h)), 48), m, x, y, z, p);
    function tubo(a, b, r, m, p = scene) {                   // cápsula entre dos puntos
        const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A);
        const o = malla(new T.CapsuleGeometry(r, d.length(), 8, 20), m, 0, 0, 0, p);
        o.position.copy(A).addScaledVector(d, 0.5);
        o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
        return o;
    }
    const grupo = (x = 0, y = 0, z = 0, p = scene) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
    function foco(color, i, x, y, z, sombra) {
        const l = new T.DirectionalLight(color, i);
        l.position.set(x, y, z);
        if (sombra) {
            l.castShadow = true;
            l.shadow.mapSize.set(1536, 1536);
            Object.assign(l.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
            l.shadow.bias = -0.0004;
            l.shadow.normalBias = 0.02;
        }
        scene.add(l);
        return l;
    }
    // Suelo: mancha de luz difuminada (sin bordes) y sombras encima
    function suelo(color) {
        const c = Object.assign(document.createElement("canvas"), { width: 256, height: 256 });
        const g = c.getContext("2d");
        const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
        gr.addColorStop(0, color);
        gr.addColorStop(1, color + "00");
        g.fillStyle = gr;
        g.fillRect(0, 0, 256, 256);
        const textura = new T.CanvasTexture(c);
        textura.encoding = T.sRGBEncoding;
        [new T.MeshBasicMaterial({ map: textura, transparent: true, depthWrite: false }), new T.ShadowMaterial({ opacity: 0.4 })]
            .forEach((m, i) => {
                const s = malla(new T.PlaneGeometry(11, 11), m, 0, i * 0.002, 0);
                s.rotation.x = -Math.PI / 2;
                s.castShadow = false;
            });
    }

    let animar = () => {};
    let ancho = 4, alto = 4, centro = 1.5;                  // encuadre de cada escena

   if (tipo === "tech") {
        suelo("#3b557a");
        foco(0xffffff, 1.5, 2, 5, 4, true);
        foco(0x38bdf8, 1.1, -4, 2, -2);
        foco(0xffa25c, 0.8, 4, 1, -3);

        // Equipo real de ingeniería (3 personas con ropa técnica y gafas de protección)
        const ingenieros = [
            [-1.15, -0.15, 0.1, "#dca988", "#1e3a5f", "#231710"],
            [0, -0.25, 0.4, "#b88262", "#0f2942", "#14100e"],
            [1.18, -0.15, 0.1, "#e6baa0", "#27496d", "#4a2e1b"]
        ].map(([x, y, z, piel, ropa, pelo], i) => {
            const g = grupo(x, y, z);
            const mPiel = mat(piel, { roughness: 0.55, sheen: 0.3 });
            const mRopa = mat(ropa, { roughness: 0.85 });
            torno([[0, 0], [0.24, 0], [0.22, 0.25], [0.29, 0.55], [0.3, 0.68], [0.2, 0.78], [0.07, 0.82], [0, 0.82]], mRopa, 0, 0, 0, g).scale.z = 0.62;
            cil(0.065, 0.08, 0.16, mPiel, 0, 0.86, 0, g);
            const cabeza = grupo(0, 1.07, 0, g);
            esfera(0.165, mPiel, 0, 0, 0, cabeza, [0.88, 1.12, 0.95]);
            [-0.145, 0.145].forEach(px => esfera(0.035, mPiel, px, -0.01, 0, cabeza, [0.5, 1.3, 0.9]));
            esfera(0.172, mat(pelo, { roughness: 0.75 }), 0, 0.055, -0.025, cabeza, [0.95, 1.04, 1]);

            // Ojos y gafas de laboratorio transparentes
            [-0.052, 0.052].forEach(px => {
                esfera(0.024, mat("#f1ece8", { roughness: 0.2 }), px, 0.02, 0.138, cabeza, [1.1, 0.65, 0.55]);
                esfera(0.011, mat("#1f140e", { roughness: 0.05 }), px, 0.02, 0.153, cabeza, [1, 1, 0.5]);
                tubo([px - 0.028, 0.058, 0.146], [px + 0.028, 0.06, 0.146], 0.006, mat(pelo), cabeza);
            });
            caja(0.24, 0.065, 0.015, mat("#7dd3fc", { roughness: 0.05, transparent: true, opacity: 0.45 }), 0, 0.022, 0.165, cabeza);
            tubo([0, 0.025, 0.152], [0, -0.022, 0.168], 0.015, mPiel, cabeza);

            // Brazos
            [-1, 1].forEach(s => tubo([s * 0.28, 0.62, 0], [s * 0.36, 0.14, 0.12], 0.078, mRopa, g));
            return { g, cabeza, fase: i * 1.4, z };
        });

        // Mesa de trabajo con pantalla holográfica de arquitectura e IA
        caja(2.6, 0.06, 0.9, mat("#1e293b", { roughness: 0.3, metalness: 0.6 }), 0, 0.15, 0.95);
        const holo = malla(
            new T.PlaneGeometry(1.5, 0.65),
            new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28, side: T.DoubleSide }),
            0, 0.62, 0.95
        );

        ancho = 3.5; alto = 2.5; centro = 0.85;
        animar = (t, k) => {
            holo.position.y = 0.62 + Math.sin(t * 2.5) * 0.02;
            ingenieros.forEach(p => {
                p.g.position.z = p.z + k * 0.18;
                p.g.rotation.x = Math.sin(t * 1.5 + p.fase) * 0.02;
                p.cabeza.lookAt(camera.position);
            });
        };
    }

    // Figura humana de proporciones adultas (se usa en sanidad y artes)
    function persona({ piel, ropa, pelo, x = 0, y = 0, z = 0 }) {
        const g = grupo(x, y, z);
        const mPiel = mat(piel, { roughness: 0.55, sheen: 0.3 });
        const mRopa = mat(ropa, { roughness: 0.9 });
        torno([[0, 0], [0.24, 0], [0.22, 0.25], [0.29, 0.55], [0.3, 0.68], [0.2, 0.78], [0.07, 0.82], [0, 0.82]], mRopa, 0, 0, 0, g).scale.z = 0.62;
        cil(0.065, 0.08, 0.16, mPiel, 0, 0.86, 0, g);
        const cabeza = grupo(0, 1.07, 0, g);
        esfera(0.165, mPiel, 0, 0, 0, cabeza, [0.88, 1.12, 0.95]);
        [-0.145, 0.145].forEach(px => esfera(0.035, mPiel, px, -0.01, 0, cabeza, [0.5, 1.3, 0.9]));
        if (pelo) esfera(0.172, mat(pelo, { roughness: 0.75 }), 0, 0.045, -0.025, cabeza, [0.95, 1.08, 1]);
        return { g, cabeza, mPiel, mRopa };
    }

    if (tipo === "health") {
        foco(0xe8fbff, 1.35, 0.5, 4, 3, true);
        foco(0x34d399, 0.9, -4, 1, -3);
        foco(0x60a5fa, 0.7, 4, 0, -2);
        const equipo = [
            [-1.35, -0.1, 0, "#c99272", "#1d7a73"], [-0.7, 0.3, -0.75, "#e5b99b", "#2b6f8f"],
            [0, -0.25, 0.35, "#a9704f", "#17655f"], [0.72, 0.28, -0.7, "#7c4f37", "#2b6f8f"], [1.38, -0.12, 0, "#ddac8c", "#1d7a73"]
        ].map(([x, y, z, piel, ropa], i) => {
            const p = persona({ piel, ropa, x, y, z });
            const gorro = mat(ropa, { roughness: 0.95 });
            const c = p.cabeza;
            const cofia = malla(new T.SphereGeometry(0.178, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.44), gorro, 0, 0.025, -0.008, c);
            cofia.scale.set(0.95, 1.12, 1.02);
            cofia.rotation.x = -0.22;
            // mascarilla ajustada y gomas
            const mascara = malla(new T.SphereGeometry(0.17, 48, 24, Math.PI * 0.16, Math.PI * 0.68, Math.PI * 0.53, Math.PI * 0.34), mat("#b9dbe8", { roughness: 0.9, side: T.DoubleSide }), 0, 0, 0.008, c);
            mascara.scale.set(0.93, 1.14, 1.02);
            [-1, 1].forEach(s => tubo([s * 0.125, -0.04, 0.095], [s * 0.148, 0.01, 0], 0.004, mat("#e8f4f8"), c));
            [-0.052, 0.052].forEach(px => {
                esfera(0.026, mat("#e9e4e0", { roughness: 0.2 }), px, 0.022, 0.138, c, [1.15, 0.65, 0.55]);
                esfera(0.012, mat("#2a1a12", { roughness: 0.05, clearcoat: 1 }), px, 0.022, 0.154, c, [1, 1, 0.5]);
                tubo([px - 0.03, 0.062, 0.148], [px + 0.03, 0.065, 0.148], 0.007, mat("#2b1b14"), c);
                tubo([px - 0.026, 0.038, 0.15], [px + 0.026, 0.038, 0.15], 0.006, p.mPiel, c);
            });
            tubo([0, 0.025, 0.152], [0, -0.025, 0.17], 0.016, p.mPiel, c);
            // brazos y fonendoscopio
            [-1, 1].forEach(s => tubo([s * 0.28, 0.62, 0], [s * 0.38, 0.1, 0.06], 0.08, p.mRopa, p.g));
            const curva = new T.CatmullRomCurve3([[-0.1, 0.76, 0.1], [-0.14, 0.55, 0.2], [0, 0.4, 0.21], [0.14, 0.55, 0.2], [0.1, 0.76, 0.1]].map(v => new T.Vector3(...v)));
            malla(new T.TubeGeometry(curva, 40, 0.012, 10), mat("#151a22", { roughness: 0.3 }), 0, 0, 0, p.g);
            cil(0.04, 0.04, 0.025, mat("#c8d0da", { metalness: 1, roughness: 0.25 }), 0, 0.39, 0.22, p.g).rotation.x = Math.PI / 2;
            return { ...p, fase: i * 1.3, x, z };
        });
        const lampara = grupo(0, 2.05, -0.4);
        cil(0.55, 0.72, 0.16, mat("#cfd8e3", { metalness: 0.9, roughness: 0.3 }), 0, 0, 0, lampara);
        [[0, 0], [0.34, 0], [-0.34, 0], [0.17, 0.3], [-0.17, 0.3], [0.17, -0.3], [-0.17, -0.3]]
            .forEach(([x, z]) => cil(0.12, 0.12, 0.03, new T.MeshBasicMaterial({ color: 0xf2feff }), x, -0.09, z, lampara));
        lampara.rotation.x = -0.35;
        ancho = 3.7; alto = 2.7; centro = 1.0;
        animar = (t, k) => equipo.forEach(p => {
            const acerca = k * 0.28;                          // se inclinan hacia ti
            p.g.rotation.x = acerca * 0.5 + Math.sin(t * 1.4 + p.fase) * 0.012;
            p.g.position.z = p.z + acerca;
            p.cabeza.lookAt(camera.position);
        });
    }

    if (tipo === "arts") {
        suelo("#5b4a68");
        foco(0xffe2c2, 1.5, -3, 5, 3, true);
        foco(0xc084fc, 0.9, 4, 3, -3);
        foco(0x7aa8ff, 0.35, 3, 2, 4);
        const madera = mat("#8a5a34", { roughness: 0.5 });
        cil(0.62, 0.68, 0.32, mat("#4b4553"), 0, 0.16, -1.1);
        // modelo vestida, posando de pie
        const m = persona({ piel: "#d9a583", ropa: "#7b3f8c", pelo: "#2c1b14", x: 0, y: 1.5, z: -1.1 });
        torno([[0, 0], [0.46, 0], [0.34, 0.45], [0.24, 0.95], [0.235, 1.2], [0, 1.2]], m.mRopa, 0, 0.32, -1.1).scale.z = 0.72;
        esfera(0.09, mat("#2c1b14", { roughness: 0.7 }), 0, 0.07, -0.19, m.cabeza);
        tubo([-0.27, 0.66, 0], [-0.47, 0.34, 0.03], 0.055, m.mPiel, m.g);
        tubo([-0.47, 0.34, 0.03], [-0.24, 0.08, 0.1], 0.045, m.mPiel, m.g);
        tubo([0.27, 0.66, 0], [0.5, 0.82, 0.03], 0.055, m.mPiel, m.g);
        tubo([0.5, 0.82, 0.03], [0.34, 1.18, 0.05], 0.045, m.mPiel, m.g);

        // alumnos de espaldas, cada uno con su caballete
        const alumnos = [[-1.55, "#33527a", "#4a2c17", 1], [1.55, "#7a3340", "#17120f", -1]].map(([x, ropa, pelo, lado], i) => {
            const hoja = Object.assign(document.createElement("canvas"), { width: 256, height: 340 });
            const g = hoja.getContext("2d");
            g.fillStyle = "#e9e4d8";
            g.fillRect(0, 0, 256, 340);
            const textura = new T.CanvasTexture(hoja);
            textura.encoding = T.sRGBEncoding;
            const eje = x - lado * 0.05;
            caja(0.82, 1.05, 0.05, new T.MeshStandardMaterial({ map: textura, roughness: 0.9, envMapIntensity: 0.25 }), eje, 1.55, -0.12).rotation.y = lado * 0.22;
            [-0.36, 0.36].forEach(dx => tubo([eje + dx * 1.35, 0, -0.1], [eje + dx * 0.7, 2.15, -0.2], 0.028, madera));
            tubo([eje, 0, -0.8], [eje, 2.15, -0.22], 0.028, madera);
            const a = persona({ piel: i ? "#a8704e" : "#e0b090", ropa, pelo, x: x - lado * 0.5, y: 0.78, z: 0.75 });
            cil(0.24, 0.24, 0.08, madera, x - lado * 0.5, 0.7, 0.75);
            tubo([x - lado * 0.5, 0, 0.75], [x - lado * 0.5, 0.68, 0.75], 0.04, madera);
            tubo([-lado * 0.28, 0.62, 0], [-lado * 0.36, 0.1, -0.12], 0.075, a.mRopa, a.g);
            const brazo = grupo(lado * 0.27, 0.64, 0, a.g);
            tubo([0, 0, 0], [lado * 0.16, -0.12, -0.34], 0.075, a.mRopa, brazo);
            tubo([lado * 0.16, -0.12, -0.34], [lado * 0.26, 0.12, -0.62], 0.05, a.mPiel, brazo);
            tubo([lado * 0.26, 0.12, -0.62], [lado * 0.3, 0.19, -0.8], 0.009, mat("#14161a"), brazo);
            return { g, textura, brazo, i };
        });
        // trazos a carboncillo que van apareciendo en los lienzos
        const trazos = [[128, 40, 150, 62, 130, 86], [130, 86, 108, 62, 128, 40], [128, 92, 96, 130, 110, 170], [128, 92, 168, 130, 148, 170],
            [110, 170, 90, 240, 70, 305], [148, 170, 170, 240, 190, 305], [70, 305, 130, 318, 190, 305], [104, 112, 66, 150, 98, 178], [154, 112, 200, 90, 188, 52]];
        let hechos = 0;
        ancho = 4.6; alto = 3.2; centro = 1.5;
        animar = (t, k) => {
            alumnos.forEach(a => a.brazo.rotation.set(Math.sin(t * 7 + a.i * 2) * 0.05, Math.sin(t * 4.3 + a.i) * 0.07, 0));
            m.g.rotation.y = Math.sin(t * 0.6) * 0.03;
            const meta = Math.min(trazos.length, Math.floor(k * 1.25 * trazos.length));
            if (meta > hechos) {
                alumnos.forEach(a => {
                    a.g.strokeStyle = "rgba(35,30,32,0.8)";
                    a.g.lineWidth = 3;
                    a.g.lineCap = "round";
                    for (let i = hechos; i < meta; i++) {
                        const [x1, y1, cx, cy, x2, y2] = trazos[i];
                        [0, 3].forEach(d => { a.g.beginPath(); a.g.moveTo(x1 + d, y1); a.g.quadraticCurveTo(cx - d, cy + d, x2, y2 - d); a.g.stroke(); });
                    }
                    a.textura.needsUpdate = true;
                });
                hechos = meta;
            }
        };
    }

    if (tipo === "humanities") {
        suelo("#56627c");
        foco(0xffd2a1, 2.0, -5, 7, 4, true);
        foco(0x6d95ff, 1.0, 5, 3, -3);
        const hormigon = mat("#a8a49c", { roughness: 0.95 });
        const vidrio = mat("#4d7ea8", { roughness: 0.06, metalness: 0.85, envMapIntensity: 1.6 });
        const calido = new T.MeshBasicMaterial({ color: 0xffa83d });
        const acero = mat("#e3a21a", { roughness: 0.4, metalness: 0.6 });
        const plantas = Array.from({ length: 7 }, (_, n) => {
            const g = grupo(0, 0, 0);
            caja(2.5, 0.09, 1.5, hormigon, 0, 0.045, 0, g);
            for (let i = 0; i < 7; i++) {
                const x = -1.05 + i * 0.35;
                caja(0.31, 0.38, 0.03, (i * 5 + n * 3) % 7 < 2 ? calido : vidrio, x, 0.29, 0.66, g);
                caja(0.04, 0.4, 0.07, hormigon, x + 0.175, 0.29, 0.68, g);
            }
            caja(2.3, 0.4, 1.25, vidrio, 0, 0.29, 0, g);
            [-1.2, 1.2].forEach(x => [-0.68, 0.68].forEach(z => caja(0.09, 0.42, 0.09, hormigon, x, 0.29, z, g)));
            return { g, y: n * 0.48, inicio: 0.3 + n * 0.5 };
        });
        const barra = (a, b, r = 0.022) => tubo(a, b, r, acero);
        [1.9, 2.15].forEach(x => barra([x, 0, -0.4], [x, 4.4, -0.4], 0.035));
        for (let y = 0; y < 4.3; y += 0.35) { barra([1.9, y, -0.4], [2.15, y + 0.35, -0.4]); barra([1.9, y, -0.4], [2.15, y, -0.4]); }
        barra([-1.1, 4.4, -0.4], [2.7, 4.4, -0.4], 0.04);
        barra([2.02, 4.9, -0.4], [-1.1, 4.4, -0.4]);
        barra([2.02, 4.9, -0.4], [2.7, 4.4, -0.4]);
        barra([2.02, 4.4, -0.4], [2.02, 4.9, -0.4]);
        caja(0.34, 0.28, 0.3, hormigon, 2.65, 4.24, -0.4);
        const carga = grupo(-0.35, 4.4, -0.4);
        const cable = cil(0.008, 0.008, 1, mat("#1b1f27"), 0, -0.3, 0, carga);
        const viga = caja(0.9, 0.09, 0.14, mat("#8d96a3", { metalness: 0.9, roughness: 0.35 }), 0, -0.6, 0, carga);
        ancho = 5.4; alto = 5.4; centro = 2.4;
        animar = t => {
            plantas.forEach(p => {
                const k = Math.max(0, Math.min(1, (t - p.inicio) / 0.6));
                p.g.visible = k > 0;
                p.g.position.y = p.y + (1 - k) ** 3 * 1.4;
            });
            const largo = 0.35 + Math.sin(t * 1.1) * 0.15;
            cable.scale.y = largo; cable.position.y = -largo / 2; viga.position.y = -largo;
        };
    }

    function ajustar() {
        const w = contenedor.clientWidth || 800, h = contenedor.clientHeight || 450;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    }
    ajustar();
    window.addEventListener("resize", ajustar);

    const inicio = performance.now();
    let raf;
    (function bucle() {
        const t = (performance.now() - inicio) / 1000;
        const k = 1 - Math.pow(1 - Math.min(1, t / 4.5), 3);
        const tan = Math.tan(T.MathUtils.degToRad(camera.fov / 2));
        const dist = Math.max(alto / 2 / tan, ancho / 2 / tan / camera.aspect) * (1.22 - 0.2 * k);
        const giro = (tipo === "health" ? 0.06 : 0.32) * (1 - k);
        const altura = { tech: 0.35, health: -0.45, arts: 1.1, humanities: 0.6 }[tipo];
        camera.position.set(Math.sin(giro) * dist, centro + altura, Math.cos(giro) * dist);
        camera.lookAt(0, centro, 0);
        animar(t, k);
        renderer.render(scene, camera);
        raf = requestAnimationFrame(bucle);
    })();

    return function liberar() {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", ajustar);
        scene.traverse(o => {
            o.geometry?.dispose();
            [].concat(o.material || []).forEach(m => { m.map?.dispose(); m.dispose(); });
        });
        entorno.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
    };
};
