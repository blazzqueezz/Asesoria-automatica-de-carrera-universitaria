// ============================================================================
// CONFIGURACIÓN Y BASE DE DATOS DE GRADOS (CON PONDERACIONES REALES Y PERFIL DE ESTUDIO)
// ============================================================================

const GRADOS_DB = [
  {
    id: "ing-informatica",
    nombre: "Grado en Ingeniería Informática",
    rama: "Ingeniería y Arquitectura",
    notaCorte: 11.45,
    ponderaciones: {
      "Matemáticas II": 0.2,
      "Física": 0.2,
      "Tecnología e Ingeniería II": 0.2,
      "Dibujo Técnico II": 0.1,
      "Química": 0.1,
      "Economía de la Empresa": 0.1
    },
    // Perfil metodológico ideal del grado (escala 1 a 5 en cada eje):
    // practica (1=Teoría pura, 5=100% Práctica)
    // visual (1=Memorización textual, 5=Esquemas/Lógica visual)
    // proyectos (1=Examen tradicional, 5=Proyectos continuos)
    // equipo (1=Individual, 5=Trabajo en equipo)
    // constancia (1=Atracón final, 5=Constancia semanal)
    metodoIdeal: {
      practica: 5,
      visual: 4,
      proyectos: 5,
      equipo: 4,
      constancia: 4
    },
    descripcion: "Desarrollo de software, arquitectura de sistemas, inteligencia artificial y ciberseguridad con alta carga de laboratorios y proyectos."
  },
  {
    id: "medicina",
    nombre: "Grado en Medicina",
    rama: "Ciencias de la Salud",
    notaCorte: 13.18,
    ponderaciones: {
      "Biología": 0.2,
      "Química": 0.2,
      "Física": 0.1,
      "Matemáticas II": 0.1,
      "Matemáticas Aplicadas a las CCSS II": 0.1
    },
    metodoIdeal: {
      practica: 3,
      visual: 4,
      proyectos: 2,
      equipo: 3,
      constancia: 5
    },
    descripcion: "Formación clínica y biomédica intensiva. Requiere altísima capacidad de retención estructurada, estudio diario y rotaciones hospitalarias."
  },
  {
    id: "ade",
    nombre: "Grado en Administración y Dirección de Empresas (ADE)",
    rama: "Ciencias Sociales y Jurídicas",
    notaCorte: 9.85,
    ponderaciones: {
      "Matemáticas Aplicadas a las CCSS II": 0.2,
      "Matemáticas II": 0.2,
      "Economía de la Empresa": 0.2,
      "Geografía": 0.1,
      "Historia de la Filosofía": 0.1,
      "Inglés": 0.1
    },
    metodoIdeal: {
      practica: 4,
      visual: 3,
      proyectos: 4,
      equipo: 5,
      constancia: 3
    },
    descripcion: "Gestión financiera, estrategia corporativa, marketing y operaciones con fuerte enfoque en casos prácticos y presentaciones grupales."
  },
  {
    id: "derecho",
    nombre: "Grado en Derecho",
    rama: "Ciencias Sociales y Jurídicas",
    notaCorte: 9.40,
    ponderaciones: {
      "Historia de la Filosofía": 0.2,
      "Historia de España": 0.2,
      "Economía de la Empresa": 0.2,
      "Latín II": 0.2,
      "Geografía": 0.1,
      "Matemáticas Aplicadas a las CCSS II": 0.1
    },
    metodoIdeal: {
      practica: 2,
      visual: 2,
      proyectos: 2,
      equipo: 2,
      constancia: 4
    },
    descripcion: "Análisis normativo, argumentación jurídica y resolución de supuestos legales. Predomina el estudio teórico profundo y exámenes orales/escritos."
  },
  {
    id: "psicologia",
    nombre: "Grado en Psicología",
    rama: "Ciencias de la Salud",
    notaCorte: 10.92,
    ponderaciones: {
      "Biología": 0.2,
      "Matemáticas Aplicadas a las CCSS II": 0.2,
      "Matemáticas II": 0.2,
      "Química": 0.1,
      "Historia de la Filosofía": 0.1
    },
    metodoIdeal: {
      practica: 3,
      visual: 4,
      proyectos: 3,
      equipo: 4,
      constancia: 4
    },
    descripcion: "Estudio del comportamiento humano, neurociencia, psicometría e intervención clínica o social."
  },
  {
    id: "ing-industrial",
    nombre: "Grado en Ingeniería en Tecnologías Industriales",
    rama: "Ingeniería y Arquitectura",
    notaCorte: 11.80,
    ponderaciones: {
      "Matemáticas II": 0.2,
      "Física": 0.2,
      "Tecnología e Ingeniería II": 0.2,
      "Dibujo Técnico II": 0.2,
      "Química": 0.1
    },
    metodoIdeal: {
      practica: 4,
      visual: 5,
      proyectos: 4,
      equipo: 4,
      constancia: 5
    },
    descripcion: "Base físico-matemática sólida aplicada a mecánica, electrónica, automática, energía y organización industrial."
  },
  {
    id: "biotecnologia",
    nombre: "Grado en Biotecnología",
    rama: "Ciencias",
    notaCorte: 12.35,
    ponderaciones: {
      "Biología": 0.2,
      "Química": 0.2,
      "Matemáticas II": 0.2,
      "Física": 0.1
    },
    metodoIdeal: {
      practica: 5,
      visual: 4,
      proyectos: 4,
      equipo: 3,
      constancia: 5
    },
    descripcion: "Aplicación tecnológica de sistemas biológicos, genética, microbiología y procesos bioquímicos en laboratorio."
  },
  {
    id: "arquitectura",
    nombre: "Grado en Fundamentos de la Arquitectura",
    rama: "Ingeniería y Arquitectura",
    notaCorte: 10.45,
    ponderaciones: {
      "Dibujo Técnico II": 0.2,
      "Matemáticas II": 0.2,
      "Física": 0.2,
      "Fundamentos del Arte II": 0.2,
      "Tecnología e Ingeniería II": 0.1
    },
    metodoIdeal: {
      practica: 5,
      visual: 5,
      proyectos: 5,
      equipo: 4,
      constancia: 5
    },
    descripcion: "Diseño espacial, cálculo estructural, urbanismo y representación gráfica mediante taller continuo de proyectos."
  }
];

const ASIGNATURAS_DISPONIBLES = [
  "Matemáticas II",
  "Matemáticas Aplicadas a las CCSS II",
  "Física",
  "Química",
  "Biología",
  "Dibujo Técnico II",
  "Tecnología e Ingeniería II",
  "Economía de la Empresa",
  "Historia de España",
  "Historia de la Filosofía",
  "Geografía",
  "Latín II",
  "Fundamentos del Arte II",
  "Inglés"
];

// ============================================================================
// PUNTO 7: CUESTIONARIO REAL DE MÉTODOS Y HÁBITOS DE ESTUDIO
// ============================================================================

const CUESTIONARIO_METODOS_ESTUDIO = [
  {
    id: "practica",
    titulo: "1. Enfoque de aprendizaje (Teoría vs. Práctica)",
    pregunta: "¿Cómo asimilas mejor una materia nueva cuando te pones a estudiar?",
    opciones: [
      { valor: 1, texto: "Leyendo teoría a fondo y entendiendo todos los fundamentos conceptuales antes de tocar un ejercicio." },
      { valor: 2, texto: "Estudiando primero los apuntes teóricos y haciendo algunos ejemplos guiados al final." },
      { valor: 3, texto: "Combinando al 50% lectura de conceptos con resolución de problemas prácticos." },
      { valor: 4, texto: "Viendo un ejemplo rápido y lanzándome enseguida a resolver ejercicios y casos." },
      { valor: 5, texto: "Aprendiendo directamente haciendo: laboratorio, código, simulaciones o problemas reales." }
    ]
  },
  {
    id: "visual",
    titulo: "2. Procesamiento y retención de información",
    pregunta: "¿Cuál es tu herramienta principal para memorizar o estructurar un temario largo?",
    opciones: [
      { valor: 1, texto: "Lectura repetida de textos extensos, subrayado lineal y redacción de resúmenes escritos." },
      { valor: 2, texto: "Fórmulas, listas estructuradas y repetición espaciada sobre texto." },
      { valor: 3, texto: "Mixto: esquemas básicos apoyados con explicaciones redactadas." },
      { valor: 4, texto: "Mapas conceptuales, diagramas de flujo, códigos de colores y tablas comparativas." },
      { valor: 5, texto: "Esquemas visuales, gráficos, planos, modelos mentales o relaciones lógicas sin memorizar párrafos." }
    ]
  },
  {
    id: "proyectos",
    titulo: "3. Sistema de evaluación preferido",
    pregunta: "¿En qué formato de evaluación sueles sacar mejor rendimiento?",
    opciones: [
      { valor: 1, texto: "Un examen final teórico o de desarrollo donde demostrar todo lo estudiado de golpe." },
      { valor: 2, texto: "Exámenes parciales escritos de preguntas cortas o tipo test." },
      { valor: 3, texto: "Evaluación mixta: mitad examen escrito y mitad entregas prácticas." },
      { valor: 4, texto: "Entregas periódicas de casos prácticos, prácticas de laboratorio y defensa oral." },
      { valor: 5, texto: "Proyectos aplicados de larga duración (construir, diseñar, programar o investigar algo real)." }
    ]
  },
  {
    id: "equipo",
    titulo: "4. Dinámica de trabajo (Autonomía vs. Colaboración)",
    pregunta: "¿Cómo prefieres organizar tu ritmo y entorno de estudio?",
    opciones: [
      { valor: 1, texto: "100% por mi cuenta, a mi ritmo y sin depender de entregas de otras personas." },
      { valor: 2, texto: "Principalmente solo, comentando dudas puntuales con compañeros antes del examen." },
      { valor: 3, texto: "Me adapto bien tanto al estudio individual como a grupos pequeños." },
      { valor: 4, texto: "Me motiva repartir tareas, debatir en grupo y preparar presentaciones conjuntas." },
      { valor: 5, texto: "Rindo mucho más trabajando en equipo constantemente, resolviendo retos colaborativos." }
    ]
  },
  {
    id: "constancia",
    titulo: "5. Gestión del tiempo y carga semanal",
    pregunta: "¿Cómo sueles gestionar la carga de trabajo durante el curso?",
    opciones: [
      { valor: 1, texto: "Estudio por picos de intensidad: me concentro a muerte las semanas previas a los exámenes." },
      { valor: 2, texto: "Llevo lo mínimo al día y aumento mucho el ritmo cuando se acercan entregas." },
      { valor: 3, texto: "Mantengo un ritmo moderado y refuerzo en épocas de evaluación." },
      { valor: 4, texto: "Sigo una planificación semanal bastante estable de repasos y prácticas." },
      { valor: 5, texto: "Trabajo continuo todas las semanas: entregas constantes, talleres o estudio diario obligatorio." }
    ]
  }
];

// ============================================================================
// ESTADO GLOBAL DE LA APLICACIÓN
// ============================================================================

const state = {
  notaBachillerato: 8.2,
  notaFaseGeneral: 7.8,
  // Asignaturas cursadas por el usuario con su nota (0 a 10)
  asignaturasUsuario: [
    { nombre: "Matemáticas II", nota: 8.5 },
    { nombre: "Física", nota: 7.2 },
    { nombre: "Química", nota: 6.4 },
    { nombre: "Inglés", nota: 8.0 }
  ],
  // Respuestas del Punto 7 (Métodos de estudio, valores 1..5)
  metodosEstudio: {
    practica: 4,
    visual: 4,
    proyectos: 4,
    equipo: 3,
    constancia: 4
  },
  filtroRama: "TODAS",
  busqueda: ""
};

// ============================================================================
// MOTOR LEGÍTIMO DE CÁLCULO DE NOTA DE ADMISIÓN Y AFINIDAD REAL
// ============================================================================

/**
 * Calcula la nota de admisión sobre 14 puntos para un grado concreto
 * usando las 2 mejores asignaturas ponderadas del usuario.
 */
function calcularNotaAdmisionGrado(grado) {
  const notaAcceso = 0.6 * state.notaBachillerato + 0.4 * state.notaFaseGeneral;

  // Filtrar asignaturas del usuario que ponderan en este grado y tienen >= 5.0
  const aportaciones = state.asignaturasUsuario
    .map(asig => {
      const pond = grado.ponderaciones[asig.nombre] || 0;
      const puntos = asig.nota >= 5 ? asig.nota * pond : 0;
      return {
        nombre: asig.nombre,
        nota: asig.nota,
        ponderacion: pond,
        puntos
      };
    })
    .filter(item => item.ponderacion > 0)
    .sort((a, b) => b.puntos - a.puntos);

  const mejoresDos = aportaciones.slice(0, 2);
  const sumaEspecifica = mejoresDos.reduce((acc, item) => acc + item.puntos, 0);
  const notaTotal = Math.min(14, notaAcceso + sumaEspecifica);

  return {
    notaAcceso: Number(notaAcceso.toFixed(3)),
    sumaEspecifica: Number(sumaEspecifica.toFixed(3)),
    notaTotal: Number(notaTotal.toFixed(3)),
    mejoresDos,
    todasAportaciones: aportaciones
  };
}

/**
 * Calcula la afinidad real (0% - 100%) de forma continua y legítima combinando:
 * 1. Rendimiento real en las asignaturas clave del grado (45%)
 * 2. Compatibilidad con el método de estudio del Punto 7 (35%)
 * 3. Viabilidad académica respecto a la nota de corte (20%)
 */
function calcularAfinidadReal(grado) {
  // --------------------------------------------------------------------------
  // 1. AFINIDAD POR ASIGNATURAS Y NOTAS DEL ALUMNO (45% del total)
  // --------------------------------------------------------------------------
  // Evaluamos todas las asignaturas que ponderan en el grado (0.2 y 0.1).
  // Cada asignatura del grado aporta un peso proporcional a su ponderación (0.2 pesa el doble que 0.1).
  // Si el alumno la cursa, su rendimiento es (nota / 10).
  // Si NO la cursa, recibe una puntuación base baja (0.15) porque parte sin esa base,
  // pero sin colapsar a 0 si tiene otras asignaturas relevantes.
  const entradasPonderacion = Object.entries(grado.ponderaciones);
  let pesoTotalGrado = 0;
  let puntosObtenidosAsignaturas = 0;
  let asignaturasCoincidentes = 0;

  entradasPonderacion.forEach(([nombreAsig, pond]) => {
    const pesoRelativo = pond === 0.2 ? 2.0 : 1.0;
    pesoTotalGrado += pesoRelativo;

    const asigUsuario = state.asignaturasUsuario.find(a => a.nombre === nombreAsig);
    if (asigUsuario) {
      asignaturasCoincidentes++;
      // Curva no lineal suave: premiar notas altas y penalizar suspensos (<5)
      let factorNota = asigUsuario.nota / 10;
      if (asigUsuario.nota < 5) {
        factorNota *= 0.55;
      }
      puntosObtenidosAsignaturas += pesoRelativo * factorNota;
    } else {
      // No cursa esta asignatura del grado
      puntosObtenidosAsignaturas += pesoRelativo * 0.12;
    }
  });

  // Bonus de cobertura si el alumno tiene al menos 2 asignaturas de 0.2 del grado
  const coberturaRatio = pesoTotalGrado > 0 ? (puntosObtenidosAsignaturas / pesoTotalGrado) : 0;
  const scoreAsignaturas = Math.min(100, Math.max(0, coberturaRatio * 100));

  // --------------------------------------------------------------------------
  // 2. AFINIDAD POR MÉTODOS DE ESTUDIO - PUNTO 7 (35% del total)
  // --------------------------------------------------------------------------
  // Distancia media ponderada entre las respuestas del usuario (1..5) y el perfil del grado (1..5)
  const ejes = ["practica", "visual", "proyectos", "equipo", "constancia"];
  let sumaCompatibilidadEjes = 0;

  ejes.forEach(eje => {
    const valUsuario = state.metodosEstudio[eje] || 3;
    const valGrado = grado.metodoIdeal[eje] || 3;
    const diferencia = Math.abs(valUsuario - valGrado); // 0 a 4
    // Diferencia 0 -> 100%, Dif 1 -> 80%, Dif 2 -> 55%, Dif 3 -> 28%, Dif 4 -> 5%
    const compatibilidadEje = Math.max(5, 100 - Math.pow(diferencia, 1.35) * 15.5);
    sumaCompatibilidadEjes += compatibilidadEje;
  });

  const scoreMetodo = sumaCompatibilidadEjes / ejes.length;

  // --------------------------------------------------------------------------
  // 3. VIABILIDAD DE NOTA DE CORTE (20% del total)
  // --------------------------------------------------------------------------
  // Curva logística continua alrededor de la nota de corte (nunca salta brusco de 0 a 100)
  const admision = calcularNotaAdmisionGrado(grado);
  const margen = admision.notaTotal - grado.notaCorte; // positivo = supera corte, negativo = por debajo
  // Función sigmoide suave: margen = 0 -> ~68%, margen = +1.0 -> ~94%, margen = -1.0 -> ~32%, margen = -2.5 -> ~8%
  const sigmoide = 1 / (1 + Math.exp(-1.55 * (margen + 0.45)));
  const scoreCorte = sigmoide * 100;

  // --------------------------------------------------------------------------
  // CÁLCULO FINAL PONDERADO (0 - 100%)
  // --------------------------------------------------------------------------
  const afinidadFinal =
    scoreAsignaturas * 0.45 +
    scoreMetodo * 0.35 +
    scoreCorte * 0.20;

  return {
    total: Math.round(Math.min(99, Math.max(4, afinidadFinal))),
    desglose: {
      asignaturas: Math.round(scoreAsignaturas),
      metodo: Math.round(scoreMetodo),
      corte: Math.round(scoreCorte)
    },
    admision,
    asignaturasCoincidentes
  };
}

// ============================================================================
// UTILIDADES VISUALES Y DE PERFIL DE ESTUDIO
// ============================================================================

function obtenerColorAfinidad(porcentaje) {
  if (porcentaje >= 78) return { bar: "#10b981", badgeBg: "#ecfdf5", badgeText: "#065f46", label: "Alta afinidad" };
  if (porcentaje >= 55) return { bar: "#3b82f6", badgeBg: "#eff6ff", badgeText: "#1e40af", label: "Afinidad media-alta" };
  if (porcentaje >= 35) return { bar: "#f59e0b", badgeBg: "#fffbeb", badgeText: "#92400e", label: "Afinidad moderada" };
  return { bar: "#ef4444", badgeBg: "#fef2f2", badgeText: "#991b1b", label: "Baja afinidad" };
}

function obtenerResumenPerfilEstudio() {
  const m = state.metodosEstudio;
  const rasgos = [];

  if (m.practica >= 4) rasgos.push("Aprendizaje práctico / aplicado");
  else if (m.practica <= 2) rasgos.push("Base teórica / conceptual");
  else rasgos.push("Equilibrio teoría-práctica");

  if (m.visual >= 4) rasgos.push("Esquemas y lógica visual");
  else if (m.visual <= 2) rasgos.push("Lectura y síntesis textual");

  if (m.proyectos >= 4) rasgos.push("Evaluación por proyectos");
  else if (m.proyectos <= 2) rasgos.push("Exámenes tradicionales");

  if (m.equipo >= 4) rasgos.push("Trabajo colaborativo");
  else if (m.equipo <= 2) rasgos.push("Estudio autónomo");

  if (m.constancia >= 4) rasgos.push("Ritmo constante semanal");
  else if (m.constancia <= 2) rasgos.push("Intensivo pre-examen");

  return rasgos;
}

// ============================================================================
// RENDERIZADO DE LA INTERFAZ (DOM)
// ============================================================================

function renderAsignaturasUsuario() {
  const container = document.getElementById("lista-asignaturas-usuario");
  if (!container) return;

  container.innerHTML = state.asignaturasUsuario
    .map((asig, idx) => {
      const colorNota =
        asig.nota >= 8.5 ? "#059669" :
        asig.nota >= 6.5 ? "#2563eb" :
        asig.nota >= 5.0 ? "#d97706" : "#dc2626";

      return `
        <div class="asig-item" style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:10px 14px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; margin-bottom:8px;">
          <div style="flex:1; min-width:160px;">
            <span style="font-weight:600; color:#1e293b; font-size:0.95rem;">${asig.nombre}</span>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <input 
              type="range" 
              min="0" 
              max="10" 
              step="0.1" 
              value="${asig.nota}"
              oninput="actualizarNotaAsignatura(${idx}, this.value)"
              style="width:120px; accent-color:${colorNota}; cursor:pointer;"
            />
            <input 
              type="number" 
              min="0" 
              max="10" 
              step="0.1" 
              value="${asig.nota}"
              onchange="actualizarNotaAsignatura(${idx}, this.value)"
              style="width:64px; padding:4px 6px; border:1px solid #cbd5e1; border-radius:6px; font-weight:700; color:${colorNota}; text-align:center;"
            />
            <button 
              onclick="eliminarAsignatura(${idx})"
              title="Eliminar asignatura"
              style="background:#fee2e2; color:#b91c1c; border:none; border-radius:6px; padding:5px 9px; cursor:pointer; font-weight:700;"
            >✕</button>
          </div>
        </div>
      `;
    })
    .join("");

  // Actualizar selector de nuevas asignaturas
  const select = document.getElementById("select-nueva-asignatura");
  if (select) {
    const yaSeleccionadas = new Set(state.asignaturasUsuario.map(a => a.nombre));
    const disponibles = ASIGNATURAS_DISPONIBLES.filter(nombre => !yaSeleccionadas.has(nombre));
    select.innerHTML = disponibles.length
      ? disponibles.map(nombre => `<option value="${nombre}">${nombre}</option>`).join("")
      : `<option value="">Todas las asignaturas añadidas</option>`;
  }
}

function renderPunto7MetodosEstudio() {
  const container = document.getElementById("punto-7-cuestionario");
  if (!container) return;

  const resumenRasgos = obtenerResumenPerfilEstudio();

  const headerPerfil = `
    <div style="background:linear-gradient(135deg, #eff6ff 0%, #f5f3ff 100%); border:1px solid #c7d2fe; border-radius:12px; padding:14px 16px; margin-bottom:18px;">
      <div style="font-size:0.82rem; font-weight:700; text-transform:uppercase; letter-spacing:0.04em; color:#4338ca; margin-bottom:6px;">
        Tu perfil metodológico actual (Punto 7)
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:6px;">
        ${resumenRasgos.map(r => `
          <span style="background:#ffffff; color:#1e1b4b; border:1px solid #c7d2fe; padding:4px 10px; border-radius:999px; font-size:0.82rem; font-weight:600;">
            ${r}
          </span>
        `).join("")}
      </div>
    </div>
  `;

  const preguntasHTML = CUESTIONARIO_METODOS_ESTUDIO.map(bloque => {
    const valorActual = state.metodosEstudio[bloque.id];
    return `
      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:16px; margin-bottom:14px;">
        <div style="font-weight:700; color:#0f172a; font-size:0.98rem; margin-bottom:4px;">${bloque.titulo}</div>
        <div style="color:#475569; font-size:0.9rem; margin-bottom:12px;">${bloque.pregunta}</div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${bloque.opciones.map(op => {
            const seleccionado = valorActual === op.valor;
            return `
              <label 
                onclick="seleccionarMetodoEstudio('${bloque.id}', ${op.valor})"
                style="display:flex; align-items:flex-start; gap:10px; padding:10px 12px; border-radius:8px; cursor:pointer; border:1.5px solid ${seleccionado ? "#4f46e5" : "#e2e8f0"}; background:${seleccionado ? "#eef2ff" : "#f8fafc"}; transition:all 0.15s ease;"
              >
                <input 
                  type="radio" 
                  name="metodo_${bloque.id}" 
                  value="${op.valor}" 
                  ${seleccionado ? "checked" : ""}
                  style="margin-top:3px; accent-color:#4f46e5;"
                />
                <span style="font-size:0.88rem; color:${seleccionado ? "#1e1b4b" : "#334155"}; font-weight:${seleccionado ? "600" : "400"};">
                  ${op.texto}
                </span>
              </label>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = headerPerfil + preguntasHTML;
}

function renderResultadosGrados() {
  const container = document.getElementById("resultados-grados");
  if (!container) return;

  const gradosCalculados = GRADOS_DB
    .filter(g => state.filtroRama === "TODAS" || g.rama === state.filtroRama)
    .filter(g => g.nombre.toLowerCase().includes(state.busqueda.toLowerCase()))
    .map(grado => ({
      grado,
      calculo: calcularAfinidadReal(grado)
    }))
    .sort((a, b) => b.calculo.total - a.calculo.total);

  if (gradosCalculados.length === 0) {
    container.innerHTML = `<p style="color:#64748b; text-align:center; padding:24px;">No hay grados que coincidan con el filtro seleccionado.</p>`;
    return;
  }

  container.innerHTML = gradosCalculados
    .map(({ grado, calculo }) => {
      const estilo = obtenerColorAfinidad(calculo.total);
      const { admision, desglose } = calculo;
      const diferenciaCorte = (admision.notaTotal - grado.notaCorte).toFixed(2);
      const superaCorte = admision.notaTotal >= grado.notaCorte;

      // Chips de asignaturas ponderadas del grado comparadas con las del usuario
      const chipsPonderaciones = Object.entries(grado.ponderaciones)
        .sort((a, b) => b[1] - a[1])
        .map(([nombreAsig, pond]) => {
          const userAsig = state.asignaturasUsuario.find(a => a.nombre === nombreAsig);
          if (userAsig) {
            return `
              <span style="display:inline-flex; align-items:center; gap:5px; background:#ecfdf5; color:#065f46; border:1px solid #a7f3d0; padding:3px 9px; border-radius:999px; font-size:0.78rem; font-weight:600;">
                ✓ ${nombreAsig} (×${pond}) · Nota: ${userAsig.nota}
              </span>
            `;
          }
          return `
            <span style="display:inline-flex; align-items:center; gap:5px; background:#f1f5f9; color:#64748b; border:1px solid #e2e8f0; padding:3px 9px; border-radius:999px; font-size:0.78rem;">
              ${nombreAsig} (×${pond}) · No cursada
            </span>
          `;
        })
        .join("");

      return `
        <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:14px; padding:18px 20px; margin-bottom:16px; box-shadow:0 2px 6px rgba(15,23,42,0.04);">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:10px;">
            <div>
              <span style="font-size:0.75rem; font-weight:700; text-transform:uppercase; color:#6366f1; letter-spacing:0.04em;">${grado.rama}</span>
              <h3 style="margin:2px 0 4px 0; font-size:1.12rem; color:#0f172a;">${grado.nombre}</h3>
              <p style="margin:0; font-size:0.88rem; color:#475569;">${grado.descripcion}</p>
            </div>
            <div style="text-align:right; min-width:130px;">
              <div style="font-size:1.55rem; font-weight:800; color:${estilo.bar}; line-height:1.1;">
                ${calculo.total}%
              </div>
              <span style="display:inline-block; margin-top:4px; background:${estilo.badgeBg}; color:${estilo.badgeText}; font-size:0.75rem; font-weight:700; padding:2px 8px; border-radius:999px;">
                ${estilo.label}
              </span>
            </div>
          </div>

          <!-- Barra de progreso continua y proporcional -->
          <div style="width:100%; height:10px; background:#e2e8f0; border-radius:999px; overflow:hidden; margin:12px 0;">
            <div style="width:${calculo.total}%; height:100%; background:${estilo.bar}; border-radius:999px; transition:width 0.35s ease;"></div>
          </div>

          <!-- Desglose transparente de los 3 factores -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:10px 12px; margin-bottom:12px; font-size:0.83rem;">
            <div>
              <span style="color:#64748b;">Asignaturas y notas (45%):</span>
              <strong style="color:#0f172a; margin-left:4px;">${desglose.asignaturas}%</strong>
            </div>
            <div>
              <span style="color:#64748b;">Método de estudio (35%):</span>
              <strong style="color:#0f172a; margin-left:4px;">${desglose.metodo}%</strong>
            </div>
            <div>
              <span style="color:#64748b;">Viabilidad nota corte (20%):</span>
              <strong style="color:#0f172a; margin-left:4px;">${desglose.corte}%</strong>
            </div>
          </div>

          <!-- Nota de admisión calculada vs Nota de corte -->
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding-bottom:12px; border-bottom:1px solid #f1f5f9; margin-bottom:12px; font-size:0.88rem;">
            <div>
              <span style="color:#475569;">Tu nota ponderada para este grado:</span>
              <strong style="font-size:1rem; color:#0f172a; margin-left:4px;">${admision.notaTotal.toFixed(2)} / 14</strong>
              <span style="color:#64748b; font-size:0.8rem;">(Base: ${admision.notaAcceso.toFixed(2)} + Específicas: ${admision.sumaEspecifica.toFixed(2)})</span>
            </div>
            <div>
              <span style="color:#475569;">Nota de corte:</span>
              <strong style="color:#0f172a; margin-left:4px;">${grado.notaCorte.toFixed(2)}</strong>
              <span style="margin-left:6px; font-weight:700; color:${superaCorte ? "#059669" : "#dc2626"};">
                (${superaCorte ? "+" : ""}${diferenciaCorte})
              </span>
            </div>
          </div>

          <!-- Ponderaciones del grado -->
          <div>
            <div style="font-size:0.78rem; font-weight:700; color:#64748b; margin-bottom:6px;">
              PONDERACIONES DEL GRADO Y TU RENDIMIENTO:
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">
              ${chipsPonderaciones}
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// ============================================================================
// CONTROLADORES DE EVENTOS (ACTUALIZACIÓN EN TIEMPO REAL)
// ============================================================================

function actualizarNotaBase(tipo, valor) {
  const num = Math.min(10, Math.max(0, parseFloat(valor) || 0));
  if (tipo === "bachillerato") state.notaBachillerato = num;
  if (tipo === "faseGeneral") state.notaFaseGeneral = num;
  renderResultadosGrados();
}

function agregarAsignatura() {
  const select = document.getElementById("select-nueva-asignatura");
  const inputNota = document.getElementById("input-nueva-nota");
  if (!select || !select.value) return;

  const nota = Math.min(10, Math.max(0, parseFloat(inputNota?.value) || 7.0));
  state.asignaturasUsuario.push({
    nombre: select.value,
    nota: Number(nota.toFixed(1))
  });

  renderAsignaturasUsuario();
  renderResultadosGrados();
}

function actualizarNotaAsignatura(index, valor) {
  const num = Math.min(10, Math.max(0, parseFloat(valor) || 0));
  if (state.asignaturasUsuario[index]) {
    state.asignaturasUsuario[index].nota = Number(num.toFixed(1));
    renderAsignaturasUsuario();
    renderResultadosGrados();
  }
}

function eliminarAsignatura(index) {
  state.asignaturasUsuario.splice(index, 1);
  renderAsignaturasUsuario();
  renderResultadosGrados();
}

function seleccionarMetodoEstudio(ejeId, valor) {
  state.metodosEstudio[ejeId] = Number(valor);
  renderPunto7MetodosEstudio();
  renderResultadosGrados();
}

function filtrarPorRama(rama) {
  state.filtroRama = rama;
  renderResultadosGrados();
}

function buscarGrado(texto) {
  state.busqueda = texto;
  renderResultadosGrados();
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  const inputBach = document.getElementById("input-nota-bachillerato");
  const inputGen = document.getElementById("input-nota-general");

  if (inputBach) inputBach.value = state.notaBachillerato;
  if (inputGen) inputGen.value = state.notaFaseGeneral;

  renderAsignaturasUsuario();
  renderPunto7MetodosEstudio();
  renderResultadosGrados();
});
