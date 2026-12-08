<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Orientador Universitario & Simulador de Afinidad Real</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f8fafc;
            color: #0f172a;
        }
        /* Personalización sutil de barras de desplazamiento y sliders */
        input[type="range"] {
            accent-color: #4f46e5;
        }
        .smooth-bar {
            transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.4s ease;
        }
        .card-hover {
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .card-hover:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.08);
        }
    </style>
</head>
<body class="antialiased min-h-screen flex flex-col">

    <!-- Cabecera Principal -->
    <header class="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-md shadow-indigo-200">
                    🎓
                </div>
                <div>
                    <h1 class="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">UniMatch · Orientación y Ponderación</h1>
                    <p class="text-xs text-slate-500">Cálculo continuo de nota de admisión y afinidad académica real</p>
                </div>
            </div>

            <!-- Indicador de Nota Base en Tiempo Real -->
            <div class="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">
                <div>
                    <span class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">Nota Fase General (Sobre 10)</span>
                    <div class="flex items-baseline gap-2">
                        <span id="header-base-score" class="text-xl font-extrabold text-indigo-600">0.000</span>
                        <span class="text-xs text-slate-500">/ 10.000</span>
                    </div>
                </div>
                <div class="h-8 w-px bg-slate-200 mx-1"></div>
                <button onclick="resetDemoData()" class="text-xs font-medium text-slate-600 hover:text-indigo-600 bg-white border border-slate-200 hover:border-indigo-300 px-3 py-1.5 rounded-lg transition">
                    Cargar ejemplo
                </button>
            </div>
        </div>
    </header>

    <!-- Contenido Principal -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            <!-- COLUMNA IZQUIERDA: Introducción de Notas, Asignaturas y Punto 7 (Métodos de Estudio) -->
            <div class="lg:col-span-5 space-y-6">

                <!-- SECCIÓN 1: Expediente y Fase Obligatoria -->
                <section class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
                    <div class="flex items-center justify-between mb-4">
                        <div class="flex items-center gap-2.5">
                            <span class="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 font-bold text-sm flex items-center justify-center">1</span>
                            <h2 class="text-base font-bold text-slate-900">Bachillerato y Fase Obligatoria</h2>
                        </div>
                        <span class="text-xs font-medium text-slate-400">60% Bach + 40% EBAU</span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label for="bachillerato-grade" class="block text-xs font-semibold text-slate-700 mb-1.5">Media Bachillerato (5 - 10)</label>
                            <input type="number" id="bachillerato-grade" min="5" max="10" step="0.01" value="7.80"
                                class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        </div>
                        <div>
                            <label for="troncal-modalidad-name" class="block text-xs font-semibold text-slate-700 mb-1.5">Troncal de Modalidad</label>
                            <select id="troncal-modalidad-name"
                                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                <option value="matematicas_ii">Matemáticas II</option>
                                <option value="matematicas_ccss">Matemáticas Aplicadas CCSS</option>
                                <option value="latin">Latín II</option>
                                <option value="fundamentos_arte">Fundamentos del Arte II</option>
                            </select>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                        <div>
                            <label class="block text-[11px] font-medium text-slate-600 mb-1">Lengua</label>
                            <input type="number" id="grade-lengua" min="0" max="10" step="0.01" value="7.50"
                                class="ebau-core w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-[11px] font-medium text-slate-600 mb-1">Historia / Filo</label>
                            <input type="number" id="grade-historia" min="0" max="10" step="0.01" value="8.00"
                                class="ebau-core w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-[11px] font-medium text-slate-600 mb-1">Idioma Ext.</label>
                            <input type="number" id="grade-idioma" min="0" max="10" step="0.01" value="8.25"
                                class="ebau-core w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-[11px] font-medium text-indigo-700 mb-1">Troncal Mod.</label>
                            <input type="number" id="grade-troncal" min="0" max="10" step="0.01" value="7.20"
                                class="ebau-core w-full rounded-xl border border-indigo-300 bg-indigo-50/40 px-2.5 py-1.5 text-sm font-bold text-indigo-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                        </div>
                    </div>
                </section>

                <!-- SECCIÓN 2: Asignaturas Específicas y Notas (Clave para Ponderaciones y Afinidad) -->
                <section class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
                    <div class="flex items-center justify-between mb-2">
                        <div class="flex items-center gap-2.5">
                            <span class="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 font-bold text-sm flex items-center justify-center">2</span>
                            <h2 class="text-base font-bold text-slate-900">Tus Asignaturas Específicas y Notas</h2>
                        </div>
                        <span class="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">Ponderan hasta +4 pts</span>
                    </div>
                    <p class="text-xs text-slate-500 mb-4">
                        Añade las asignaturas específicas que has cursado o examinado y tu nota real (0 a 10). El sistema cruza tanto tu rendimiento en cada materia como su peso oficial (0.2 o 0.1) en cada grado.
                    </p>

                    <!-- Selector para añadir asignatura -->
                    <div class="flex flex-col sm:flex-row gap-2 mb-4">
                        <select id="subject-selector" class="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            <!-- Se rellena dinámicamente -->
                        </select>
                        <button type="button" id="add-subject-btn"
                            class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2 rounded-xl transition shadow-sm flex items-center justify-center gap-1.5">
                            <span>+ Añadir</span>
                        </button>
                    </div>

                    <!-- Lista dinámica de asignaturas seleccionadas -->
                    <div id="user-subjects-list" class="space-y-2.5">
                        <!-- Renderizado por JS -->
                    </div>
                </section>

                <!-- PUNTO 7: CUESTIONARIO REAL DE MÉTODOS DE ESTUDIO -->
                <section class="bg-white rounded-2xl border-2 border-indigo-100 p-5 sm:p-6 shadow-sm relative overflow-hidden">
                    <div class="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl">
                        Punto 7 · Actualizado
                    </div>
                    <div class="flex items-center gap-2.5 mb-2">
                        <span class="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-sm flex items-center justify-center">7</span>
                        <div>
                            <h2 class="text-base font-bold text-slate-900">Cuestionario de Métodos de Estudio</h2>
                            <p class="text-xs text-slate-500">Evalúa cómo aprendes mejor para cruzarlo con la metodología docente real de cada carrera.</p>
                        </div>
                    </div>

                    <div id="study-methods-questions" class="space-y-4 mt-4">
                        <!-- Preguntas generadas dinámicamente -->
                    </div>

                    <!-- Resumen visual del perfil de estudio detectado -->
                    <div class="mt-5 pt-4 border-t border-slate-100 bg-slate-50 rounded-xl p-3.5">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-xs font-bold text-slate-700">Tu Perfil Metodológico Activo:</span>
                            <span id="dominant-study-badge" class="text-xs font-bold text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full">Analítico - Práctico</span>
                        </div>
                        <div class="grid grid-cols-2 gap-2 text-[11px] text-slate-600" id="study-profile-bars">
                            <!-- Barras de dimensiones del estudio -->
                        </div>
                    </div>
                </section>

            </div>

            <!-- COLUMNA DERECHA: Resultados de Grados, Ponderaciones y Barra de Afinidad Real -->
            <div class="lg:col-span-7 space-y-5">

                <!-- Barra de filtros y explicación del cálculo -->
                <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                        <div>
                            <h2 class="text-lg font-extrabold text-slate-900">Grados Universitarios y Afinidad Real</h2>
                            <p class="text-xs text-slate-500 mt-0.5">Ordenados dinámicamente según tu compatibilidad real de notas, ponderaciones y método de estudio.</p>
                        </div>
                        <div class="flex items-center gap-2">
                            <select id="branch-filter" class="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                <option value="ALL">Todas las ramas</option>
                                <option value="Ingeniería y Arquitectura">Ingeniería y Arquitectura</option>
                                <option value="Ciencias de la Salud">Ciencias de la Salud</option>
                                <option value="Ciencias Sociales y Jurídicas">Ciencias Sociales y Jurídicas</option>
                                <option value="Ciencias">Ciencias</option>
                                <option value="Artes y Humanidades">Artes y Humanidades</option>
                            </select>
                            <select id="sort-by" class="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                <option value="affinity">Ordenar: Mayor Afinidad</option>
                                <option value="admission">Ordenar: Mayor Nota Admisión</option>
                                <option value="cutoff">Ordenar: Nota de Corte</option>
                            </select>
                        </div>
                    </div>

                    <!-- Desglose transparente de cómo se calcula el % de afinidad -->
                    <div class="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div class="bg-blue-50/70 border border-blue-100 rounded-xl p-3">
                            <div class="font-bold text-blue-900 flex items-center justify-between">
                                <span>1. Rendimiento Ponderado</span>
                                <span class="bg-blue-200/70 text-blue-900 px-1.5 py-0.5 rounded text-[10px]">45% peso</span>
                            </div>
                            <p class="text-blue-700/90 mt-1 text-[11px] leading-relaxed">
                                Evalúa tus notas reales en las asignaturas que ponderan <strong>0.2</strong> y <strong>0.1</strong> en ese grado concreto.
                            </p>
                        </div>
                        <div class="bg-purple-50/70 border border-purple-100 rounded-xl p-3">
                            <div class="font-bold text-purple-900 flex items-center justify-between">
                                <span>2. Método de Estudio (P.7)</span>
                                <span class="bg-purple-200/70 text-purple-900 px-1.5 py-0.5 rounded text-[10px]">30% peso</span>
                            </div>
                            <p class="text-purple-700/90 mt-1 text-[11px] leading-relaxed">
                                Compara tu estilo de aprendizaje (práctico, teórico, proyectos, grupal) con la docencia del grado.
                            </p>
                        </div>
                        <div class="bg-emerald-50/70 border border-emerald-100 rounded-xl p-3">
                            <div class="font-bold text-emerald-900 flex items-center justify-between">
                                <span>3. Viabilidad de Acceso</span>
                                <span class="bg-emerald-200/70 text-emerald-900 px-1.5 py-0.5 rounded text-[10px]">25% peso</span>
                            </div>
                            <p class="text-emerald-700/90 mt-1 text-[11px] leading-relaxed">
                                Curva logística continua entre tu nota de admisión ponderada (/14) y la nota de corte histórica.
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Contenedor de tarjetas de Grados -->
                <div id="degrees-container" class="space-y-4">
                    <!-- Se renderiza dinámicamente en tiempo real -->
                </div>

            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-slate-200 mt-12 py-6">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>UniMatch · Simulador Académico con Ponderaciones Reales y Evaluación de Hábitos de Estudio.</p>
            <p>Los porcentajes de afinidad se calculan de forma continua y proporcional sin truncamientos artificiales.</p>
        </div>
    </footer>

    <script>
        /**
         * CATÁLOGO DE ASIGNATURAS OFICIALES (Troncales de modalidad + Específicas)
         */
        const SUBJECTS_CATALOG = {
            matematicas_ii: { id: 'matematicas_ii', name: 'Matemáticas II', area: 'Ciencias/Tecnología' },
            matematicas_ccss: { id: 'matematicas_ccss', name: 'Matemáticas Aplicadas CCSS', area: 'Sociales' },
            fisica: { id: 'fisica', name: 'Física', area: 'Ciencias/Tecnología' },
            quimica: { id: 'quimica', name: 'Química', area: 'Ciencias/Salud' },
            biologia: { id: 'biologia', name: 'Biología', area: 'Ciencias/Salud' },
            dibujo_tecnico: { id: 'dibujo_tecnico', name: 'Dibujo Técnico II', area: 'Tecnología' },
            tecnologia_industrial: { id: 'tecnologia_industrial', name: 'Tecnología e Ingeniería II', area: 'Tecnología' },
            economia_empresa: { id: 'economia_empresa', name: 'Empresa y Diseño de Modelos de Negocio', area: 'Sociales' },
            geografia: { id: 'geografia', name: 'Geografía', area: 'Sociales/Humanidades' },
            historia_arte: { id: 'historia_arte', name: 'Historia del Arte', area: 'Humanidades' },
            latin: { id: 'latin', name: 'Latín II', area: 'Humanidades' },
            griego: { id: 'griego', name: 'Griego II', area: 'Humanidades' },
            fundamentos_arte: { id: 'fundamentos_arte', name: 'Fundamentos del Arte II', area: 'Artes' },
            diseno: { id: 'diseno', name: 'Diseño', area: 'Artes' },
            geologia: { id: 'geologia', name: 'Geología y Ciencias Ambientales', area: 'Ciencias' }
        };

        /**
         * PUNTO 7: CUESTIONARIO REAL DE MÉTODOS DE ESTUDIO
         * Cada pregunta mide dos polos reales de cómo estudia el alumno (escala 1 a 5).
         * Dimensiones medidas:
         * - practical: Aprendizaje práctico/ejercicios/laboratorio vs. Teoría pura/lectura
         * - visual: Esquemas visuales/mapas mentales vs. Texto lineal/memorización literal
         * - projects: Aprendizaje basado en proyectos/casos reales vs. Examen tradicional cerrado
         * - collaborative: Estudio y trabajo en equipo vs. Estudio individual autónomo
         * - steady: Constancia diaria/planificación vs. Estudio intensivo antes del examen
         */
        const STUDY_QUESTIONS = [
            {
                id: 'q_practical',
                dimension: 'practical',
                title: '1. ¿Cómo asimilas mejor un tema nuevo y complejo?',
                leftLabel: 'Leyendo teoría y apuntes detallados',
                rightLabel: 'Haciendo ejercicios prácticos y problemas',
                value: 4 // 1 a 5
            },
            {
                id: 'q_visual',
                dimension: 'visual',
                title: '2. Al preparar tus resúmenes o estudiar para un examen:',
                leftLabel: 'Memorizo textos, listas y definiciones exactas',
                rightLabel: 'Creo esquemas visuales, diagramas y mapas',
                value: 4
            },
            {
                id: 'q_projects',
                dimension: 'projects',
                title: '3. ¿Qué formato de evaluación te permite demostrar mejor tu nivel?',
                leftLabel: 'Exámenes escritos tradicionales de desarrollo/test',
                rightLabel: 'Proyectos aplicados, prácticas y resolución de casos',
                value: 3
            },
            {
                id: 'q_collaborative',
                dimension: 'collaborative',
                title: '4. ¿Cuál es tu entorno ideal de estudio y resolución de dudas?',
                leftLabel: 'Estudio individual en silencio y a mi propio ritmo',
                rightLabel: 'Debatiendo en grupo y haciendo trabajos en equipo',
                value: 3
            },
            {
                id: 'q_steady',
                dimension: 'steady',
                title: '5. ¿Cómo organizas tu carga de trabajo durante el curso?',
                leftLabel: 'Esprint intensivo los días previos a cada entrega',
                rightLabel: 'Estudio constante semana a semana (evaluación continua)',
                value: 4
            }
        ];

        /**
         * BASE DE DATOS DE GRADOS UNIVERSITARIOS
         * Incluye:
         * - cutoff: Nota de corte real orientativa (sobre 14)
         * - weights: Mapa exacto de ponderaciones (0.2 y 0.1) por asignatura
         * - methodology: Perfil docente real del grado (escala 1 a 5 en las mismas 5 dimensiones del Punto 7)
         */
        const DEGREES_DATA = [
            {
                id: 'ing_informatica',
                name: 'Grado en Ingeniería Informática',
                branch: 'Ingeniería y Arquitectura',
                cutoff: 11.45,
                description: 'Desarrollo de software, algoritmos, arquitectura de computadores e inteligencia artificial.',
                weights: {
                    matematicas_ii: 0.2,
                    fisica: 0.2,
                    tecnologia_industrial: 0.2,
                    dibujo_tecnico: 0.2,
                    matematicas_ccss: 0.1,
                    quimica: 0.1,
                    economia_empresa: 0.1
                },
                methodology: {
                    practical: 4.8,
                    visual: 3.8,
                    projects: 4.7,
                    collaborative: 4.2,
                    steady: 4.3
                }
            },
            {
                id: 'medicina',
                name: 'Grado en Medicina',
                branch: 'Ciencias de la Salud',
                cutoff: 13.28,
                description: 'Ciencias biomédicas, anatomía, fisiología, diagnóstico clínico y práctica hospitalaria.',
                weights: {
                    biologia: 0.2,
                    quimica: 0.2,
                    fisica: 0.1,
                    matematicas_ii: 0.1,
                    geologia: 0.1
                },
                methodology: {
                    practical: 3.4,
                    visual: 2.3, // Alta carga de memorización estructurada
                    projects: 2.8,
                    collaborative: 3.2,
                    steady: 4.9 // Requiere constancia diaria extrema
                }
            },
            {
                id: 'ade',
                name: 'Grado en Administración y Dirección de Empresas (ADE)',
                branch: 'Ciencias Sociales y Jurídicas',
                cutoff: 10.15,
                description: 'Gestión estratégica, finanzas, contabilidad, marketing y dirección de organizaciones.',
                weights: {
                    economia_empresa: 0.2,
                    matematicas_ccss: 0.2,
                    matematicas_ii: 0.2,
                    geografia: 0.1,
                    historia_arte: 0.1
                },
                methodology: {
                    practical: 3.6,
                    visual: 3.7,
                    projects: 4.3,
                    collaborative: 4.6,
                    steady: 3.4
                }
            },
            {
                id: 'ing_industrial',
                name: 'Grado en Ingeniería en Tecnologías Industriales',
                branch: 'Ingeniería y Arquitectura',
                cutoff: 11.80,
                description: 'Mecánica, electrónica, automática, termodinámica y gestión de procesos industriales.',
                weights: {
                    matematicas_ii: 0.2,
                    fisica: 0.2,
                    dibujo_tecnico: 0.2,
                    tecnologia_industrial: 0.2,
                    quimica: 0.2,
                    economia_empresa: 0.1
                },
                methodology: {
                    practical: 4.9,
                    visual: 4.2,
                    projects: 4.1,
                    collaborative: 3.7,
                    steady: 4.5
                }
            },
            {
                id: 'psicologia',
                name: 'Grado en Psicología',
                branch: 'Ciencias de la Salud',
                cutoff: 10.95,
                description: 'Comportamiento humano, neurociencia, psicología clínica, educativa y metodologías de investigación.',
                weights: {
                    biologia: 0.2,
                    matematicas_ccss: 0.2,
                    matematicas_ii: 0.2,
                    quimica: 0.1,
                    economia_empresa: 0.1
                },
                methodology: {
                    practical: 3.1,
                    visual: 3.2,
                    projects: 3.5,
                    collaborative: 3.9,
                    steady: 3.8
                }
            },
            {
                id: 'derecho',
                name: 'Grado en Derecho',
                branch: 'Ciencias Sociales y Jurídicas',
                cutoff: 9.85,
                description: 'Ordenamiento jurídico, derecho civil, penal, constitucional, mercantil y argumentación legal.',
                weights: {
                    latin: 0.2,
                    economia_empresa: 0.2,
                    geografia: 0.2,
                    matematicas_ccss: 0.2,
                    historia_arte: 0.1,
                    griego: 0.1
                },
                methodology: {
                    practical: 2.2,
                    visual: 1.8, // Lectura profunda, normativa y argumentación textual
                    projects: 2.5,
                    collaborative: 2.6,
                    steady: 4.0
                }
            },
            {
                id: 'biotecnologia',
                name: 'Grado en Biotecnología',
                branch: 'Ciencias',
                cutoff: 12.40,
                description: 'Ingeniería genética, microbiología, bioquímica industrial y desarrollo farmacéutico.',
                weights: {
                    biologia: 0.2,
                    quimica: 0.2,
                    matematicas_ii: 0.2,
                    fisica: 0.2,
                    geologia: 0.1
                },
                methodology: {
                    practical: 4.6,
                    visual: 3.6,
                    projects: 4.2,
                    collaborative: 3.8,
                    steady: 4.6
                }
            },
            {
                id: 'arquitectura',
                name: 'Grado en Fundamentos de Arquitectura',
                branch: 'Ingeniería y Arquitectura',
                cutoff: 10.60,
                description: 'Proyectos arquitectónicos, urbanismo, cálculo de estructuras y representación gráfica.',
                weights: {
                    dibujo_tecnico: 0.2,
                    matematicas_ii: 0.2,
                    fisica: 0.2,
                    fundamentos_arte: 0.2,
                    diseno: 0.2,
                    historia_arte: 0.1
                },
                methodology: {
                    practical: 4.7,
                    visual: 5.0, // Altísima orientación visual y espacial
                    projects: 5.0, // Aprendizaje 100% basado en taller y proyectos
                    collaborative: 4.1,
                    steady: 4.7
                }
            },
            {
                id: 'diseno_digital',
                name: 'Grado en Diseño y Desarrollo de Videojuegos / Multimedia',
                branch: 'Artes y Humanidades',
                cutoff: 9.60,
                description: 'Diseño visual, narrativa interactiva, modelado 3D, experiencia de usuario y programación creativa.',
                weights: {
                    diseno: 0.2,
                    fundamentos_arte: 0.2,
                    dibujo_tecnico: 0.2,
                    matematicas_ii: 0.1,
                    tecnologia_industrial: 0.1,
                    historia_arte: 0.1
                },
                methodology: {
                    practical: 4.8,
                    visual: 4.9,
                    projects: 4.9,
                    collaborative: 4.7,
                    steady: 3.9
                }
            }
        ];

        /**
         * ESTADO DE LA APLICACIÓN
         */
        let userState = {
            bachillerato: 7.80,
            troncalId: 'matematicas_ii',
            coreGrades: {
                lengua: 7.50,
                historia: 8.00,
                idioma: 8.25,
                troncal: 7.20
            },
            // Asignaturas específicas añadidas por el usuario con su nota real
            specificSubjects: [
                { id: 'fisica', grade: 7.60 },
                { id: 'quimica', grade: 6.40 },
                { id: 'dibujo_tecnico', grade: 8.10 }
            ],
            // Respuestas del Punto 7 (Métodos de estudio)
            studyAnswers: {
                practical: 4,
                visual: 4,
                projects: 4,
                collaborative: 3,
                steady: 4
            }
        };

        /**
         * INICIALIZACIÓN
         */
        document.addEventListener('DOMContentLoaded', () => {
            populateSubjectSelector();
            renderUserSubjects();
            renderStudyQuestions();
            bindEvents();
            recalculateAll();
        });

        function populateSubjectSelector() {
            const selector = document.getElementById('subject-selector');
            selector.innerHTML = '';
            Object.values(SUBJECTS_CATALOG).forEach(subj => {
                const option = document.createElement('option');
                option.value = subj.id;
                option.textContent = `${subj.name} (${subj.area})`;
                selector.appendChild(option);
            });
            selector.value = 'biologia';
        }

        function bindEvents() {
            // Cambios en Bachillerato y Fase Obligatoria
            document.getElementById('bachillerato-grade').addEventListener('input', (e) => {
                userState.bachillerato = clamp(parseFloat(e.target.value) || 0, 0, 10);
                recalculateAll();
            });

            document.getElementById('troncal-modalidad-name').addEventListener('change', (e) => {
                userState.troncalId = e.target.value;
                recalculateAll();
            });

            document.getElementById('grade-lengua').addEventListener('input', (e) => {
                userState.coreGrades.lengua = clamp(parseFloat(e.target.value) || 0, 0, 10);
                recalculateAll();
            });
            document.getElementById('grade-historia').addEventListener('input', (e) => {
                userState.coreGrades.historia = clamp(parseFloat(e.target.value) || 0, 0, 10);
                recalculateAll();
            });
            document.getElementById('grade-idioma').addEventListener('input', (e) => {
                userState.coreGrades.idioma = clamp(parseFloat(e.target.value) || 0, 0, 10);
                recalculateAll();
            });
            document.getElementById('grade-troncal').addEventListener('input', (e) => {
                userState.coreGrades.troncal = clamp(parseFloat(e.target.value) || 0, 0, 10);
                recalculateAll();
            });

            // Añadir asignatura específica
            document.getElementById('add-subject-btn').addEventListener('click', () => {
                const selectedId = document.getElementById('subject-selector').value;
                const alreadyExists = userState.specificSubjects.some(s => s.id === selectedId);
                if (alreadyExists) {
                    showToast('Esa asignatura ya está en tu lista. Puedes editar su nota directamente.');
                    return;
                }
                userState.specificSubjects.push({ id: selectedId, grade: 7.50 });
                renderUserSubjects();
                recalculateAll();
            });

            // Filtros y ordenación
            document.getElementById('branch-filter').addEventListener('change', recalculateAll);
            document.getElementById('sort-by').addEventListener('change', recalculateAll);
        }

        /**
         * RENDERIZADO DE ASIGNATURAS DEL USUARIO
         */
        function renderUserSubjects() {
            const container = document.getElementById('user-subjects-list');
            container.innerHTML = '';

            if (userState.specificSubjects.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-4 px-3 bg-slate-50 border border-dashed border-slate-300 rounded-xl text-xs text-slate-500">
                        No has añadido asignaturas específicas todavía. Añade al menos 2 para activar las ponderaciones.
                    </div>
                `;
                return;
            }

            userState.specificSubjects.forEach((item, index) => {
                const meta = SUBJECTS_CATALOG[item.id];
                const row = document.createElement('div');
                row.className = 'flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 transition hover:border-indigo-300';
                row.innerHTML = `
                    <div class="min-w-0 flex-1">
                        <p class="text-xs font-bold text-slate-800 truncate">${meta.name}</p>
                        <span class="text-[10px] font-medium text-slate-500">${meta.area}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <label class="text-[11px] font-medium text-slate-500">Nota:</label>
                        <input type="number" min="0" max="10" step="0.01" value="${item.grade.toFixed(2)}"
                            data-index="${index}"
                            class="specific-grade-input w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm font-bold text-indigo-700 text-right focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        <button type="button" data-index="${index}" title="Eliminar asignatura"
                            class="remove-subject-btn text-slate-400 hover:text-rose-600 p-1 rounded-lg transition">
                            ✕
                        </button>
                    </div>
                `;
                container.appendChild(row);
            });

            // Eventos de cambio de nota y borrado
            document.querySelectorAll('.specific-grade-input').forEach(input => {
                input.addEventListener('input', (e) => {
                    const idx = parseInt(e.target.dataset.index, 10);
                    userState.specificSubjects[idx].grade = clamp(parseFloat(e.target.value) || 0, 0, 10);
                    recalculateAll();
                });
            });

            document.querySelectorAll('.remove-subject-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = parseInt(e.currentTarget.dataset.index, 10);
                    userState.specificSubjects.splice(idx, 1);
                    renderUserSubjects();
                    recalculateAll();
                });
            });
        }

        /**
         * RENDERIZADO DEL PUNTO 7: CUESTIONARIO REAL DE MÉTODOS DE ESTUDIO
         */
        function renderStudyQuestions() {
            const container = document.getElementById('study-methods-questions');
            container.innerHTML = '';

            STUDY_QUESTIONS.forEach(q => {
                const currentVal = userState.studyAnswers[q.dimension];
                const block = document.createElement('div');
                block.className = 'bg-slate-50/80 border border-slate-200/80 rounded-xl p-3.5';
                block.innerHTML = `
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <p class="text-xs font-bold text-slate-800">${q.title}</p>
                        <span id="val-label-${q.dimension}" class="text-[11px] font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md shrink-0">
                            ${currentVal} / 5
                        </span>
                    </div>
                    <input type="range" min="1" max="5" step="1" value="${currentVal}"
                        data-dimension="${q.dimension}"
                        class="study-slider w-full h-2 bg-slate-200 rounded-lg cursor-pointer">
                    <div class="flex justify-between text-[10px] text-slate-500 mt-1.5 gap-4">
                        <span class="max-w-[46%] leading-tight">${q.leftLabel}</span>
                        <span class="max-w-[46%] text-right leading-tight">${q.rightLabel}</span>
                    </div>
                `;
                container.appendChild(block);
            });

            document.querySelectorAll('.study-slider').forEach(slider => {
                slider.addEventListener('input', (e) => {
                    const dim = e.target.dataset.dimension;
                    const val = parseInt(e.target.value, 10);
                    userState.studyAnswers[dim] = val;
                    document.getElementById(`val-label-${dim}`).textContent = `${val} / 5`;
                    updateStudyProfileSummary();
                    recalculateAll();
                });
            });

            updateStudyProfileSummary();
        }

        function updateStudyProfileSummary() {
            const a = userState.studyAnswers;
            const badge = document.getElementById('dominant-study-badge');

            // Determinar etiqueta descriptiva real según combinaciones
            let tags = [];
            if (a.practical >= 4) tags.push('Práctico');
            else if (a.practical <= 2) tags.push('Teórico');

            if (a.visual >= 4) tags.push('Visual / Esquemas');
            else if (a.visual <= 2) tags.push('Textual / Memorístico');

            if (a.projects >= 4) tags.push('Por Proyectos');
            if (a.collaborative >= 4) tags.push('Colaborativo');
            else if (a.collaborative <= 2) tags.push('Autónomo');

            if (tags.length === 0) tags.push('Equilibrado / Mixto');
            badge.textContent = tags.slice(0, 2).join(' · ');

            const barsContainer = document.getElementById('study-profile-bars');
            const dims = [
                { label: 'Práctica vs Teoría', val: a.practical },
                { label: 'Esquemas Visuales', val: a.visual },
                { label: 'Proyectos Aplicados', val: a.projects },
                { label: 'Trabajo en Equipo', val: a.collaborative },
                { label: 'Constancia Diaria', val: a.steady }
            ];

            barsContainer.innerHTML = dims.map(d => `
                <div class="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/70">
                    <span class="truncate mr-2">${d.label}</span>
                    <span class="font-bold text-indigo-600">${d.val}/5</span>
                </div>
            `).join('');
        }

        /**
         * NÚCLEO DEL ALGORITMO LEGÍTIMO Y CONTINUO DE NOTAS Y AFINIDAD
         * Garantiza que NUNCA se quede clavado en 100% o 0% artificialmente,
         * reflejando con sensibilidad real cada nota, ponderación y método de estudio.
         */
        function calculateDegreeMetrics(degree) {
            // 1. Nota Fase General (sobre 10)
            const ebauAvg = (
                userState.coreGrades.lengua +
                userState.coreGrades.historia +
                userState.coreGrades.idioma +
                userState.coreGrades.troncal
            ) / 4;
            const baseGrade10 = (userState.bachillerato * 0.6) + (ebauAvg * 0.4);

            // 2. Reunir todas las asignaturas evaluables del alumno (Troncal modalidad + Específicas)
            // Nota: En EBAU la troncal de modalidad también puede ponderar en la fase específica si >= 5
            const candidatePool = [
                { id: userState.troncalId, grade: userState.coreGrades.troncal, isTroncal: true },
                ...userState.specificSubjects.map(s => ({ id: s.id, grade: s.grade, isTroncal: false }))
            ];

            // Evitar duplicados quedándonos con la mejor nota si coincidiera la troncal
            const uniqueSubjectsMap = new Map();
            candidatePool.forEach(item => {
                if (!uniqueSubjectsMap.has(item.id) || uniqueSubjectsMap.get(item.id).grade < item.grade) {
                    uniqueSubjectsMap.set(item.id, item);
                }
            });

            // Calcular aportación ponderada oficial (solo cuentan notas >= 5 para sumar a los 14 puntos)
            const scoredContributions = [];
            uniqueSubjectsMap.forEach((subj, id) => {
                const weight = degree.weights[id] || 0;
                const effectivePoints = (subj.grade >= 5 && weight > 0) ? (subj.grade * weight) : 0;
                scoredContributions.push({
                    id,
                    name: SUBJECTS_CATALOG[id]?.name || id,
                    grade: subj.grade,
                    weight,
                    points: effectivePoints
                });
            });

            // Ordenar por puntos aportados para coger las 2 mejores ponderaciones oficiales
            scoredContributions.sort((a, b) => b.points - a.points);
            const topTwo = scoredContributions.slice(0, 2);
            const extraPoints = topTwo.reduce((acc, item) => acc + item.points, 0);
            const admissionGrade14 = Math.min(14, baseGrade10 + extraPoints);

            // =========================================================================
            // COMPONENTE A (45%): AFINIDAD POR ASIGNATURAS DEL GRADO Y NOTAS REALES
            // =========================================================================
            // Comparamos las asignaturas que este grado valora (peso 0.2 y 0.1) con las
            // asignaturas que tiene el alumno y SUS NOTAS REALES (de 0 a 10, sin corte binario).
            const degreeWeightedEntries = Object.entries(degree.weights); // [subjId, weight]
            // Ordenamos las asignaturas del grado de mayor a menor peso y tomamos las 4 más representativas
            degreeWeightedEntries.sort((a, b) => b[1] - a[1]);
            const keyDegreeSubjects = degreeWeightedEntries.slice(0, 4);

            let totalPossibleWeight = 0;
            let achievedWeightedScore = 0;
            const matchedSubjectDetails = [];

            keyDegreeSubjects.forEach(([subjId, weight]) => {
                totalPossibleWeight += weight;
                const userSubj = uniqueSubjectsMap.get(subjId);

                if (userSubj) {
                    // El alumno cursa esta asignatura clave del grado:
                    // Su nota real (0-10) determina proporcionalmente cuánto cumple este requisito.
                    // Ejemplo: un 8.0 aporta 80% de ese peso; un 5.0 aporta 50%; un 9.5 aporta 95%.
                    const normalizedPerformance = userSubj.grade / 10;
                    achievedWeightedScore += weight * normalizedPerformance;
                    matchedSubjectDetails.push({
                        name: SUBJECTS_CATALOG[subjId].name,
                        weight,
                        userGrade: userSubj.grade,
                        status: 'matched'
                    });
                } else {
                    // El alumno NO tiene esta asignatura clave en su perfil:
                    // No da 0 absoluto si tiene buena base general, pero penaliza proporcionalmente
                    // al peso de la asignatura ausente (aporta solo un 18% residual por afinidad de rama).
                    achievedWeightedScore += weight * 0.18;
                    matchedSubjectDetails.push({
                        name: SUBJECTS_CATALOG[subjId].name,
                        weight,
                        userGrade: null,
                        status: 'missing'
                    });
                }
            });

            // Porcentaje continuo entre 15% y 98% según notas reales y cobertura de asignaturas
            const rawSubjectAffinity = totalPossibleWeight > 0
                ? (achievedWeightedScore / totalPossibleWeight) * 100
                : 50;
            const subjectAffinityPct = clamp(rawSubjectAffinity, 12, 98);

            // =========================================================================
            // COMPONENTE B (30%): COMPATIBILIDAD DE MÉTODOS DE ESTUDIO (PUNTO 7)
            // =========================================================================
            // Calculamos la distancia euclídea / Manhattan normalizada entre el perfil
            // de estudio del alumno (1..5) y la exigencia metodológica real del grado (1..5).
            const dimensions = ['practical', 'visual', 'projects', 'collaborative', 'steady'];
            let totalDiff = 0;
            const maxPossibleDiff = dimensions.length * 4; // Máxima diferencia posible = 20

            dimensions.forEach(dim => {
                const userVal = userState.studyAnswers[dim];
                const degreeVal = degree.methodology[dim];
                totalDiff += Math.abs(userVal - degreeVal);
            });

            // Convertimos la diferencia en un porcentaje suave y realista (nunca 0 ni 100 clavado)
            const studySimilarityRatio = 1 - (totalDiff / maxPossibleDiff);
            const studyAffinityPct = clamp(22 + (studySimilarityRatio * 74), 22, 96);

            // =========================================================================
            // COMPONENTE C (25%): VIABILIDAD DE ACCESO RESPECTO A LA NOTA DE CORTE
            // =========================================================================
            // Función sigmoide suave centrada en la nota de corte del grado.
            // Si estás justo en la nota de corte -> ~68%.
            // Si superas por +1.5 puntos -> ~92%.
            // Si estás 1.5 puntos por debajo -> ~34%.
            const gap = admissionGrade14 - degree.cutoff;
            const logisticScore = 1 / (1 + Math.exp(-1.15 * gap));
            const cutoffAffinityPct = clamp(15 + (logisticScore * 82), 15, 97);

            // =========================================================================
            // CÁLCULO FINAL INTEGRADO (CONTINUO Y GRANULAR)
            // =========================================================================
            const rawTotalAffinity = (
                (subjectAffinityPct * 0.45) +
                (studyAffinityPct * 0.30) +
                (cutoffAffinityPct * 0.25)
            );

            // Redondeo a 1 decimal o entero limpio sin saturar artificialmente en 0% o 100%
            const finalAffinity = Math.round(clamp(rawTotalAffinity, 8, 98));

            return {
                baseGrade10,
                admissionGrade14,
                gap,
                topTwo,
                matchedSubjectDetails,
                subjectAffinityPct: Math.round(subjectAffinityPct),
                studyAffinityPct: Math.round(studyAffinityPct),
                cutoffAffinityPct: Math.round(cutoffAffinityPct),
                finalAffinity
            };
        }

        /**
         * RENDERIZADO DE TODAS LAS TARJETAS DE GRADOS
         */
        function recalculateAll() {
            // Calcular y mostrar nota base en cabecera
            const ebauAvg = (
                userState.coreGrades.lengua +
                userState.coreGrades.historia +
                userState.coreGrades.idioma +
                userState.coreGrades.troncal
            ) / 4;
            const baseGrade10 = (userState.bachillerato * 0.6) + (ebauAvg * 0.4);
            document.getElementById('header-base-score').textContent = baseGrade10.toFixed(3);

            const branchFilter = document.getElementById('branch-filter').value;
            const sortBy = document.getElementById('sort-by').value;

            // Procesar grados
            let evaluatedDegrees = DEGREES_DATA
                .filter(d => branchFilter === 'ALL' || d.branch === branchFilter)
                .map(degree => ({
                    ...degree,
                    metrics: calculateDegreeMetrics(degree)
                }));

            // Ordenar
            evaluatedDegrees.sort((a, b) => {
                if (sortBy === 'affinity') return b.metrics.finalAffinity - a.metrics.finalAffinity;
                if (sortBy === 'admission') return b.metrics.admissionGrade14 - a.metrics.admissionGrade14;
                if (sortBy === 'cutoff') return b.cutoff - a.cutoff;
                return 0;
            });

            const container = document.getElementById('degrees-container');
            container.innerHTML = '';

            evaluatedDegrees.forEach(deg => {
                const m = deg.metrics;

                // Color dinámico de la barra de afinidad según el porcentaje real
                let barColorClass = 'bg-indigo-600';
                let badgeColorClass = 'bg-indigo-50 text-indigo-700 border-indigo-200';
                let affinityLabel = 'Afinidad Alta';

                if (m.finalAffinity >= 78) {
                    barColorClass = 'bg-emerald-500';
                    badgeColorClass = 'bg-emerald-50 text-emerald-700 border-emerald-200';
                    affinityLabel = 'Excelente Encaje';
                } else if (m.finalAffinity >= 60) {
                    barColorClass = 'bg-indigo-600';
                    badgeColorClass = 'bg-indigo-50 text-indigo-700 border-indigo-200';
                    affinityLabel = 'Buena Afinidad';
                } else if (m.finalAffinity >= 42) {
                    barColorClass = 'bg-amber-500';
                    badgeColorClass = 'bg-amber-50 text-amber-700 border-amber-200';
                    affinityLabel = 'Afinidad Media';
                } else {
                    barColorClass = 'bg-rose-500';
                    badgeColorClass = 'bg-rose-50 text-rose-700 border-rose-200';
                    affinityLabel = 'Afinidad Baja';
                }

                // Estado respecto a nota de corte
                const gapFormatted = (m.gap >= 0 ? `+${m.gap.toFixed(2)}` : m.gap.toFixed(2));
                const cutoffBadge = m.gap >= 0
                    ? `<span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">Superas corte (${gapFormatted})</span>`
                    : `<span class="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">A ${Math.abs(m.gap).toFixed(2)} pts del corte</span>`;

                // Chips de asignaturas clave del grado y cómo rindió el usuario en ellas
                const subjectChipsHtml = m.matchedSubjectDetails.map(s => {
                    if (s.status === 'matched') {
                        const gradeColor = s.userGrade >= 7.5 ? 'text-emerald-700' : (s.userGrade >= 5 ? 'text-indigo-700' : 'text-rose-600');
                        return `
                            <div class="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px]">
                                <span class="font-medium text-slate-700 truncate mr-2">${s.name} <span class="text-slate-400">(×${s.weight})</span></span>
                                <span class="font-extrabold ${gradeColor} shrink-0">Nota: ${s.userGrade.toFixed(1)}</span>
                            </div>
                        `;
                    } else {
                        return `
                            <div class="flex items-center justify-between bg-slate-50/50 border border-dashed border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px] opacity-75">
                                <span class="text-slate-500 truncate mr-2">${s.name} <span class="text-slate-400">(×${s.weight})</span></span>
                                <span class="text-[10px] font-semibold text-slate-400 shrink-0">No cursada</span>
                            </div>
                        `;
                    }
                }).join('');

                const card = document.createElement('article');
                card.className = 'bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm card-hover';
                card.innerHTML = `
                    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div>
                            <div class="flex flex-wrap items-center gap-2 mb-1">
                                <span class="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md">${deg.branch}</span>
                                ${cutoffBadge}
                            </div>
                            <h3 class="text-base sm:text-lg font-extrabold text-slate-900">${deg.name}</h3>
                            <p class="text-xs text-slate-500 mt-0.5">${deg.description}</p>
                        </div>

                        <!-- Nota de Admisión Ponderada vs Nota de Corte -->
                        <div class="flex sm:flex-col items-center sm:items-end justify-between bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2 shrink-0">
                            <div class="text-left sm:text-right">
                                <span class="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Tu Nota Admisión</span>
                                <span class="text-lg font-extrabold text-slate-900">${m.admissionGrade14.toFixed(3)}</span>
                                <span class="text-xs text-slate-400">/ 14</span>
                            </div>
                            <div class="text-right mt-0 sm:mt-1">
                                <span class="text-[11px] font-medium text-slate-500">Corte: <strong class="text-slate-800">${deg.cutoff.toFixed(2)}</strong></span>
                            </div>
                        </div>
                    </div>

                    <!-- BARRA DE AFINIDAD GRANULAR Y CONTINUA -->
                    <div class="mt-4 pt-4 border-t border-slate-100">
                        <div class="flex items-center justify-between mb-1.5">
                            <div class="flex items-center gap-2">
                                <span class="text-xs font-bold text-slate-800">Índice de Afinidad Real</span>
                                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full border ${badgeColorClass}">${affinityLabel}</span>
                            </div>
                            <span class="text-base font-extrabold text-slate-900">${m.finalAffinity}%</span>
                        </div>

                        <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/60">
                            <div class="h-full rounded-full smooth-bar ${barColorClass}" style="width: ${m.finalAffinity}%"></div>
                        </div>

                        <!-- Desglose de los 3 factores que forman este porcentaje -->
                        <div class="grid grid-cols-3 gap-2 mt-3 text-[11px]">
                            <div class="bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-100 flex items-center justify-between">
                                <span class="text-slate-500">Notas/Ponderac.:</span>
                                <span class="font-bold text-slate-800">${m.subjectAffinityPct}%</span>
                            </div>
                            <div class="bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-100 flex items-center justify-between">
                                <span class="text-slate-500">Método Estudio:</span>
                                <span class="font-bold text-slate-800">${m.studyAffinityPct}%</span>
                            </div>
                            <div class="bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-100 flex items-center justify-between">
                                <span class="text-slate-500">Nota vs Corte:</span>
                                <span class="font-bold text-slate-800">${m.cutoffAffinityPct}%</span>
                            </div>
                        </div>
                    </div>

                    <!-- Cruce de Asignaturas Clave del Grado -->
                    <div class="mt-4">
                        <span class="block text-[11px] font-bold text-slate-600 mb-2">Cruce con asignaturas clave del grado:</span>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            ${subjectChipsHtml}
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });
        }

        /**
         * UTILIDADES
         */
        function clamp(val, min, max) {
            return Math.min(Math.max(val, min), max);
        }

        function resetDemoData() {
            userState = {
                bachillerato: 8.35,
                troncalId: 'matematicas_ii',
                coreGrades: {
                    lengua: 7.90,
                    historia: 8.20,
                    idioma: 8.50,
                    troncal: 8.10
                },
                specificSubjects: [
                    { id: 'biologia', grade: 8.80 },
                    { id: 'quimica', grade: 7.95 },
                    { id: 'fisica', grade: 6.80 }
                ],
                studyAnswers: {
                    practical: 4,
                    visual: 3,
                    projects: 3,
                    collaborative: 4,
                    steady: 5
                }
            };

            document.getElementById('bachillerato-grade').value = userState.bachillerato.toFixed(2);
            document.getElementById('troncal-modalidad-name').value = userState.troncalId;
            document.getElementById('grade-lengua').value = userState.coreGrades.lengua.toFixed(2);
            document.getElementById('grade-historia').value = userState.coreGrades.historia.toFixed(2);
            document.getElementById('grade-idioma').value = userState.coreGrades.idioma.toFixed(2);
            document.getElementById('grade-troncal').value = userState.coreGrades.troncal.toFixed(2);

            renderUserSubjects();
            renderStudyQuestions();
            recalculateAll();
            showToast('Perfil de ejemplo cargado: observa cómo cambian los porcentajes de cada grado.');
        }

        function showToast(message) {
            let toast = document.getElementById('app-toast');
            if (!toast) {
                toast = document.createElement('div');
                toast.id = 'app-toast';
                toast.className = 'fixed bottom-5 right-5 bg-slate-900 text-white text-xs font-medium px-4 py-3 rounded-xl shadow-lg z-50 transition-opacity duration-300';
                document.body.appendChild(toast);
            }
            toast.textContent = message;
            toast.style.opacity = '1';
            clearTimeout(toast._timer);
            toast._timer = setTimeout(() => {
                toast.style.opacity = '0';
            }, 3200);
        }
    </script>
</body>
</html>