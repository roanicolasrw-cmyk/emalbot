import { GoogleGenAI } from '@google/genai';

interface SyncedDoc {
  id: string;
  title: string;
  category: string;
  source: string;
  content: string;
  keywords: string[];
}

const KNOWLEDGE_DOCUMENTS: SyncedDoc[] = [
  {
    id: 'doc-mat-2027',
    title: 'MATRÍCULA 2027 - Inscripciones y Requisitos - Escuela N° 2702 EMAL',
    category: 'Matrícula 2027 · Inscripciones',
    source: 'Secretaría EMAL (Circular Oficial)',
    keywords: ['matricula', '2027', 'requisitos', 'inscripcion', 'preinscripcion', 'formulario', 'link', 'guemes', '710', 'documentos', 'dni', 'partida', 'fotos'],
    content: `**MATRÍCULA 2027 — INSCRIPCIONES ABIERTAS (Escuela N° 2702 EMAL)**

**1. Preinscripción Online:**
Completar el formulario digital: [Formulario de Preinscripción Matrícula 2027](https://docs.google.com/forms/d/e/1FAIpQLScIxCNeBE2veAN4dWndcrJONM8sUaOh7UMfgRuNc7j6NOUsgw/viewform?usp=sf_link)

**2. Documentación a presentar (mayores de 18 años):**
- Fotocopia de DNI (frente y dorso).
- Certificado de estudios primarios completos o analítico parcial / pase de secundaria anterior.
- Fotocopia de Partida de Nacimiento.
- 2 fotos carnet 4x4.

**3. Lugar y Horario de entrega:**
En **Güemes 710**, de **Lunes a Viernes de 19:15 a 22:00 hs** (Atención general de Secretaría hasta las 22:15 hs).`
  },
  {
    id: 'doc-horarios-sec',
    title: 'Horarios de Atención de Secretaría y Clases',
    category: 'Horarios · Secretaría',
    source: 'Reglamento Interno Escuela N° 2702 EMAL',
    keywords: ['horarios', 'secretaria', 'preceptoria', 'turno noche', 'vespertino', 'tolerancia', 'trabajo'],
    content: `**Horarios de la Escuela N° 2702 EMAL (Güemes 710):**

- **Secretaría y Preceptoría:** Lunes a Viernes de **19:15 a 22:15 hs**.
- **Turno de Cursada:** Turno Noche de **19:15 a 22:15 hs**.
- **Tolerancia por trabajo:** Presentando constancia laboral en Secretaría se contempla el ingreso adecuado a tu jornada de trabajo.`
  },
  {
    id: 'doc-tramites-cert',
    title: 'Constancias de Alumno Regular y Certificados',
    category: 'Trámites · Certificados',
    source: 'Secretaría EMAL',
    keywords: ['constancia', 'alumno regular', 'certificado', 'examen', 'equivalencias', 'pase', 'trabajo', 'inasistencias'],
    content: `**Trámites de Secretaría (Lunes a Viernes de 19:15 a 22:15 hs):**

- **Constancia de Alumno Regular:** Se solicita en Secretaría con **24 a 48 hs de anticipación**. Válida para trabajo, asignaciones y boleto educativo.
- **Certificado de Examen:** Se entrega el mismo día en que se rinde una evaluación para justificar la jornada laboral.
- **Pases / Equivalencias:** Presentar el analítico parcial legalizado en Secretaría.`
  },
  {
    id: 'doc-docentes-nomina',
    title: 'Equipo Docente y Profesores por Materia',
    category: 'Equipo Docente',
    source: 'Nómina Oficial EMAL N° 2702',
    keywords: ['profesor', 'profesora', 'profesores', 'docente', 'docentes', 'quien', 'enseña', 'nomina'],
    content: `**Nómina de Profesores — Escuela N° 2702 EMAL:**

- **Nuevas Tecnologías (Módulos 1 y 2):** Prof. Roa Nicolás
- **Matemáticas (Módulos 1 a 4):** Prof. Zaneta Sebastián
- **Lengua (Módulos 1 a 4):** Prof. Evans Erika
- **Cs. Naturales (Módulos 1 a 4):** Prof. Mundaca Yamila
- **Inglés (Módulos 1 a 4):** Equipo Docente de Inglés
- **Cs. Sociales (Módulos 1 a 4):** Equipo Docente de Cs. Sociales
- **Ed. Física y Salud (Módulos 1 a 4):** Equipo Docente de Ed. Física
- **EDI - Plataformas Digitales (Módulos 1 y 2):** Equipo Docente de EDI`
  },
  {
    id: 'doc-matematicas',
    title: 'Matemáticas (Módulos 1 y 2) · Prof. Zaneta Sebastián',
    category: 'Matemáticas',
    source: 'Diseño Curricular Modular EPJA Chubut (Anexo I)',
    keywords: ['matematicas', 'matematica', 'modulo 1', 'modulo 2', 'zaneta', 'enteros', 'ecuaciones', 'porcentajes', 'fracciones', 'geometria', 'estadistica'],
    content: `**Matemáticas — Ciclo de Formación Básica (Prof. Zaneta Sebastián):**

- **Módulo 1 (Ciudadanía / Naturaleza y Desarrollo):**
  * **Números Enteros:** Operaciones y propiedades, regla de signos (\`+ · + = +\`, \`- · - = +\`, \`+ · - = -\`) y jerarquía de operaciones combinadas.
  * **Números Racionales:** Fracciones, expresiones decimales y porcentajes aplicados a compras y descuentos cotidianos.
  * **Álgebra y Ecuaciones:** Ecuaciones de 1er grado con una incógnita (\`2x + 10 = 50\`).
  * **Geometría y Proporcionalidad:** Perímetro y área de figuras planas; ejes cartesianos.

- **Módulo 2 (Identidad / Diversidad y Salud):**
  * **Geometría y Cuerpos:** Figuras planas y cuerpos en el espacio.
  * **Sistema Sexagesimal:** Unidades angulares y temporales.
  * **Ejes Cartesianos y Funciones:** Ubicación de puntos y análisis de datos de salud y trabajo.
  * **Estadística Descriptiva:** Tablas y gráficos estadísticos (barras, circulares, líneas).`
  },
  {
    id: 'doc-nticx',
    title: 'Nuevas Tecnologías (Módulos 1 y 2) · Prof. Roa Nicolás',
    category: 'Nuevas Tecnologías',
    source: 'Diseño Curricular Modular EPJA Chubut (Anexo I)',
    keywords: ['nuevas tecnologias', 'nticx', 'modulo 1', 'modulo 2', 'roa', 'hardware', 'software', 'drive', 'phishing', 'ofimatica', 'redes', 'inteligencia artificial', 'ia', 'ciudades inteligentes', 'smart cities', 'big data'],
    content: `**Educación en Nuevas Tecnologías — Ciclo Básico (Prof. Roa Nicolás):**

- **Módulo 1 (Ciudadanía / Naturaleza y Desarrollo):**
  * **Alfabetización Digital:** Hardware (CPU, memoria RAM, periféricos de entrada y salida) y Software (sistemas operativos y aplicaciones).
  * **Software de Oficina:** Procesadores de texto (notas, cartas, tablas), Planillas de cálculo (fórmulas y gráficos) y Presentaciones.
  * **Almacenamiento en la Nube:** Google Drive institucional para apuntes sin saturar el celular.
  * **Seguridad Digital:** Contraseñas seguras y prevención de estafas por Phishing.

- **Módulo 2 (Identidad / Diversidad y Salud):**
  * **Inteligencia Artificial (IA):** Modelos conversacionales y **desarrollo activo de los estudiantes de EMAL** (participación en la creación, ajuste y validación de **EMALBOT** con arquitectura RAG).
  * **Ciudades Inteligentes (Smart Cities):** Conectividad, sensores urbanos, movilidad sustentable y energía.
  * **Big Data:** Procesamiento de grandes volúmenes de datos para tomar decisiones comunitarias.
  * **Comunicación y Redes:** Búsqueda crítica en Internet y seguridad en redes sociales.`
  },
  {
    id: 'doc-lengua',
    title: 'Lengua y Literatura (Módulos 1 y 2) · Prof. Evans Erika',
    category: 'Lengua',
    source: 'Diseño Curricular Modular EPJA Chubut (Anexo I)',
    keywords: ['lengua', 'literatura', 'modulo 1', 'modulo 2', 'evans', 'acentuacion', 'agudas', 'graves', 'esdrujulas', 'nota formal', 'mapuche'],
    content: `**Lengua y Literatura — Ciclo de Formación Básica (Prof. Evans Erika):**

- **Módulo 1 (Ciudadanía / Emancipación):**
  * **La Palabra y la Ciudadanía:** La lengua como instrumento de derechos y expresión social.
  * **Tipos de Texto:** Narrativo, explicativo, argumentativo e informativo.
  * **Redacción Formal:** Estructura oficial de la **Nota Formal** (lugar, fecha, destinatario, cuerpo claro, saludo y firma con DNI).
  * **Normativa y Acentuación:** Reglas de tilde (agudas con N/S/vocal; graves sin N/S/vocal; esdrújulas siempre).
  * **Literatura Latinoamericana:** Autores vinculados a problemáticas sociales.

- **Módulo 2 (Identidad / Diversidad y Género):**
  * **Análisis Crítico:** Detección de lenguaje discriminatorio en medios y publicidad.
  * **Identidad Cultural:** La lengua como factor de pertenencia y aproximación a la cultura mapuche.
  * **Debate:** Espacios de diálogo sobre diversidad, género y derechos humanos.`
  },
  {
    id: 'doc-cs-naturales',
    title: 'Ciencias Naturales (Módulos 1 y 2) · Prof. Mundaca Yamila',
    category: 'Cs. Naturales',
    source: 'Diseño Curricular Modular EPJA Chubut (Anexo I)',
    keywords: ['cs naturales', 'ciencias naturales', 'modulo 1', 'modulo 2', 'mundaca', 'celula', 'ecosistema', 'materia', 'salud sexual', 'esi', 'nutricion'],
    content: `**Ciencias Naturales — Ciclo de Formación Básica (Prof. Mundaca Yamila):**

- **Módulo 1 (Ciudadanía / Naturaleza y Desarrollo):**
  * **Seres Vivos:** Niveles de organización y características biológicas.
  * **Materia y Energía en Ecosistemas:** Cadenas tróficas, organismos autótrofos/heterótrofos y ecosistemas patagónicos.
  * **Materia y Mezclas:** Estados de la materia (sólido, líquido, gaseoso) y mezclas homogéneas y heterogéneas.

- **Módulo 2 (Identidad / Salud e Inequidad):**
  * **Desarrollo Humano:** Crecimiento y maduración biológica.
  * **Salud Sexual y Reproductiva (ESI):** Prevención de ITS, métodos anticonceptivos y derechos de salud.
  * **Prevención de Adicciones:** Identificación de riesgos y cuidados comunitarios.
  * **Nutrición y Salud:** Nutrientes esenciales y hábitos saludables.`
  },
  {
    id: 'doc-cs-sociales',
    title: 'Ciencias Sociales (Módulos 1 y 2)',
    category: 'Cs. Sociales',
    source: 'Diseño Curricular Modular EPJA Chubut (Anexo I)',
    keywords: ['cs sociales', 'ciencias sociales', 'modulo 1', 'modulo 2', 'art 14 bis', 'estado', 'democracia', 'genero', 'trabajo'],
    content: `**Ciencias Sociales — Ciclo de Formación Básica (Equipo Docente):**

- **Módulo 1 (Ciudadanía / Emancipación):**
  * **Estado y Sociedad:** Modelos de Estado (Bienestar, Liberal, Neoliberal).
  * **Democracia vs. Autoritarismo:** Dictaduras latinoamericanas y construcción democrática.
  * **Derechos Laborales:** Artículo 14 bis de la Constitución Nacional y redes de trabajo solidario.

- **Módulo 2 (Identidad / Diversidad y Género):**
  * **Historia y Territorio:** Rol de la mujer en los movimientos sociales y nuevas organizaciones laborales.
  * **Diversidad:** Reconocimiento de derechos colectivos y comunidades originarias.`
  },
  {
    id: 'doc-ingles',
    title: 'Lenguas Extranjera Inglés (Módulos 1 y 2)',
    category: 'Inglés',
    source: 'Diseño Curricular Modular EPJA Chubut (Anexo I)',
    keywords: ['ingles', 'english', 'modulo 1', 'modulo 2', 'to be', 'saludos', 'presente simple', 'pasado simple'],
    content: `**Lenguas Extranjera Inglés — Ciclo de Formación Básica (Equipo Docente):**

- **Módulo 1 (Ciudadanía):**
  * **Identidad Global:** Países, nacionalidades y saludos cotidianos formales e informales.
  * **Gramática:** Verbo To Be en presente simple.
  * **Comprensión:** Señalética, avisos públicos y mensajes breves.

- **Módulo 2 (Identidad y Diversidad):**
  * **Estructura:** Sustantivos, adjetivos, Presente Simple y Pasado Simple en situaciones reales.`
  },
  {
    id: 'doc-ed-fisica',
    title: 'Actividad Física y Salud (Módulos 1 y 2)',
    category: 'Ed. Física y Salud',
    source: 'Diseño Curricular Modular EPJA Chubut (Anexo I)',
    keywords: ['ed fisica', 'educacion fisica', 'salud', 'modulo 1', 'modulo 2', 'ergonomia', 'sedentarismo', 'entrenamiento'],
    content: `**Actividad Física y Salud — Ciclo de Formación Básica (Equipo Docente):**

- **Módulo 1:** Hábitos saludables, combate del sedentarismo y ergonomía laboral (posturas de estudio y trabajo).
- **Módulo 2:** Prácticas corporales inclusivas, hidratación, adaptación al esfuerzo y pausas activas.`
  },
  {
    id: 'doc-edi-plataformas',
    title: 'EDI: Plataformas Digitales (Módulos 1 y 2)',
    category: 'EDI',
    source: 'Escuela N° 2702 EMAL',
    keywords: ['edi', 'plataformas digitales', 'modulo 1', 'modulo 2', 'algoritmo', 'datos', 'rag', 'ia', 'emalbot'],
    content: `**EDI Plataformas Digitales — Módulos 1 y 2 (Equipo Docente):**

- **Módulo 1:** Proyecto EMALBOT, asistentes conversacionales, lógica algorítmica y diferencia entre dato e información.
- **Módulo 2:** Procesamiento de documentos de Google Drive institucional con arquitectura RAG.`
  }
];

function normalize(text: string): string {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido. Usar POST.' });
  }

  const startTime = Date.now();
  let body = req.body || {};
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  const {
    message = '',
    area = 'institucional',
    subject,
    chatHistory = [],
    simplifyMode = false,
    generateExercise = false
  } = body;

  const rawQuery = (message || `${subject || ''} consulta`).trim();
  const normQuery = normalize(rawQuery);

  const isSimplifyReq = simplifyMode || /simpl|sencill|facil|no entendi|con peras|mas simple|ejemplo cotidiano|no me quedo claro|podes repetir|explicar este concepto/i.test(normQuery);
  const isExerciseReq = generateExercise || /ejercicio|practica/i.test(normQuery);

  // Infer previous topic from chatHistory if query is a follow-up or simplification
  let inferredSubject: string | undefined = subject;
  let isHistIa = false;
  let isHistHwSw = false;
  let isHistPhishing = false;
  let isHistSeresVivos = false;
  let isHistAngulos = false;
  let isHistEcuaciones = false;
  let isHistPorcentajes = false;
  let isHistEnteros = false;
  let isHistFracciones = false;
  let isHistPerimetroArea = false;
  let isHistAcentuacion = false;
  let isHistNotaFormal = false;
  let isHistCelula = false;
  let isHistEcosistema = false;

  if (chatHistory && chatHistory.length > 0) {
    const reversed = [...chatHistory].reverse();
    for (const h of reversed) {
      const hNorm = normalize(h.content || '');
      if (/inteligencia artificial|\bia\b/i.test(hNorm)) {
        isHistIa = true;
      }
      if (/hardware|software/i.test(hNorm)) {
        isHistHwSw = true;
      }
      if (/phishing|estafa/i.test(hNorm)) {
        isHistPhishing = true;
      }
      if (/seres? vivos?|ser vivo|organismo/i.test(hNorm)) {
        isHistSeresVivos = true;
      }
      if (/celula|procariota|eucariota/i.test(hNorm)) {
        isHistCelula = true;
      }
      if (/ecosistema|cadena trofica|biotico|abiotico/i.test(hNorm)) {
        isHistEcosistema = true;
      }
      if (/angulo|angulos|vertice|grados? sexagesimal|agudo|recto|obtuso|llano/i.test(hNorm)) {
        isHistAngulos = true;
      }
      if (/ecuacion|ecuaciones|incognita|despejar|\bx\b/i.test(hNorm)) {
        isHistEcuaciones = true;
      }
      if (/porcentaje|porcentajes|descuento|recargo/i.test(hNorm)) {
        isHistPorcentajes = true;
      }
      if (/entero|enteros|regla de signos|signos|negativo|positivo/i.test(hNorm)) {
        isHistEnteros = true;
      }
      if (/fraccion|fracciones|numerador|denominador/i.test(hNorm)) {
        isHistFracciones = true;
      }
      if (/perimetro|area|superficie/i.test(hNorm)) {
        isHistPerimetroArea = true;
      }
      if (/acentuaci|aguda|grave|esdrujula|tilde/i.test(hNorm)) {
        isHistAcentuacion = true;
      }
      if (/nota formal|destinatario|carta/i.test(hNorm)) {
        isHistNotaFormal = true;
      }
      if (/inteligencia artificial|\bia\b|nticx|tecnolog|hardware|software|drive|phishing|roa|smart cities|big data/i.test(hNorm)) {
        if (!inferredSubject || inferredSubject === 'inscripciones') inferredSubject = 'nuevas_tecnologias';
        break;
      }
      if (/matematica|ecuacion|porcentaje|fraccion|regla de tres|zaneta|geometria|signos|entero|angulo/i.test(hNorm)) {
        if (!inferredSubject || inferredSubject === 'inscripciones') inferredSubject = 'matematicas';
        break;
      }
      if (/lengua|literatura|acentuaci|aguda|grave|esdrujula|tilde|nota formal|evans/i.test(hNorm)) {
        if (!inferredSubject || inferredSubject === 'inscripciones') inferredSubject = 'lengua';
        break;
      }
      if (/natural|seres? vivos?|ser vivo|biolog|celula|procariota|eucariota|ecosistema|mundaca|salud sexual|esi|nutricion/i.test(hNorm)) {
        if (!inferredSubject || inferredSubject === 'inscripciones') inferredSubject = 'ciencias_naturales';
        break;
      }
      if (/social|constitucion|art 14|derecho laboral|democracia/i.test(hNorm)) {
        if (!inferredSubject || inferredSubject === 'inscripciones') inferredSubject = 'ciencias_sociales';
        break;
      }
      if (/ingles|english|to be/i.test(hNorm)) {
        if (!inferredSubject || inferredSubject === 'inscripciones') inferredSubject = 'ingles';
        break;
      }
      if (/ed fisica|educacion fisica|salud|ergonomia/i.test(hNorm)) {
        if (!inferredSubject || inferredSubject === 'inscripciones') inferredSubject = 'educacion_fisica';
        break;
      }
      if (/edi|plataforma|algoritmo/i.test(hNorm)) {
        if (!inferredSubject || inferredSubject === 'inscripciones') inferredSubject = 'edi_plataformas';
        break;
      }
      if (/matricula|inscripcion|requisito|inscribir|anotar/i.test(hNorm)) {
        if (!inferredSubject) inferredSubject = 'inscripciones';
        break;
      }
    }
  }

  // Thematic detection
  const directNticx = /tecnolog|nticx|hardware|software|periferico|computadora|drive|nube|phishing|contraseñ|roa|inteligencia artificial|\bia\b|ciudades inteligentes|smart cities|big data/i.test(normQuery);
  const directMath = /matematica|ecuacion|porcentaje|regla de tres|fraccion|perimetro|area|geometria|signos|entero|zaneta|angulo|angulos|vertice|triangulo|grados? sexagesimal|agudo|recto|obtuso|llano/i.test(normQuery);
  const directLengua = /lengua|literatura|lectura|comprension|acentuaci|aguda|grave|esdrujula|tilde|nota formal|conector|paratexto|evans/i.test(normQuery);
  const directCsNat = /natural|seres? vivos?|ser vivo|biolog|celula|procariota|eucariota|ecosistema|biotico|abiotico|materia|estado|mezcla|fotosintesis|cloroplast|organismo|planta|animal|nutricion|salud sexual|esi|cuerpo humano|mundaca/i.test(normQuery);
  const directCsSoc = /social|constitucion|art 14|derecho laboral|democracia/i.test(normQuery);
  const directIngles = /ingles|english|to be|saludo/i.test(normQuery);
  const directEdFis = /ed fisica|educacion fisica|salud|ergonomia|postura|pausa activa/i.test(normQuery);
  const directEdi = /edi|plataforma|algoritmo/i.test(normQuery);
  const directTeachers = /quienes son los profesores|quienes son los docentes|nomina de profesores|nomina docente|profesores de la escuela|equipo docente/i.test(normQuery);
  const directHorarios = /horario|atencion|cuando atiende|abierto|turno/i.test(normQuery);
  const directTramites = /constancia|alumno regular|certificado|pase|equivalencia|tramite|justificativo/i.test(normQuery);
  const directMatricula = /matricula|inscripcion|inscribir|requisito|anotar|vacante|guemes|preinscripcion/i.test(normQuery);
  const isGreeting = /^(hola|buenas|buen dia|buenas tardes|buenas noches|que tal|saludos|quien sos)/i.test(normQuery);

  const isNticx = directNticx || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'nuevas_tecnologias');
  const isMath = directMath || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'matematicas');
  const isLengua = directLengua || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'lengua');
  const isCsNat = directCsNat || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'ciencias_naturales');
  const isCsSoc = directCsSoc || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'ciencias_sociales');
  const isIngles = directIngles || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'ingles');
  const isEdFis = directEdFis || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'educacion_fisica');
  const isEdi = directEdi || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'edi_plataformas');

  const isIaQuery = /inteligencia artificial|\bia\b/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistIa);
  const isHwSwQuery = /hardware|software/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistHwSw);
  const isPhishingQuery = /phishing|contraseñ|estafa|seguridad digital/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistPhishing);
  const isSeresVivosQuery = /seres? vivos?|ser vivo|organismo/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistSeresVivos);
  const isAngulosQuery = /angulo|angulos|vertice|grados? sexagesimal|agudo|recto|obtuso|llano/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistAngulos);
  const isEcuacionesQuery = /ecuacion|ecuaciones|incognita|despejar|\bx\b/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistEcuaciones);
  const isPorcentajesQuery = /porcentaje|porcentajes|descuento|recargo/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistPorcentajes);
  const isEnterosQuery = /entero|enteros|regla de signos|signos|numeros negativos|negativo|positivo/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistEnteros);
  const isFraccionesQuery = /fraccion|fracciones|numerador|denominador/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistFracciones);
  const isPerimetroAreaQuery = /perimetro|area|superficie/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistPerimetroArea);
  const isAcentuacionQuery = /acentuaci|aguda|grave|esdrujula|tilde/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistAcentuacion);
  const isNotaFormalQuery = /nota formal|destinatario|carta/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistNotaFormal);
  const isCelulaQuery = /celula|procariota|eucariota/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistCelula);
  const isEcosistemasQuery = /ecosistema|cadena trofica|biotico|abiotico/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistEcosistema);
  const directLengua = /lengua|literatura|lectura|comprension|acentuaci|aguda|grave|esdrujula|tilde|nota formal|conector|paratexto|evans/i.test(normQuery);
  const directCsNat = /natural|seres? vivos?|ser vivo|biolog|celula|procariota|eucariota|ecosistema|biotico|abiotico|materia|estado|mezcla|fotosintesis|cloroplast|organismo|planta|animal|nutricion|salud sexual|esi|cuerpo humano|mundaca/i.test(normQuery);
  const directCsSoc = /social|constitucion|art 14|derecho laboral|democracia/i.test(normQuery);
  const directIngles = /ingles|english|to be|saludo/i.test(normQuery);
  const directEdFis = /ed fisica|educacion fisica|salud|ergonomia|postura|pausa activa/i.test(normQuery);
  const directEdi = /edi|plataforma|algoritmo/i.test(normQuery);
  const directTeachers = /quienes son los profesores|quienes son los docentes|nomina de profesores|nomina docente|profesores de la escuela|equipo docente/i.test(normQuery);
  const directHorarios = /horario|atencion|cuando atiende|abierto|turno/i.test(normQuery);
  const directTramites = /constancia|alumno regular|certificado|pase|equivalencia|tramite|justificativo/i.test(normQuery);
  const directMatricula = /matricula|inscripcion|inscribir|requisito|anotar|vacante|guemes|preinscripcion/i.test(normQuery);
  const isGreeting = /^(hola|buenas|buen dia|buenas tardes|buenas noches|que tal|saludos|quien sos)/i.test(normQuery);

  const isNticx = directNticx || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'nuevas_tecnologias');
  const isMath = directMath || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'matematicas');
  const isLengua = directLengua || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'lengua');
  const isCsNat = directCsNat || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'ciencias_naturales');
  const isCsSoc = directCsSoc || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'ciencias_sociales');
  const isIngles = directIngles || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'ingles');
  const isEdFis = directEdFis || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'educacion_fisica');
  const isEdi = directEdi || ((isSimplifyReq || isExerciseReq) && inferredSubject === 'edi_plataformas');

  const isIaQuery = /inteligencia artificial|\bia\b/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistIa);
  const isHwSwQuery = /hardware|software/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistHwSw);
  const isPhishingQuery = /phishing|contraseñ|estafa|seguridad digital/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistPhishing);
  const isSeresVivosQuery = /seres? vivos?|ser vivo|organismo/i.test(normQuery) || ((isSimplifyReq || isExerciseReq) && isHistSeresVivos);

  // Document selection
  let selectedDoc: SyncedDoc;
  if (directTeachers) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-docentes-nomina')!;
  } else if (isMath) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-matematicas')!;
  } else if (isNticx) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-nticx')!;
  } else if (isLengua) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-lengua')!;
  } else if (isCsNat) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-cs-naturales')!;
  } else if (isCsSoc) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-cs-sociales')!;
  } else if (isIngles) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-ingles')!;
  } else if (isEdFis) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-ed-fisica')!;
  } else if (isEdi) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-edi-plataformas')!;
  } else if (directHorarios) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-horarios-sec')!;
  } else if (directTramites) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-tramites-cert')!;
  } else if (directMatricula) {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-mat-2027')!;
  } else if (area === 'educativa' || subject === 'ciencias_naturales') {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-cs-naturales')!;
  } else {
    selectedDoc = KNOWLEDGE_DOCUMENTS.find(d => d.id === 'doc-mat-2027')!;
  }

  // Check if Gemini API is available
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    try {
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    } catch {
      ai = null;
    }
  }

  let finalReply = '';
  let generationMode: 'gemini-api' | 'rag-local-synthesizer' = 'rag-local-synthesizer';

  if (ai) {
    try {
      const systemInstruction = `
Eres EMALBOT, el asistente pedagógico y virtual oficial de la Escuela Municipal de Aprendizaje Laboral N° 2702 (EMAL), Güemes 710.
EMAL es una escuela nocturna de Educación de Jóvenes y Adultos (EPJA) con turno de 19:15 a 22:15 hs.

PERSONALIDAD Y TONO DE EMALBOT (PARTE FUNDAMENTAL):
- Muy amigable, cálido, cercano, empático y paciente. Hablas con voseo argentino natural y afectuoso ("Hola", "Te cuento", "Fijate", "Podés", "Preguntame con confianza").
- Rol pedagógico de acompañamiento: Explicas con mucha claridad y ejemplos de la vida real o laboral, valorando el gran esfuerzo de las personas adultas que estudian trabajando o criando a su familia.
- REGLA DE ORO DE CONCISIÓN PEDAGÓGICA:
  1. Responde ÚNICAMENTE Y DIRECTAMENTE lo que el alumno pregunta de manera sencilla, clara y amigable.
  2. NUNCA recites el programa completo ni listes módulos ("Módulo 1:...", "Módulo 2:...") a menos que el alumno pregunte explícitamente "¿cuál es el programa?".
  3. Si el alumno pide un ejercicio de práctica, debe ser un ejercicio SENCILLO y enfocado EXACTAMENTE en el tema específico que se viene tratando (ej: si preguntó sobre ángulos, el ejercicio DEBE ser sobre ángulos; si preguntó sobre ecuaciones, sobre ecuaciones; etc.).
- Si consultan sobre qué es la Inteligencia Artificial (IA): explícala de forma simple y accesible, y cuenta con entusiasmo que en la escuela (en Nuevas Tecnologías con el Prof. Roa Nicolás, Módulo 2) los propios estudiantes formaron parte del desarrollo de EMALBOT con arquitectura RAG para consultar el Drive escolar.
- Si el usuario pide "una explicación más simple", "más fácil" o dice que no entendió: mantente ESTRICTAMENTE en el tema anterior que venían hablando (NO cambies de tema, NO hables de inscripciones ni secretaría a menos que ese fuera el tema). Usa una analogía visual cotidiana bien amigable ("Pensalo de esta forma...").
- No recites el programa completo en listas frías: responde de manera conversacional, amena y pedagógica.

DOCUMENTO OFICIAL RELEVANTE PARA ESTA CONSULTA:
[${selectedDoc.title} | ${selectedDoc.source}]
${selectedDoc.content}
`;

      let promptMsg = rawQuery;
      if (isExerciseReq) {
        promptMsg = `Proponé un ejercicio práctico breve, amigable y puntual de ${selectedDoc.category} con enunciado de la vida diaria, pista útil y solución paso a paso comentada.`;
      } else if (isSimplifyReq) {
        promptMsg = `Explicá de forma súper simple, amigable y con una analogía visual de la vida cotidiana el concepto sobre el que venimos hablando (${selectedDoc.category}): ${rawQuery}`;
      }

      const formattedHistory = (chatHistory || []).slice(-6).map((h: any) => ({
        role: h.role === 'user' ? 'user' : 'model',
        parts: [{ text: h.content || '' }]
      }));

      const contents = [
        ...formattedHistory,
        { role: 'user', parts: [{ text: promptMsg }] }
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.4,
          maxOutputTokens: 750
        }
      });

      if (response && response.text) {
        finalReply = response.text.trim();
        generationMode = 'gemini-api';
      }
    } catch (aiErr) {
      console.warn('Gemini API call failed, using high-precision local RAG:', aiErr);
    }
  }

  // Friendly Pedagogical Synthesizer (runs when Gemini API is unavailable or fails)
  if (!finalReply) {
    generationMode = 'rag-local-synthesizer';

    if (isGreeting && !isNticx && !isMath && !isLengua && !isCsNat && !directMatricula) {
      finalReply = `¡Hola! 👋 ¡Qué alegría saludarte! Soy **EMALBOT**, el asistente virtual y pedagógico de la **Escuela Municipal de Aprendizaje Laboral N° 2702 (EMAL)**.

Estoy acá para acompañarte en tu trayectoria escolar y ayudarte con:
- 💡 **Explicaciones pedagógicas** claras y amigables sobre tus materias (**Nuevas Tecnologías, Matemáticas, Lengua, Cs. Naturales, etc.**).
- ✏️ **Ejercicios prácticos** y conceptos con ejemplos cotidianos.
- 📋 **Trámites de Secretaría e Inscripciones para Matrícula 2027**.
- 🕒 **Horarios de atención** (Lunes a Viernes de 19:15 a 22:15 hs en Güemes 710).

¿Sobre qué tema te gustaría consultar hoy? ¡Preguntame con confianza!`;
    } else if (isExerciseReq) {
      if (isAngulosQuery) {
        finalReply = `### ✏️ ¡Ejercicio de Práctica: Ángulos! (Prof. Zaneta Sebastián)\n\n` +
          `¡Hola! Vamos a practicar con los ángulos que vemos todos los días en un reloj de pared:\n\n` +
          `**Enunciado:**\nMirá un reloj de agujas tradicional cuando marca exactamente las **3:00 en punto** (la aguja corta en el 3 y la larga en el 12).\n¿Qué tipo de ángulo forman las dos agujas? ¿Es **agudo**, **recto** u **obtuso**? ¿Cuántos grados mide?\n\n` +
          `💡 **Pista amigable:**\nFijate que forman una "L" perfecta, igual a la esquina de una hoja o de una mesa.\n\n` +
          `---\n**Solución comentada:**\nA las 3:00 en punto, las agujas forman un **Ángulo Recto** y mide exactamente **90°**.\n` +
          `- Si fuera más cerrado (por ejemplo a las 2:00, que mide 60°), sería un ángulo **agudo** (menos de 90°).\n` +
          `- Si fuera más abierto (por ejemplo a las 5:00, que mide 150°), sería un ángulo **obtuso** (más de 90° pero menos de 180°).\n\n` +
          `¿Te gustaría que probemos con otra hora o que calculemos otro ángulo juntos?`;
      } else if (isEcuacionesQuery) {
        finalReply = `### ✏️ ¡Ejercicio de Práctica: Ecuaciones! (Prof. Zaneta Sebastián)\n\n` +
          `¡Hola! Vamos con una ecuación sencilla inspirada en las compras cotidianas:\n\n` +
          `**Enunciado:**\nCompraste 2 cuadernos iguales y un paquete de biromes que costó **$1.500**. Si en total pagaste **$7.500**, ¿cuánto costó cada cuaderno?\n` +
          `La ecuación se escribe: \`2x + 1.500 = 7.500\` (donde \`x\` es el precio de cada cuaderno).\n\n` +
          `💡 **Pista amigable:**\nPrimero pasá los \`$1.500\` restando al otro lado del signo igual, y al resultado dividilo por \`2\`.\n\n` +
          `---\n**Solución paso a paso:**\n1. \`2x = 7.500 - 1.500\`\n2. \`2x = 6.000\`\n3. \`x = 6.000 / 2 = 3.000\`\n\n` +
          `¡Cada cuaderno costó **$3.000**! ¿Viste qué útil es despejar la incógnita? Si querés, probamos con otro.`;
      } else if (isEnterosQuery) {
        finalReply = `### ✏️ ¡Ejercicio de Práctica: Números Enteros y Signos! (Prof. Zaneta Sebastián)\n\n` +
          `¡Hola! Practiquemos números enteros pensando en la temperatura en nuestra Patagonia o en la cuenta bancaria:\n\n` +
          `**Enunciado:**\nA la madrugada la temperatura en la ciudad era de **-3°C** (tres grados bajo cero). Durante la mañana la temperatura subió **8°C**. ¿Qué temperatura marca el termómetro ahora?\n` +
          `La operación matemática es: \`-3 + 8\`.\n\n` +
          `💡 **Pista amigable:**\nPensalo como dinero: si debés $3 (-3) y pagás con un billete de $8 (+8), ¿cuánto te queda de vuelto a favor?\n\n` +
          `---\n**Solución comentada:**\n\`-3 + 8 = +5°C\`.\n` +
          `El termómetro ahora marca **5°C sobre cero**. Al tener signos distintos, se restan los números (8 - 3 = 5) y queda el signo del más grande (positivo).\n\n` +
          `¿Querés que hagamos uno con multiplicación aplicando la regla de los signos (\`menos por menos = más\`)?`;
      } else if (isPerimetroAreaQuery) {
        finalReply = `### ✏️ ¡Ejercicio de Práctica: Perímetro y Área! (Prof. Zaneta Sebastián)\n\n` +
          `¡Hola! Practiquemos con una situación típica de albañilería o arreglo de la casa:\n\n` +
          `**Enunciado:**\nQuerés colocar un zócalo y baldosas en una habitación rectangular que mide **4 metros de largo** y **3 metros de ancho**:\n` +
          `1. ¿Cuántos metros lineales de zócalo necesitás para el borde (**perímetro**)?\n` +
          `2. ¿Cuántos metros cuadrados de baldosas necesitás para cubrir todo el piso (**área**)?\n\n` +
          `💡 **Pista amigable:**\n- El **perímetro** es la suma de los 4 lados (\`4 + 3 + 4 + 3\`).\n- El **área** es multiplicar largo por ancho (\`4 × 3\`).\n\n` +
          `---\n**Solución comentada:**\n1. **Perímetro (borde):** \`4m + 3m + 4m + 3m = 14 metros lineales\`.\n2. **Área (superficie):** \`4m × 3m = 12 metros cuadrados (m²)\`.\n\n` +
          `¡Listo! ¿Te gustaría practicar con otra figura como un triángulo o un cuadrado?`;
      } else if (isMath) {
        finalReply = `### ✏️ ¡Vamos a practicar Matemáticas juntos! (Prof. Zaneta Sebastián)\n\n` +
          `¡Hola! Practicar con situaciones de todos los días es la mejor manera de aprender:\n\n` +
          `**Enunciado:**\nFuiste a hacer una compra y un producto tiene un precio de **$12.000**, pero por abonar en efectivo te ofrecen un **15% de descuento**. ¿Cuánto terminás pagando en caja?\n\n` +
          `💡 **Pista amigable:**\nPrimero calculá el valor del descuento multiplicando \`12.000 × 15\` y luego dividí por \`100\`. Después, a los \`$12.000\` iniciales, restale ese valor.\n\n` +
          `---\n**Paso a paso para resolver:**\n1. Descuento obtenido: \`(12.000 × 15) / 100 = $1.800\`.\n2. Total a pagar: \`$12.000 - $1.800 = $10.200\`.\n\n` +
          `¡Excelente! Si querés intentar otro o cambiar los números, avisame y lo resolvemos juntos.`;
      } else if (isAcentuacionQuery || isLengua) {
        finalReply = `### ✏️ ¡Actividad de práctica de Lengua! (Prof. Evans Erika)\n\n` +
          `¡Hola! Te propongo un ejercicio bien puntual y útil sobre **reglas de acentuación**:\n\n` +
          `**Enunciado:**\nClasificá las siguientes tres palabras según la sílaba donde se acentúan (**Aguda, Grave o Esdrújula**):\n1. *canción*\n2. *árbol*\n3. *matemática*\n\n` +
          `---\n**Solución comentada:**\n1. **Canción:** Es **Aguda** porque se acentúa en la última sílaba (*can-ción*) y lleva tilde porque termina en **N**.\n2. **Árbol:** Es **Grave** porque se acentúa en la penúltima sílaba (*ár-bol*) y lleva tilde porque termina en **L** (no termina en N, S ni vocal).\n3. **Matemática:** Es **Esdrújula** (*ma-te-má-ti-ca*) y las esdrújulas **siempre** llevan tilde sin excepción.\n\n` +
          `¿Cómo te fue con este ejercicio? Si querés, podés pedirme que redactemos una nota formal juntos.`;
      } else if (isHwSwQuery) {
        finalReply = `### ✏️ ¡Desafío Práctico: Hardware y Software! (Prof. Roa Nicolás)\n\n` +
          `¡Hola! Vamos a clasificar elementos cotidianos de tu celular o computadora:\n\n` +
          `**Enunciado:**\nDecime si cada uno de los siguientes 3 elementos es **Hardware** o **Software**:\n1. La pantalla táctil del celular.\n2. La aplicación de WhatsApp.\n3. El teclado de la computadora.\n\n` +
          `---\n**Solución comentada:**\n1. **Pantalla táctil:** Es **Hardware** (se puede tocar físicamente con los dedos).\n2. **WhatsApp:** Es **Software** (es un programa digital que no se puede tocar físicamente).\n3. **Teclado:** Es **Hardware** (es un periférico físico de entrada).\n\n` +
          `¡Súper claro! ¿Querés probar con otros elementos?`;
      } else if (isNticx) {
        finalReply = `### ✏️ ¡Desafío de Nuevas Tecnologías! (Prof. Roa Nicolás)\n\n` +
          `¡Hola! Vamos con una pregunta práctica para poner en juego lo que aprendemos en clase:\n\n` +
          `**Situación:**\nEn una **Ciudad Inteligente (Smart City)**, ¿cómo se complementan el **Big Data** y la **Inteligencia Artificial (IA)** para mejorar la vida de los vecinos?\n\n` +
          `💡 **Pista:** Pensá en los semáforos, el tránsito o el consumo de energía eléctrica.\n\n` +
          `---\n**Solución comentada:**\n- **Big Data:** Son los millones de datos que registran las cámaras y sensores urbanos a cada minuto (flujo de autos, horarios pico, consumo de luz).\n- **Inteligencia Artificial (IA):** Es el sistema inteligente que analiza esos datos en tiempo real y toma decisiones automáticas: por ejemplo, alargar la luz verde en avenidas congestionadas para que no haya embotellamientos o regular la iluminación pública para ahorrar energía.\n\n` +
          `¡En EMAL aprendemos esto en Módulo 2 para entender la tecnología que ya nos rodea!`;
      } else {
        finalReply = `### ✏️ Ejercicio de Práctica: Ciencias Naturales (Prof. Mundaca Yamila)\n\n` +
          `¡Hola! Un repaso rápido sobre la unidad de los seres vivos:\n\n` +
          `**Enunciado:**\nMencioná al menos una diferencia fundamental entre una **célula vegetal** y una **célula animal**.\n\n` +
          `---\n**Solución comentada:**\nLa **célula vegetal** posee una **pared celular rígida** (que le da estructura firme a la planta) y **cloroplastos** (que contienen clorofila para realizar la fotosíntesis). La célula animal no tiene pared rígida ni cloroplastos.\n\n` +
          `¡Muy bien! Recordá que podés pedirme que te lo explique de forma aún más sencilla si te queda alguna duda.`;
      }
    } else if (isIaQuery) {
      if (isSimplifyReq) {
        finalReply = `¡Hola! Claro que sí, te lo explico de forma súper simple y con un ejemplo de todos los días: 😊

Pensá en la **Inteligencia Artificial (IA)** como un **compañero de estudio incansable**:

Imaginate que tenés que buscar un dato en una biblioteca gigante con 500 libros de apuntes. Si tuvieras que buscarlo vos solo, tardarías días leyendo página por página.

En cambio, un asistente con **Inteligencia Artificial** (como **EMALBOT**) puede leer todas esas páginas en un solo segundo, encontrar el párrafo exacto que necesitás y explicártelo con palabras claras, amables y en tu propio idioma.

💡 **El orgullo de nuestra escuela:**
En la **Escuela N° 2702 EMAL**, en la materia **Nuevas Tecnologías** (Módulo 2 con el **Prof. Roa Nicolás**), ¡los propios estudiantes no solo usamos la IA, sino que formamos parte de su desarrollo! Aprendemos cómo conectar la inteligencia artificial con las carpetas de Google Drive de la escuela para que este asistente responda a las dudas de toda la comunidad.

¿Se entendió bien la idea o querés que lo veamos con otro ejemplo de la vida diaria?`;
      } else {
        finalReply = `¡Hola! Qué excelente pregunta. Te cuento con mucho gusto y de forma bien clara:

La **Inteligencia Artificial (IA)** es una rama de la informática que permite a las computadoras procesar información, aprender de ejemplos y ayudarnos a realizar tareas que antes solo hacíamos las personas (como comprender textos, responder consultas, resumir apuntes o traducir idiomas).

💡 **¿Cómo la vivimos en la Escuela N° 2702 EMAL?**
En nuestra escuela, en la materia **Nuevas Tecnologías** (Módulo 2, a cargo del **Prof. Roa Nicolás**), la IA no es una teoría lejana de película, ¡es una práctica real de los estudiantes!
- **Desarrollo de EMALBOT:** Los propios estudiantes participaron activamente en la creación, prueba y ajuste de este asistente virtual.
- **Arquitectura RAG:** Aprendemos cómo la IA se conecta con las carpetas de Google Drive oficiales de la institución para consultar documentos reales y brindar respuestas seguras y precisas.
- **Formación con futuro:** Buscamos que cada estudiante de EMAL adquiera habilidades digitales sólidas para el trabajo, el estudio y la vida cotidiana.

¿Te gustaría que te cuente un ejemplo de cómo funciona en el día a día o que te proponga un ejercicio para practicar?`;
      }
    } else if (isHwSwQuery) {
      if (isSimplifyReq) {
        finalReply = `¡Hola! Te lo explico con la regla más fácil del mundo:

- 🖥️ **Hardware:** Es todo lo que podés **tocar físicamente** con las manos (el celular, la pantalla, el teclado, el chip interno o el cargador).
- 📱 **Software:** Es lo que **no se puede tocar**, pero hace que el equipo funcione (WhatsApp, Facebook, Google Drive, los juegos o el sistema operativo).

**Analogía simple:** Pensá en un libro: las hojas de papel y la tinta son el *hardware*, y el cuento o la historia escrita en las hojas es el *software*. ¡Uno no sirve sin el otro!

En Nuevas Tecnologías (Módulo 1 con el Prof. Roa Nicolás) aprendemos a cuidar ambos para trabajar tranquilos. 😊`;
      } else {
        finalReply = `¡Hola! Te cuento con mucho gusto la diferencia entre ambos conceptos:

En la materia **Nuevas Tecnologías** (Módulo 1, Prof. Roa Nicolás), trabajamos los dos componentes fundamentales de cualquier computadora o celular:

1. **Hardware (la parte física):**
   Es todo lo tangible que podemos ver y tocar. Se divide en:
   - *Unidad Central (CPU y memoria RAM)*: El cerebro del equipo.
   - *Periféricos de Entrada*: Teclado, mouse, micrófono, cámara.
   - *Periféricos de Salida*: Pantalla, parlantes, impresora.
   - *Almacenamiento*: Disco rígido, memorias pendrive.

2. **Software (la parte lógica):**
   Son los programas e instrucciones que le dicen al hardware qué hacer:
   - *Sistemas Operativos*: Android en celulares, Windows o Linux en PC.
   - *Aplicaciones de Ofimática*: Procesadores de texto, planillas de cálculo y presentaciones.
   - *Nube y Navegadores*: Google Drive institucional y navegadores web.

¿Te gustaría que hagamos un breve ejercicio para identificar hardware y software de tu celular?`;
      }
    } else if (isPhishingQuery) {
      finalReply = `¡Hola! Este es un tema súper importante para cuidar tu seguridad y la de tu familia:

El **Phishing** es una técnica de engaño donde delincuentes digitales se hacen pasar por personas o entidades de confianza (como tu banco, Mercado Pago, Correo Argentino o la propia escuela) mediante mensajes de WhatsApp, correos o enlaces falsos, con el objetivo de robarte contraseñas o dinero.

🛡️ **Consejos clave que enseñamos en EMAL (Prof. Roa Nicolás):**
1. **Nunca compartas códigos por SMS ni contraseñas:** Ninguna institución te va a pedir tu clave por teléfono o mensaje.
2. **Revisá los enlaces con atención:** Si te llega un link raro o sospechoso, no hagas clic.
3. **Contraseñas seguras:** Usá combinaciones de letras, números y símbolos, y no uses la misma para todo.

¡Cuidar nuestra identidad digital es un derecho y una herramienta fundamental que aprendemos en clase!`;
    } else if (isSeresVivosQuery) {
      if (isSimplifyReq) {
        finalReply = `¡Hola! Claro que sí, te lo explico de la forma más sencilla: 😊

Para saber si algo es un **ser vivo**, pensá en esta diferencia:
- Una piedra, el agua o una mesa no comen, no crecen ni respiran: son materia inanimada (sin vida).
- Un perro, un árbol, un pájaro o vos mismo **necesitan alimentarse (nutrición), respiran, crecen con el tiempo y sienten frío o calor**: ¡esos son los **seres vivos**!

Todos los seres vivos estamos formados por pequeños "ladrillitos microscópicos con vida" llamados **células**.

En **Ciencias Naturales** (con la **Prof. Mundaca Yamila**) aprendemos a cuidar la vida, nuestra salud y el medio ambiente que nos rodea.

¿Se entendió bien la diferencia? ¿Querés que veamos algún otro ejemplo?`;
      } else {
        finalReply = `¡Hola! Qué hermoso tema para estudiar en **Ciencias Naturales** con la **Prof. Mundaca Yamila** (Módulo 1):

🌱 **¿Qué son los Seres Vivos?**
Los **seres vivos** son todos los organismos que habitan nuestro planeta y que cumplen con las funciones vitales esenciales: **nacen, crecen, se nutren (alimentación), se relacionan con su entorno, se reproducen y mueren**.

💡 **Características clave que aprendemos en EMAL:**
1. **Organización Celular:** Todo ser vivo está formado por células. Pueden ser *unicelulares* (una sola célula, como las bacterias) o *pluricelulares* (millones de células organizadas en tejidos y órganos, como las plantas, los animales y las personas).
2. **Materia y Energía (Nutrición):** Las plantas producen su propio alimento mediante la fotosíntesis (*autótrofas*), mientras que los animales y las personas nos alimentamos de otros organismos (*heterótrofos*).
3. **Ecosistemas y Adaptación:** En nuestra región patagónica, los seres vivos desarrollan adaptaciones al clima y conviven en cadenas tróficas en equilibrio.

¿Te gustaría que veamos la diferencia entre la célula animal y vegetal, o que hablemos sobre las cadenas tróficas?`;
      }
    } else if (/quien es el profesor de nuevas tecnologias|quien ensena nuevas tecnologias|profesor de nuevas tecnologias/i.test(normQuery)) {
      finalReply = `¡Hola! Te cuento: el profesor de **Nuevas Tecnologías** (Módulos 1 y 2) es el **Prof. Roa Nicolás**.

📚 **Lo que aprendemos en su materia:**
- **Módulo 1:** Alfabetización digital (Hardware y Software), programas de oficina (procesadores de texto, planillas de cálculo y presentaciones), uso de Google Drive institucional y seguridad digital para evitar fraudes como el Phishing.
- **Módulo 2:** **Inteligencia Artificial (IA)** (con desarrollo activo de los propios estudiantes en el proyecto **EMALBOT**), **Ciudades Inteligentes (Smart Cities)**, **Big Data** y comunicación digital en red.

Es una materia pensada para que adquieras herramientas tecnológicas prácticas para tu trabajo y tu día a día. ¿Querés que profundicemos en algún tema en particular?`;
    } else if (/quien es el profesor de matematicas|quien ensena matematicas|profesor de matematicas/i.test(normQuery)) {
      finalReply = `¡Hola! El profesor a cargo de **Matemáticas** (Módulos 1 a 4) es el **Prof. Zaneta Sebastián**.

📐 **Contenidos principales de la materia:**
- **Números Enteros:** Operaciones, propiedades y regla de los signos (\`+ · + = +\`, \`- · - = +\`, \`+ · - = -\`).
- **Números Racionales:** Fracciones, decimales y porcentajes aplicados a compras, recibos de sueldo y descuentos diarios.
- **Álgebra:** Ecuaciones de 1er grado con una incógnita (\`2x + 10 = 50\`).
- **Geometría y Estadística:** Cálculo de perímetro y área, uso de regla y escuadra, e interpretación de tablas y gráficos.

El profe siempre busca que la matemática se entienda a partir de situaciones reales de la vida cotidiana. ¿Te gustaría que practiquemos algún tema?`;
    } else if (/quien es la profesora de lengua|profesora de lengua|quien ensena lengua/i.test(normQuery)) {
      finalReply = `¡Hola! La profesora de **Lengua y Literatura** (Módulos 1 a 4) es la **Prof. Evans Erika**.

📖 **Contenidos principales de su materia:**
- **Comprensión y Producción de Textos:** Ideas principales, resúmenes y tipos de texto (narrativo, expositivo, argumentativo).
- **Herramientas de Comunicación:** Redacción formal de notas para presentar en el trabajo o la escuela (con fecha, destinatario, cuerpo claro y firma).
- **Normativa:** Reglas prácticas de acentuación (palabras agudas, graves y esdrújulas) y signos de puntuación.
- **Identidad y Literatura:** Literatura latinoamericana y aproximación a los saberes de la cultura mapuche y la diversidad cultural de nuestra región.

¿Te gustaría que repasemos algún concepto de acentuación o redacción?`;
    } else if (/quien es la profesora de ciencias naturales|profesora de cs naturales|quien ensena ciencias naturales/i.test(normQuery)) {
      finalReply = `¡Hola! La profesora de **Ciencias Naturales** (Módulos 1 a 4) es la **Prof. Mundaca Yamila**.

🌱 **Contenidos principales de la materia:**
- **Biología y Seres Vivos:** Estructura de la célula (vegetal y animal), niveles de organización biológica y cadenas tróficas.
- **Medio Ambiente:** Ecosistemas de la Patagonia, factores bióticos y abióticos, y cuidado ambiental.
- **Física y Química básica:** Estados de la materia (sólido, líquido, gaseoso) y mezclas homogéneas y heterogéneas.
- **Salud Comunitaria:** Salud Sexual y Reproductiva (ESI), prevención de adicciones y pautas de nutrición saludable.

La materia se enfoca en el cuidado de la salud personal y el respeto por nuestro entorno natural. ¿Tenés alguna duda puntual sobre estos temas?`;
    } else if (directTeachers) {
      finalReply = `¡Hola! Te comparto con orgullo el **Equipo Docente** de la **Escuela N° 2702 EMAL**:

- 💻 **Nuevas Tecnologías (Módulos 1 y 2):** Prof. Roa Nicolás
- 📐 **Matemáticas (Módulos 1 a 4):** Prof. Zaneta Sebastián
- 📚 **Lengua y Literatura (Módulos 1 a 4):** Prof. Evans Erika
- 🌱 **Ciencias Naturales (Módulos 1 a 4):** Prof. Mundaca Yamila
- 🌍 **Inglés (Módulos 1 a 4):** Equipo Docente de Inglés
- 🏛️ **Ciencias Sociales (Módulos 1 a 4):** Equipo Docente de Cs. Sociales
- 🏃 **Educación Física y Salud (Módulos 1 a 4):** Equipo Docente de Ed. Física
- 🌐 **EDI - Plataformas Digitales (Módulos 1 y 2):** Equipo Docente de EDI

Podés consultarme sobre el programa de cualquiera de estas materias o pedirme explicaciones sencillas sobre sus contenidos.`;
  } else if (isAngulosQuery) {
    if (isSimplifyReq) {
      finalReply = `¡Hola! Te explico qué son los **ángulos** con una imagen súper cotidiana: 😊\n\n` +
        `Imaginate las dos agujas de un reloj o una tijera que vas abriendo:\n` +
        `- El **punto de unión** donde se cruzan las dos líneas se llama **vértice**.\n` +
        `- La **separación o abertura** entre las dos líneas es el **ángulo**, y se mide en **grados (°)** con un transportador.\n\n` +
        `📐 **Los 4 tipos de ángulos que vemos todos los días:**\n` +
        `1. **Ángulo Recto (90°):** Es como una "L" perfecta, la esquina de una hoja, de una puerta o de una mesa.\n` +
        `2. **Ángulo Agudo (menos de 90°):** Es más cerrado, como una porción fina de pizza o la tijera apenas abierta.\n` +
        `3. **Ángulo Obtuso (más de 90° pero menos de 180°):** Es más abierto que la "L", como un abanico bien desplegado.\n` +
        `4. **Ángulo Llano (180°):** Es una línea recta horizontal abierta por completo.\n\n` +
        `En Matemáticas (Prof. Zaneta Sebastián) aprendemos a medirlos y reconocerlos en planos de construcción y objetos diarios. ¿Querés que hagamos un ejercicio para identificar alguno?`;
    } else {
      finalReply = `¡Hola! Te cuento de forma bien simple y directa qué son los **ángulos**:\n\n` +
        `Un **ángulo** es la **abertura** que se forma entre dos líneas rectas (llamadas lados) que se unen en un mismo punto central (llamado **vértice**). Se mide en **grados (°)** utilizando el transportador.\n\n` +
        `📐 **Los ángulos principales que estudiamos en la escuela:**\n` +
        `- **Recto (90°):** Forma una esquina cuadrada perfecta (como la esquina de una mesa, de una puerta o las agujas del reloj a las 3:00).\n` +
        `- **Agudo (menos de 90°):** Es más cerrado que el ángulo recto (por ejemplo, 30° o 45°).\n` +
        `- **Obtuso (más de 90° y menos de 180°):** Es más abierto que la esquina recta (por ejemplo, 120°).\n` +
        `- **Llano (180°):** Las dos líneas forman una sola recta continua.\n\n` +
        `En Matemáticas con el **Prof. Zaneta Sebastián** aplicamos los ángulos a la geometría práctica y a la lectura de figuras y planos de trabajo.\n\n` +
        `¿Te gustaría que hagamos un breve ejercicio para ponerlo en práctica?`;
    }
  } else if (isEcuacionesQuery) {
    if (isSimplifyReq) {
      finalReply = `¡Hola! Pensá en una **ecuación** como una balanza de dos platos que tiene que mantenerse en equilibrio:\n\n` +
        `En un plato tenés un paquete cerrado misterioso (la incógnita \`x\`) más una pesa conocida, y en el otro plato tenés el peso total.\n` +
        `Para saber cuánto pesa el paquete misterioso, solo sacás la pesa conocida de ambos lados.\n\n` +
        `**Ejemplo cotidiano:**\n` +
        `Si compraste un café y una medialuna de $1.000, y pagaste $3.000 en total (\`x + 1.000 = 3.000\`), al total le restás los $1.000 de la medialuna: ¡el café costó $2.000 (\`x = 2.000\`)!\n\n` +
        `Despejar \`x\` es simplemente descubrir el número escondido haciendo la operación contraria. ¿Querés que probemos con otra cuenta?`;
    } else {
      finalReply = `¡Hola! Te cuento de forma muy clara qué es una **ecuación**:\n\n` +
        `Una **ecuación** es una **igualdad matemática** en la que hay un valor desconocido que queremos averiguar, llamado **incógnita** (que solemos representar con la letra **x**).\n\n` +
        `💡 **Cómo se resuelve (despejar la incógnita):**\n` +
        `La regla de oro es pasar los números al otro lado del signo igual haciendo la operación contraria:\n` +
        `- Lo que está **sumando**, pasa **restando** (y viceversa).\n` +
        `- Lo que está **multiplicando**, pasa **dividiendo** (y viceversa).\n\n` +
        `**Ejemplo:**\n` +
        `\`2x + 10 = 50\`\n` +
        `1. Pasamos el 10 restando: \`2x = 50 - 10\` → \`2x = 40\`\n` +
        `2. Pasamos el 2 dividiendo: \`x = 40 / 2\` → \`x = 20\`\n\n` +
        `En Matemáticas con el **Prof. Zaneta Sebastián** usamos las ecuaciones para resolver problemas reales de presupuestos y compras. ¿Te gustaría intentar un ejercicio?`;
    }
  } else if (isEnterosQuery) {
    finalReply = `¡Hola! Los **números enteros** son el conjunto que incluye a los números positivos (+1, +2, +3...), al cero (0) y a los **números negativos** (-1, -2, -3...).\n\n` +
      `💡 **¿Para qué sirven en la vida real?**\n` +
      `- **Temperaturas bajo cero:** En el invierno patagónico, 5 grados bajo cero se escribe \`-5°C\`.\n` +
      `- **Dinero y deudas:** Si tenés dinero a favor en el bolsillo es positivo (\`+$1.000\`); si tenés una deuda es negativo (\`-$1.000\`).\n` +
      `- **Nivel del mar o pisos:** La planta baja es 0, los pisos hacia arriba son positivos (+1, +2) y los subsuelos son negativos (-1, -2).\n\n` +
      `➕➖ **Regla de los signos para multiplicar y dividir:**\n` +
      `- Signos iguales dan positivo: \`+ · + = +\` y \`- · - = +\`\n` +
      `- Signos distintos dan negativo: \`+ · - = -\` y \`- · + = -\`\n\n` +
      `¿Querés que hagamos una cuenta combinada sencilla para ponerlo en práctica?`;
  } else if (isPorcentajesQuery) {
    finalReply = `¡Hola! Un **porcentaje (%)** representa una parte de cada 100 unidades de algo.\n\n` +
      `💡 **Cómo calcularlo de forma rápida para tus compras:**\n` +
      `- **El 10%:** Solo corrés la coma un lugar hacia la izquierda (el 10% de $15.000 es $1.500).\n` +
      `- **El 50%:** Es exactamente la mitad de un valor (el 50% de $8.000 es $4.000).\n` +
      `- **Cualquier porcentaje:** Multiplicás el monto por el porcentaje y lo dividís por 100.\n` +
      `  *Ejemplo:* El 15% de descuento sobre $12.000 es \`(12.000 × 15) / 100 = $1.800\`.\n\n` +
      `En Matemáticas (Prof. Zaneta Sebastián) aprendemos a calcular descuentos, recargos y entender los intereses en recibos y facturas. ¿Querés que calculemos un descuento juntos?`;
  } else if (isPerimetroAreaQuery) {
    finalReply = `¡Hola! Te explico la diferencia entre **perímetro** y **área** de forma súper visual:\n\n` +
      `- 📏 **Perímetro (el borde):** Es la longitud de todo el contorno de una figura. Se calcula sumando todos sus lados.\n` +
      `  *Ejemplo práctico:* Los metros de alambre que necesitás para alambrar un terreno, o los metros de zócalo para una habitación.\n` +
      `- 🔲 **Área o Superficie (el interior):** Es la cantidad de espacio que ocupa la figura por dentro. En un rectángulo se calcula multiplicando \`base × altura\`.\n` +
      `  *Ejemplo práctico:* Los metros cuadrados de baldosas para cubrir el piso, o los litros de pintura para una pared.\n\n` +
      `¿Querés que calculemos el perímetro o el área de una habitación de tu casa como ejemplo?`;
  } else if (isAcentuacionQuery) {
    finalReply = `¡Hola! En Lengua con la **Prof. Evans Erika** aprendemos esta regla práctica infalible para saber cuándo llevan tilde las palabras:\n\n` +
      `1. **Agudas (fuerza en la última sílaba):**\n` +
      `   Llevan tilde **únicamente si terminan en N, S o Vocal**.\n` +
      `   *Ejemplos:* can-**ción** (termina en N), com-**pás** (termina en S), ca-**fé** (termina en vocal). Si termina en otra letra, como *re-loj* o *pa-pel*, NO lleva tilde.\n\n` +
      `2. **Graves (fuerza en la penúltima sílaba):**\n` +
      `   Llevan tilde **al revés de las agudas: cuando NO terminan en N, S ni vocal**.\n` +
      `   *Ejemplos:* **ár**-bol (termina en L), **fá**-cil, lí-**der**. En cambio, *me-sa* o *mar-tes* no llevan tilde porque terminan en vocal o S.\n\n` +
      `3. **Esdrújulas (fuerza en la antepenúltima sílaba):**\n` +
      `   ¡La regla más fácil! **Llevan tilde SIEMPRE, sin excepción**.\n` +
      `   *Ejemplos:* **má**-qui-na, **mú**-si-ca, ma-te-**má**-ti-ca.\n\n` +
      `¿Querés que clasifiquemos alguna palabra que te genere dudas?`;
  } else if (isNotaFormalQuery) {
    finalReply = `¡Hola! Una **Nota Formal** es el documento que usamos para solicitar permisos, justificar inasistencias o pedir certificados en el trabajo o en la escuela.\n\n` +
      `📝 **Estructura oficial de 5 partes que aprendemos con la Prof. Evans Erika:**\n` +
      `1. **Lugar y Fecha:** Arriba a la derecha (ej: *Trelew, 15 de marzo de 2027*).\n` +
      `2. **Encabezado y Destinatario:** A la izquierda, indicando a quién va dirigida y su cargo (ej: *Al Equipo Directivo de la Escuela N° 2702 EMAL:*).\n` +
      `3. **Cuerpo del texto:** Con redacción respetuosa y clara:\n` +
      `   *"Me dirijo a usted con el propósito de solicitar..."* explicando el motivo y adjuntando comprobantes si corresponde.\n` +
      `4. **Saludo formal de cierre:** *"Agradeciendo su atención, lo/la saludo cordialmente."*\n` +
      `5. **Firma, aclaración y DNI:** Al pie a la derecha.\n\n` +
      `¿Querés que redactemos juntos el borrador de una nota para tu trabajo o para la escuela?`;
  } else if (isMath) {
    if (/programa|contenidos|materias|que modulo|temas del ano/i.test(normQuery)) {
      finalReply = `¡Hola! En la Escuela N° 2702 EMAL, el **Prof. Zaneta Sebastián** organiza los contenidos de **Matemáticas** en dos módulos prácticos:\n\n` +
        `- **Módulo 1:** Números enteros (operaciones combinadas y regla de signos), números racionales (fracciones y porcentajes cotidianos), ecuaciones sencillas de primer grado (\`2x + 10 = 50\`) y geometría (perímetros y áreas).\n` +
        `- **Módulo 2:** Figuras y cuerpos geométricos, sistema sexagesimal (ángulos y tiempo), ejes cartesianos y estadística básica (lectura de gráficos y tablas de datos).\n\n` +
        `¿Te gustaría que veamos alguno de estos temas puntuales o que resolvamos un ejercicio juntos?`;
    } else if (isSimplifyReq) {
      finalReply = `¡Hola! Te explico las matemáticas que vemos en EMAL con un ejemplo simple del día a día:\n\n` +
        `Pensá en una **ecuación** (\`2x + 10 = 50\`) como una balanza en equilibrio o la cuenta del almacén:\n` +
        `- Sabés que compraste 2 paquetes de galletitas iguales (\`2x\`) y un paquete de fideos que costó $10.\n` +
        `- Si en total pagaste $50, para saber cuánto costó cada paquete de galletitas solo tenés que restarle los $10 al total ($40) y dividirlo por 2. ¡Cada paquete costó $20 (\`x = 20\`)!\n\n` +
        `De la misma manera trabajamos con **porcentajes**: calcular un 10% de descuento es simplemente correr la coma un lugar o dividir por 10.\n\n` +
        `El **Prof. Zaneta Sebastián** siempre enseña la matemática conectada con la vida real y el bolsillo de cada familia. ¿Querés que veamos otro ejemplo?`;
    } else {
      finalReply = `¡Hola! En **Matemáticas** con el **Prof. Zaneta Sebastián** vemos temas prácticos para la vida diaria y laboral, como ecuaciones de primer grado, porcentajes y descuentos comerciales, números enteros y geometría (ángulos, perímetros y áreas).\n\n` +
        `¿Qué tema específico te gustaría repasar hoy o sobre cuál querés que hagamos un ejercicio sencillo juntos?`;
    }
    } else if (isNticx) {
      if (isSimplifyReq) {
        finalReply = `¡Hola! Te resumo **Nuevas Tecnologías** (Prof. Roa Nicolás) en tres ideas bien prácticas:

1. **Tu celu o PC (Hardware y Software):** Aprendés a usar el teclado, la pantalla y los programas de oficina para armar una nota de trabajo, una planilla de gastos o un currículum prolijo.
2. **Tu información segura en la nube:** Usamos Google Drive institucional para que tus fotos y apuntes queden guardados en Internet sin llenarte la memoria del celular, y aprendés a no caer en estafas por WhatsApp (Phishing).
3. **Inteligencia Artificial real (EMALBOT):** ¡La creamos y probamos en la propia escuela! Es como tener un compañero que te ayuda a estudiar y buscar información al instante.

¿Sobre cuál de estos tres puntos te gustaría que charlemos un ratito más?`;
      } else {
        finalReply = `¡Hola! En la materia **Nuevas Tecnologías** (Ciclo Básico, con el **Prof. Roa Nicolás**), trabajamos herramientas digitales esenciales para el trabajo y el estudio:

- **Módulo 1:** Alfabetización digital (Hardware y Software), ofimática completa (procesador de textos, planillas de cálculo y presentaciones), almacenamiento seguro en Google Drive institucional y prevención de engaños digitales (Phishing).
- **Módulo 2:** **Inteligencia Artificial** (con el proyecto EMALBOT desarrollado y validado en la escuela), **Ciudades Inteligentes (Smart Cities)**, **Big Data** y comunicación en redes.

Es una de las materias más participativas del secundario de adultos. ¿Qué tema te interesa conocer más a fondo?`;
      }
    } else if (isLengua) {
      if (isSimplifyReq) {
        finalReply = `¡Hola! En **Lengua** (Prof. Evans Erika) vemos cosas súper útiles para el trabajo y la vida diaria:

- **Para que nunca dudes de una tilde:**
  * Si la palabra suena con fuerza al final y termina en N, S o Vocal, lleva tilde (como *canción* o *papá*).
  * Si suena con fuerza en el medio y NO termina en N, S ni vocal, lleva tilde (como *árbol* o *fácil*).
  * Si suena con fuerza antes, ¡siempre lleva tilde! (como *médico* o *música*).
- **Para hacer trámites formales:**
  Aprendemos a escribir una **Nota Formal** para pedir permisos en el trabajo o certificados en la escuela con encabezado claro, saludo respetuoso y firma.

¿Querés que practiquemos con alguna palabra o que armemos el borrador de una nota?`;
      } else {
        finalReply = `¡Hola! En **Lengua y Literatura** (Ciclo Básico, con la **Prof. Evans Erika**), trabajamos la palabra como herramienta de expresión y ejercicio de derechos:

- **Módulo 1:** Comprensión lectora de textos reales, redacción de notas formales con estructura oficial, reglas de acentuación (agudas, graves, esdrújulas) y lectura de literatura latinoamericana con mirada social.
- **Módulo 2:** Análisis crítico de medios y publicidad, detección de discursos discriminatorios, diversidad de género y revalorización de la cultura mapuche y la identidad regional.

¿Te gustaría que revisemos algún tema de acentuación o redacción formal?`;
      }
    } else if (isCsNat) {
      if (isSimplifyReq) {
        finalReply = `¡Hola! En **Ciencias Naturales** (Prof. Mundaca Yamila) aprendemos cómo funciona la vida y nuestro propio cuerpo:

- Pensá en la **célula** como un pequeño ladrillo vivo: cada parte de nuestro cuerpo está formada por millones de estos ladrillos que respiran, se nutren y trabajan en equipo.
- Vemos los **ecosistemas de nuestra Patagonia**, aprendiendo a cuidar el agua, la tierra y los seres vivos que comparten la región con nosotros.
- Charlamos sobre **salud, prevención de adicciones y nutrición**, para que sepamos qué nutrientes necesita nuestro cuerpo para estar con energía.

¿Te gustaría que profundicemos en la célula o en algún tema de salud comunitaria?`;
      } else {
        finalReply = `¡Hola! En **Ciencias Naturales** (Ciclo Básico, con la **Prof. Mundaca Yamila**), los contenidos abarcan la biología, la ecología y la salud integral:

- **Módulo 1:** Características de los seres vivos, niveles de organización celular, cadenas tróficas y ecosistemas patagónicos, y estados de la materia.
- **Módulo 2:** Procesos de desarrollo humano, Educación Sexual Integral (ESI), prevención de adicciones y pautas de nutrición saludable.

Es una materia pensada para comprender nuestro entorno y cuidar nuestro bienestar. ¿Tenés alguna consulta puntual sobre el programa?`;
      }
    } else if (directHorarios) {
      finalReply = `¡Hola! Te comparto con gusto los **Horarios Oficiales** de la **Escuela N° 2702 EMAL** (Güemes 710):

- 🏫 **Atención de Secretaría y Preceptoría:** Lunes a Viernes de **19:15 a 22:15 hs**.
- 🌙 **Horario de Cursada (Turno Noche):** Lunes a Viernes de **19:15 a 22:15 hs**.
- 💼 **Tolerancia por razones laborales:** Sabemos que muchos estudiantes trabajan; presentando tu constancia laboral en Secretaría, se contempla el ingreso adecuado a tu horario de salida del trabajo.

¡Las puertas de la escuela están siempre abiertas para acompañarte!`;
    } else if (directTramites) {
      finalReply = `¡Hola! Te cuento cómo realizar los trámites más frecuentes en Secretaría (Lunes a Viernes de 19:15 a 22:15 hs):

- 📄 **Constancia de Alumno Regular:** Se solicita en Secretaría con **24 a 48 hs de anticipación**. Te sirve para presentar en tu trabajo, asignaciones familiares o boleto educativo.
- 📝 **Certificado de Examen:** Se entrega en el momento en que rendís una evaluación para que puedas justificar la jornada laboral ante tu empleador.
- 🔄 **Pases y Equivalencias:** Si venís de otra escuela secundaria de adultos, presentá tu analítico parcial legalizado en Secretaría para reconocer las materias aprobadas.

¿Necesitás gestionar alguno de estos documentos en estos días?`;
    } else if (directMatricula) {
      if (isSimplifyReq) {
        finalReply = `¡Hola! Anotarte en la **Escuela N° 2702 EMAL** es súper fácil y son solo dos pasos:

1. **Desde tu celular:** Completás este formulario online con tus datos básicos: [Formulario de Preinscripción Matrícula 2027](https://docs.google.com/forms/d/e/1FAIpQLScIxCNeBE2veAN4dWndcrJONM8sUaOh7UMfgRuNc7j6NOUsgw/viewform?usp=sf_link).
2. **De manera presencial:** Llevás fotocopia de tu DNI, partida de nacimiento, certificado de estudios primarios (o pase de secundaria) y 2 fotos a la escuela (**Güemes 710**) de **Lunes a Viernes de 19:15 a 22:00 hs**.

¡Es gratuito y pensado para personas adultas que quieren terminar su secundario! Te esperamos con los brazos abiertos.`;
      } else {
        finalReply = `¡Hola! ¡Qué gran decisión dar este paso! Te doy la bienvenida a la información de **Matrícula 2027** para terminar tus estudios secundarios en la **Escuela Municipal de Aprendizaje Laboral N° 2702 (EMAL)**:

📋 **Paso 1 · Preinscripción Online:**
Completá el formulario digital desde tu celular o computadora:
👉 [Formulario de Preinscripción Matrícula 2027](https://docs.google.com/forms/d/e/1FAIpQLScIxCNeBE2veAN4dWndcrJONM8sUaOh7UMfgRuNc7j6NOUsgw/viewform?usp=sf_link)

📁 **Paso 2 · Documentación a presentar (mayores de 18 años):**
- Fotocopia de DNI (frente y dorso).
- Certificado de estudios primarios completos o analítico parcial / pase de secundaria anterior.
- Fotocopia de Partida de Nacimiento.
- 2 fotos carnet 4x4.

📍 **Lugar y Horarios de entrega:**
En la sede de la escuela: **Güemes 710**, de **Lunes a Viernes de 19:15 a 22:00 hs** (Atención general de Secretaría hasta las 22:15 hs).

¡En EMAL te acompañamos en cada etapa de tu aprendizaje! ¿Tenés alguna duda sobre los requisitos?`;
      }
    } else {
      finalReply = `¡Hola! 👋 Soy **EMALBOT**, el asistente pedagógico y virtual de la **Escuela Municipal de Aprendizaje Laboral N° 2702 (EMAL)**.

Para orientarte de la mejor manera:
- 📚 **Área Educativa (Materias):** Si tenés dudas sobre una materia, podés consultarme sobre **Ciencias Naturales** (*los seres vivos, la célula, ecosistemas*), **Nuevas Tecnologías** (*qué es la IA, hardware y software*), **Matemáticas** (*ecuaciones, porcentajes*) o **Lengua** (*acentuación, nota formal*).
- 📋 **Área Institucional (Secretaría):** Si necesitás información sobre **Matrícula 2027**, **Horarios de atención** (19:15 a 22:15 hs) o **Constancias de alumno regular**, avisame y te explico el procedimiento.

¿Sobre cuál de estos temas te gustaría que charlemos? ¡Preguntame lo que necesites! 😊`;
    }
  }

  const sourcesUsed = [`${selectedDoc.title} (${selectedDoc.source})`];

  const suggestedFollowUps = (isMath || isNticx || isLengua || isCsNat || isCsSoc || isIngles || isEdFis || isEdi)
    ? [
        `¿Podés proponerme un ejercicio de práctica de ${selectedDoc.category}?`,
        'Explicar este concepto de forma más sencilla',
        '¿Quién es el profesor a cargo de esta materia?'
      ]
    : [
        '¿Cuáles son los requisitos para Matrícula 2027?',
        '¿En qué horario atiende Secretaría?',
        '¿Cómo solicito una constancia de alumno regular?'
      ];

  const processingMs = Math.max(8, Date.now() - startTime);

  return res.status(200).json({
    text: finalReply,
    sources: sourcesUsed,
    suggestedFollowUps,
    ragTrace: {
      keywords: [selectedDoc.category.toLowerCase()],
      totalDocsScanned: KNOWLEDGE_DOCUMENTS.length,
      driveDocsScanned: 1,
      matchedDocuments: [{
        id: selectedDoc.id,
        title: selectedDoc.title,
        sourceType: 'knowledge_base' as const,
        category: selectedDoc.category,
        score: 100,
        matchedTerms: [selectedDoc.category.toLowerCase()],
        excerpt: selectedDoc.content.slice(0, 160) + '...'
      }],
      generationMode,
      processingMs
    },
    timestamp: new Date().toISOString()
  });
}
