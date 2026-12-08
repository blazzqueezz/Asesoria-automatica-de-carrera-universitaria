// ==========================================================================
// UNIPATH · MOTOR DE DATOS CONECTADO A ./qedu.csv + RESPALDO OFICIAL
// ==========================================================================

let DATOS_CORTES = [];
let DATOS_PONDERACIONES = [];

const PRECIOS_CCAA = {
  "Andalucía":                    { base: 757,  exp: 757,  priv: 8200 },
  "Aragón":                       { base: 862,  exp: 1227, priv: 7800 },
  "Asturias (Principado de)":     { base: 713,  exp: 1050, priv: 7500 },
  "Balears (Illes)":              { base: 811,  exp: 1146, priv: 7900 },
  "Canarias":                     { base: 687,  exp: 948,  priv: 7600 },
  "Cantabria":                    { base: 768,  exp: 1074, priv: 7500 },
  "Castilla y León":              { base: 806,  exp: 1109, priv: 7800 },
  "Castilla-La Mancha":           { base: 729,  exp: 1017, priv: 7400 },
  "Cataluña":                     { base: 1061, exp: 1108, priv: 9800 },
  "Ceuta":                        { base: 757,  exp: 757,  priv: 7000 },
  "Comunitat Valenciana":         { base: 842,  exp: 1040, priv: 8500 },
  "Extremadura":                  { base: 719,  exp: 984,  priv: 7200 },
  "Galicia":                      { base: 591,  exp: 836,  priv: 7600 },
  "Madrid (Comunidad de)":        { base: 1015, exp: 1283, priv: 10500 },
  "Melilla":                      { base: 757,  exp: 757,  priv: 7000 },
  "Murcia (Región de)":           { base: 863,  exp: 1007, priv: 7900 },
  "Navarra (Comunidad Foral de)": { base: 888,  exp: 1176, priv: 9600 },
  "País Vasco":                   { base: 984,  exp: 1374, priv: 9500 },
  "Rioja (La)":                   { base: 846,  exp: 1134, priv: 7500 }
};

const COORDS_PROVINCIAS = {
  "A Coruña": [43.3623, -8.4115], "Albacete": [38.9943, -1.8585],
  "Alicante/Alacant": [38.3452, -0.4810], "Almería": [36.8340, -2.4637],
  "Araba/Álava": [42.8467, -2.6716], "Asturias": [43.3614, -5.8593],
  "Badajoz": [38.8794, -6.9707], "Barcelona": [41.3874, 2.1686],
  "Bizkaia": [43.2630, -2.9350], "Burgos": [42.3439, -3.6969],
  "Cantabria": [43.4623, -3.8099], "Castellón/Castelló": [39.9864, -0.0513],
  "Ceuta": [35.8894, -5.3213], "Ciudad Real": [38.9848, -3.9274],
  "Cuenca": [40.0704, -2.1374], "Cáceres": [39.4753, -6.3724],
  "Cádiz": [36.5271, -6.2886], "Córdoba": [37.8882, -4.7794],
  "Gipuzkoa": [43.3183, -1.9812], "Girona": [41.9794, 2.8214],
  "Granada": [37.1773, -3.5986], "Guadalajara": [40.6337, -3.1670],
  "Huelva": [37.2614, -6.9447], "Huesca": [42.1401, -0.4089],
  "Illes Balears": [39.5696, 2.6502], "Jaén": [37.7796, -3.7849],
  "La Rioja": [42.4627, -2.4450], "Las Palmas": [28.1235, -15.4363],
  "León": [42.5987, -5.5671], "Lleida": [41.6176, 0.6200],
  "Lugo": [43.0097, -7.5568], "Madrid": [40.4168, -3.7038],
  "Melilla": [35.2923, -2.9381], "Murcia": [37.9922, -1.1307],
  "Málaga": [36.7213, -4.4214], "Navarra": [42.8125, -1.6458],
  "Ourense": [42.3358, -7.8639], "Palencia": [42.0095, -4.5288],
  "Pontevedra": [42.4310, -8.6444], "Salamanca": [40.9701, -5.6635],
  "Santa Cruz de Tenerife": [28.4636, -16.2518], "Segovia": [40.9429, -4.1088],
  "Sevilla": [37.3891, -5.9845], "Soria": [41.7665, -2.4790],
  "Tarragona": [41.1189, 1.2445], "Teruel": [40.3456, -1.1065],
  "Toledo": [39.8628, -4.0273], "Valencia/València": [39.4699, -0.3763],
  "Valladolid": [41.6523, -4.7245], "Zamora": [41.5035, -5.7467],
  "Zaragoza": [41.6488, -0.8891], "Ávila": [40.6566, -4.6812]
};

const PONDS_POR_RAMA = {
  "Ingeniería y Arquitectura": [
    { asignatura: "Matemáticas II", ponderacion: 0.2 },
    { asignatura: "Física", ponderacion: 0.2 },
    { asignatura: "Dibujo Técnico II", ponderacion: 0.2 },
    { asignatura: "Tecnología e Ingeniería II", ponderacion: 0.2 },
    { asignatura: "Química", ponderacion: 0.1 }
  ],
  "Ciencias de la Salud": [
    { asignatura: "Biología", ponderacion: 0.2 },
    { asignatura: "Química", ponderacion: 0.2 },
    { asignatura: "Matemáticas II", ponderacion: 0.1 },
    { asignatura: "Física", ponderacion: 0.1 }
  ],
  "Ciencias": [
    { asignatura: "Matemáticas II", ponderacion: 0.2 },
    { asignatura: "Física", ponderacion: 0.2 },
    { asignatura: "Química", ponderacion: 0.2 },
    { asignatura: "Biología", ponderacion: 0.2 }
  ],
  "Ciencias Sociales y Jurídicas": [
    { asignatura: "Matemáticas Aplicadas CCSS II", ponderacion: 0.2 },
    { asignatura: "Empresa y Diseño de Modelos de Negocio", ponderacion: 0.2 },
    { asignatura: "Matemáticas II", ponderacion: 0.2 },
    { asignatura: "Geografía", ponderacion: 0.2 },
    { asignatura: "Latín II", ponderacion: 0.2 }
  ],
  "Artes y Humanidades": [
    { asignatura: "Latín II", ponderacion: 0.2 },
    { asignatura: "Griego II", ponderacion: 0.2 },
    { asignatura: "Historia del Arte", ponderacion: 0.2 },
    { asignatura: "Dibujo Artístico II", ponderacion: 0.2 },
    { asignatura: "Diseño", ponderacion: 0.2 }
  ]
};

const DATASET_RESPALDO = [
  { grado: "Grado en Medicina", universidad: "Universidad del País Vasco / Euskal Herriko Unibertsitatea (Facultad de Medicina y Enfermería - Leioa)", tipo_universidad: "Pública", provincia: "Bizkaia", rama: "Ciencias de la Salud", nota_corte: 12.84, nota_oficial: true, modalidad: "Presencial", bilingue: true, precio_anual_eur: 1374, lat: 43.3312, lon: -2.9685 },
  { grado: "Grado en Medicina", universidad: "Universidad Complutense de Madrid (Facultad de Medicina)", tipo_universidad: "Pública", provincia: "Madrid", rama: "Ciencias de la Salud", nota_corte: 13.26, nota_oficial: true, modalidad: "Presencial", bilingue: false, precio_anual_eur: 1283, lat: 40.4445, lon: -3.7268 },
  { grado: "Grado en Ingeniería Informática", universidad: "Universidad del País Vasco / Euskal Herriko Unibertsitatea (Escuela de Ingeniería de Bilbao)", tipo_universidad: "Pública", provincia: "Bizkaia", rama: "Ingeniería y Arquitectura", nota_corte: 10.65, nota_oficial: true, modalidad: "Presencial", bilingue: true, precio_anual_eur: 1374, lat: 43.2634, lon: -2.9488 },
  { grado: "Grado en Ingeniería Informática", universidad: "Universidad de Deusto (Facultad de Ingeniería - Bilbao)", tipo_universidad: "Privada", provincia: "Bizkaia", rama: "Ingeniería y Arquitectura", nota_corte: 5.00, nota_oficial: false, modalidad: "Presencial", bilingue: true, precio_anual_eur: 9500, lat: 43.2712, lon: -2.9389 },
  { grado: "Grado en Ingeniería en Inteligencia Artificial", universidad: "Universidad Politécnica de Madrid (ETSI Informáticos)", tipo_universidad: "Pública", provincia: "Madrid", rama: "Ingeniería y Arquitectura", nota_corte: 12.18, nota_oficial: true, modalidad: "Presencial", bilingue: true, precio_anual_eur: 1283, lat: 40.4052, lon: -3.8394 },
  { grado: "Grado en Biotecnología", universidad: "Universitat Politècnica de València (ETSI Agronómica y del Medio Natural)", tipo_universidad: "Pública", provincia: "Valencia/València", rama: "Ciencias", nota_corte: 12.54, nota_oficial: true, modalidad: "Presencial", bilingue: false, precio_anual_eur: 1040, lat: 39.4811, lon: -0.3408 },
  { grado: "Grado en Administración y Dirección de Empresas (ADE)", universidad: "Universidad Carlos III de Madrid (Campus Getafe)", tipo_universidad: "Pública", provincia: "Madrid", rama: "Ciencias Sociales y Jurídicas", nota_corte: 11.42, nota_oficial: true, modalidad: "Presencial", bilingue: true, precio_anual_eur: 1015, lat: 40.3168, lon: -3.7275 },
  { grado: "Grado en Derecho", universidad: "Universidad de Granada (Facultad de Derecho)", tipo_universidad: "Pública", provincia: "Granada", rama: "Ciencias Sociales y Jurídicas", nota_corte: 9.85, nota_oficial: true, modalidad: "Presencial", bilingue: false, precio_anual_eur: 757, lat: 37.1815, lon: -3.6022 },
  { grado: "Grado en Bellas Artes", universidad: "Universidad del País Vasco / Euskal Herriko Unibertsitatea (Facultad de Bellas Artes - Leioa)", tipo_universidad: "Pública", provincia: "Bizkaia", rama: "Artes y Humanidades", nota_corte: 8.92, nota_oficial: true, modalidad: "Presencial", bilingue: true, precio_anual_eur: 984, lat: 43.3325, lon: -2.9698 },
  { grado: "Grado en Diseño", universidad: "Universitat de Barcelona (Facultad de Bellas Artes)", tipo_universidad: "Pública", provincia: "Barcelona", rama: "Artes y Humanidades", nota_corte: 10.45, nota_oficial: true, modalidad: "Presencial", bilingue: false, precio_anual_eur: 1061, lat: 41.3842, lon: 2.1156 }
];

function detectarRama(titulo) {
  const t = titulo.toLowerCase();
  if (/(medicina|enfermer|fisioterap|farmacia|odontolog|veterinar|biomedic|nutrici|psicolog|óptica|logoped|podolog|terapia ocupacional)/.test(t)) {
    return { rama: "Ciencias de la Salud", exp: true };
  }
  if (/(ingenier|arquitect|informátic|software|datos|robótic|telecomunic|aeroespacial|industrial|mecánic|eléctric|electrónic|navegación|náutica|edificación)/.test(t)) {
    return { rama: "Ingeniería y Arquitectura", exp: true };
  }
  if (/(matemátic|físic|químic|biolog|biotecnolog|geolog|estadístic|ciencias ambientales|ciencia y tecnología de los alimentos|enología)/.test(t)) {
    return { rama: "Ciencias", exp: true };
  }
  if (/(arte|diseño|bellas artes|música|filolog|lengua|literatura|historia|filosof|traducción|humanidades|arqueolog|patrimonio|conservación|restauración|danza|artes escénicas)/.test(t)) {
    return { rama: "Artes y Humanidades", exp: false };
  }
  return { rama: "Ciencias Sociales y Jurídicas", exp: false };
}

function parsearLineaCSV(linea, separador = ",") {
  const cols = [];
  let actual = "";
  let enComillas = false;
  for (let i = 0; i < linea.length; i++) {
    const c = linea[i];
    if (c === '"') {
      if (enComillas && linea[i + 1] === '"') { actual += '"'; i++; }
      else enComillas = !enComillas;
    } else if (c === separador && !enComillas) {
      cols.push(actual.trim());
      actual = "";
    } else {
      actual += c;
    }
  }
  cols.push(actual.trim());
  return cols;
}

function coordsCentro(provincia, centro) {
  const base = COORDS_PROVINCIAS[provincia] || [40.4168, -3.7038];
  let hash = 0;
  for (let i = 0; i < centro.length; i++) {
    hash = ((hash << 5) - hash) + centro.charCodeAt(i);
    hash |= 0;
  }
  const dLat = ((hash % 100) / 100) * 0.045;
  const dLon = (((hash >> 4) % 100) / 100) * 0.045;
  return {
    lat: Number((base[0] + dLat).toFixed(5)),
    lon: Number((base[1] + dLon).toFixed(5))
  };
}

function generarPonderacionesDesdeCortes(cortes) {
  const pondsSet = new Set();
  const ponds = [];
  cortes.forEach(c => {
    const clavePond = `${c.grado}__${c.provincia}`;
    if (!pondsSet.has(clavePond)) {
      pondsSet.add(clavePond);
      (PONDS_POR_RAMA[c.rama] || []).forEach(p => {
        ponds.push({
          grado: c.grado,
          provincia: c.provincia,
          asignatura: p.asignatura,
          ponderacion: p.ponderacion
        });
      });
    }
  });
  return ponds;
}

window.CARGAR_DATOS_UNIPATH = (async function () {
  try {
    const res = await fetch("./qedu.csv?v=" + Date.now());
    if (!res.ok) throw new Error(`HTTP ${res.status} al leer ./qedu.csv`);
    const raw = await res.text();
    const lineas = raw.replace(/^\uFEFF/, "").split(/\r?\n/).filter(l => l.trim().length > 0);

    if (lineas.length <= 1) throw new Error("qedu.csv está vacío o solo tiene cabecera");

    const separador = (lineas[0].match(/;/g) || []).length > (lineas[0].match(/,/g) || []).length ? ";" : ",";

    const cortes = [];
    for (let i = 1; i < lineas.length; i++) {
      const [
        nivel, ccaa, tipoUni, universidad, modalidad,
        tipoCentro, provincia, centro, titulacion, idioma, notaRaw
      ] = parsearLineaCSV(lineas[i], separador);

      if (!titulacion || !universidad) continue;

      const { rama, exp } = detectarRama(titulacion);
      const tarifa = PRECIOS_CCAA[ccaa] || { base: 850, exp: 1100, priv: 8500 };
      const factorDoble = nivel === "DOBLE GRADO" ? 1.18 : 1;
      const precioAnual = tipoUni === "Privada"
        ? Math.round(tarifa.priv * factorDoble)
        : Math.round((exp ? tarifa.exp : tarifa.base) * factorDoble);

      const notaLimpia = String(notaRaw || "").replace(",", ".");
      const notaNum = notaLimpia && !isNaN(parseFloat(notaLimpia)) ? parseFloat(notaLimpia) : 5.0;
      const { lat, lon } = coordsCentro(provincia, centro || universidad);
      const uniConCentro = centro ? `${universidad} (${centro})` : universidad;

      cortes.push({
        grado: titulacion,
        universidad: uniConCentro,
        tipo_universidad: tipoUni || "Pública",
        provincia: provincia || "Madrid",
        rama,
        nota_corte: notaNum,
        nota_oficial: Boolean(notaLimpia && !isNaN(parseFloat(notaLimpia))),
        modalidad: modalidad || "Presencial",
        bilingue: idioma === "Sí",
        precio_anual_eur: precioAnual,
        lat,
        lon
      });
    }

    if (!cortes.length) throw new Error("Sin filas válidas en qedu.csv");

    DATOS_CORTES = cortes;
    DATOS_PONDERACIONES = generarPonderacionesDesdeCortes(cortes);
    window.DATOS_CORTES = DATOS_CORTES;
    window.DATOS_PONDERACIONES = DATOS_PONDERACIONES;
    console.log(`✅ UNIPATH: ${DATOS_CORTES.length} titulaciones oficiales cargadas desde ./qedu.csv`);
  } catch (err) {
    console.error("❌ Error cargando ./qedu.csv (¿abriste sin servidor local?):", err.message);
    DATOS_CORTES = DATASET_RESPALDO;
    DATOS_PONDERACIONES = generarPonderacionesDesdeCortes(DATASET_RESPALDO);
    window.DATOS_CORTES = DATOS_CORTES;
    window.DATOS_PONDERACIONES = DATOS_PONDERACIONES;
  }
})();
