// /lib/data-store.ts
export type AnyObject = Record<string, any>

export interface ContentData {
  globalSettings: {
    heroImage?: string
    heroTitle?: string
    fontFamily?: string
    palette?: { primary?: string; background?: string }
    videoUrl?: string
  }
  home: {
    hero: { image: string; title: string; subtitle: string }
    introText: string
    cards: { title: string; text: string; list?: string[] }[]
    mainTopics: { title: string; link?: string }[]
    cta: { text: string; buttonText: string; buttonLink: string }
    extraBlocks: { type: "text" | "image" | "video" | "mixed"; title?: string; text?: string; image?: string; video?: string }[]
  }
  aboutUs: {
    hero: { image: string; title: string; subtitle?: string }
    esfera: { leftTitle?: string; leftText?: string; rightText?: string }
    metodologia: { title?: string; text?: string }
    team: { members: { name: string; role?: string; bio?: string; email?: string; image?: string }[] }
    aliados: { leftText?: string; list?: string[] }
  }
  work: {
    hero: { image: string; title: string }
    contexto: { blocks: { type: string; text: string }[]; highlight?: string }
    amarillo: { text: string }
    temas?: { title: string; text?: string; link?: string }[]
    metodologia: {
      title: string
      contenido?: { type: string; text: string }[]
      proceso?: { num: string; title: string; text: string }[]
      corpus?: { type: string; text: string }[]
      corpusTitle?: string
    }
    contenido?: { type: string; text: string }[]
    contenido2?: { type: string; text: string; items?: string[] }[]
  }
  research: { items: { id?: string; title: string; description: string; date?: string; link?: string; dynamic?: boolean }[] }
  fullResearch: { person: { name: string; role: string; bio: string; image?: string }; project: { title: string; description: string; date?: string; gallery?: string[] } }[]
  academicParticipation: { events: { title: string; date?: string; description?: string }[] }
  extraLiteratura?: { items: { title: string; text: string }[] }
  extraCiencia?: { items: { title: string; text: string; image?: string }[] }
  extraEsferaPublica?: { items: { title: string; text: string }[] }
  footer?: { contact?: string; email?: string }
}

const STORAGE_KEY = "scalable-marketing-content"

export const DEFAULT_DATA: ContentData = {
  globalSettings: {
    heroImage: "",
    heroTitle: "",
    fontFamily: "Poppins",
    palette: { primary: "#aa5806", background: "#f7f4ef" },
    videoUrl: ""
  },

  home: {
    hero: {
      image: "/proyec2.jpg",
      title: "Arte, ciencia y tecnología en la esfera pública",
      subtitle: "El aporte de las Humanidades Digitales al análisis de los discursos en la esfera pública en Colombia"
    },
    introText: `Este proyecto interdisciplinario de la Universidad EAFIT estudia cómo los discursos literarios, científicos y tecnológicos circulan en la esfera pública colombiana y cómo influyen en la definición de aquello que la sociedad considera aceptable, relevante o legítimo. Al mismo tiempo, analiza de qué manera la esfera pública transforma estos discursos, condicionando sus formas de argumentación, sus usos y sus significados en contextos contemporáneos.`,
    cards: [
      {
        title: "Enfoque",
        text: "Para abordar estas preguntas, el equipo integra metodologías de las Humanidades Digitales —procesamiento de lenguaje natural, minería de textos, construcción de corpus y visualización de datos— con enfoques clásicos de análisis literario, lingüístico, filosófico y hermenéutico. Esta articulación permite examinar patrones, tensiones e interacciones discursivas a gran escala, revelando dinámicas que los análisis tradicionales no alcanzan a capturar."
      },
      {
        title: "Objetivos",
        text: "El proyecto reúne investigadores y estudiantes de diversas escuelas académicas, semilleros y programas de formación de pregrado, maestría y doctorado. Su propósito es doble:",
        list: [
          "Avanzar en la comprensión de cómo literatura, ciencia y tecnología participan en la configuración de la vida pública en Colombia.",
          "Fortalecer las capacidades institucionales en análisis digital, preservación de archivos y trabajo interdisciplinario.",
          "Consolidar una red de saberes capaz de proyectar nuevas investigaciones.",
          "Contribuir a la reflexión pública desde las Humanidades Digitales."
        ]
      }
    ],
    mainTopics: [
      { title: "Esfera Pública", link: "/tema/esferaPublica" },
      { title: "Literatura", link: "/tema/literatura" },
      { title: "Ciencia", link: "/tema/ciencia" }
    ],
    cta: { text: "Explora nuestro trabajo", buttonText: "Ver Metodología", buttonLink: "/work" },
    extraBlocks: []
  },

  aboutUs: {
    hero: { image: "/work.png", title: "Sobre nosotros", subtitle: "" },
    esfera: {
      leftTitle: "Descripción del proyecto",
      leftText: "Este proyecto parte de una preocupación central: comprender cómo los discursos literarios, científicos y tecnológicos circulan en la esfera pública colombiana y cómo, en ese proceso, contribuyen a definir aquello que la sociedad considera aceptable, relevante o legítimo. La esfera pública es un espacio donde confluyen opiniones, saberes, controversias y valores, y donde los discursos no solo informan, sino que también moldean percepciones colectivas. Sin embargo, pese a su importancia, aún se sabe poco sobre la manera en que estos discursos interactúan entre sí y sobre cómo son reconfigurados por los medios y los acontecimientos históricos.",
      rightText: "Frente a este reto, el proyecto propone articular los enfoques clásicos de las humanidades —interpretación textual, análisis discursivo, crítica literaria y filosófica— con las metodologías propias de las Humanidades Digitales. Esta integración permite analizar grandes volúmenes de información, identificar patrones y observar transformaciones discursivas que antes resultaban difíciles de detectar. Su pertinencia se intensifica en un momento en que los medios digitales, las crisis globales y la aceleración informativa modifican la forma en que circulan el conocimiento y la opinión pública."
    },
    metodologia: {
      title: "Dimensión institucional",
      text: "Además de su dimensión investigativa, la iniciativa busca fortalecer capacidades institucionales: formar a estudiantes y profesores en análisis digital, promover la creación de archivos y repositorios de acceso responsable, y consolidar una red de trabajo interdisciplinario que perdure en el tiempo. Con ello, el proyecto aspira no solo a generar nuevo conocimiento, sino también a incidir en la comprensión pública de la literatura, la ciencia y la tecnología en Colombia, ampliando la visibilidad y el impacto social del trabajo académico."
    },
    team: {
      members: [
        {
          name: "Horacio Manrique Tisnés",
          role: "Investigador principal",
          bio: "Psicólogo de la Universidad de Antioquia, magíster en Filosofía de la misma institución y doctor en Psicología por la Universidad del Norte. Su trabajo académico se ha desarrollado en la intersección entre la psicología, la filosofía práctica y los estudios sobre la acción humana. Sus investigaciones exploran temas como la decisión, la deliberación, la intuición, la sabiduría práctica y el discurso institucional. Actualmente se desempeña como profesor e investigador de la Universidad EAFIT.",
          email: "hmanriqu@eafit.edu.co",
          image: ""
        },
        {
          name: "Carlos Andrés Salazar Martínez",
          role: "Co-investigador",
          bio: "Doctor en Humanidades y magíster en Hermenéutica Literaria por la Universidad EAFIT, e ingeniero de control. Su trayectoria académica se caracteriza por un enfoque interdisciplinario que combina humanidades, estudios culturales de la conciencia y análisis computacional del lenguaje. Como profesor e investigador de la Escuela de Administración de la Universidad EAFIT, explora temas como ética algorítmica, historia cultural de la mente, procesamiento de lenguaje natural y la relación entre tecnologías y cultura.",
          email: "csalaz22@eafit.edu.co",
          image: ""
        },
        {
          name: "Júlder Alexander Gómez Posada",
          role: "Co-investigador",
          bio: "Doctor en Filosofía por la Universidad de Antioquia, donde también realizó estudios de maestría en investigación humanística y en estudios del comportamiento, así como pregrado en Literatura. Actualmente es profesor del Departamento de Humanidades de la Universidad EAFIT. Su trabajo se concentra en filosofía de la acción, teoría de la argumentación, actos de habla y análisis del discurso institucional. Investiga cómo los marcos argumentativos y retóricos moldean nuestras prácticas sociales y modos de comprender la acción humana.",
          email: "jgomezp5@eafit.edu.co",
          image: ""
        },
        {
          name: "Juan Pablo Pino Posada",
          role: "Co-investigador",
          bio: "Doctor en Literatura por la Universidad de Hamburgo (Alemania), magíster en Literatura Colombiana y profesional en Filosofía por la Universidad de Antioquia. Profesor del área de Lenguaje de la Escuela de Artes y Humanidades de la Universidad EAFIT. Su trabajo académico aborda la teoría literaria, la recepción, la literatura comparada y las relaciones entre literatura, ética y filosofía de la vida buena.",
          email: "jppinop@eafit.edu.co",
          image: "/Juan_Pablo_Pino.png"
        },
        {
          name: "Jorge Alberto Uribe Lozada",
          role: "Co-investigador",
          bio: "Doctor en Teoría de la Literatura por la Universidade de Lisboa (Portugal). Ha realizado estancias posdoctorales en la Universidade Federal de Minas Gerais y en la Universidade de São Paulo, y es literato con opción en Historia por la Universidad de los Andes. Actualmente es profesor de la Escuela de Artes y Humanidades de la Universidad EAFIT. Su trabajo académico se centra en teoría de la literatura, traducción, edición crítica y estudios comparados, con especial interés en la obra de Fernando Pessoa y en proyectos de edición académica digital mediados por herramientas de Inteligencia Artificial.",
          email: "jauribel@eafit.edu.co",
          image: ""
        },
        {
          name: "Biviana Marcela Suárez Sierra",
          role: "Co-investigadora",
          bio: "Doctora en Ciencias con énfasis en Probabilidad y Estadística por la Universidad Nacional de Colombia, institución donde también realizó estudios de maestría y licenciatura. Completó además una maestría en Ciencias Matemáticas en la Universidad de Guanajuato, México. Su trabajo académico se centra en estadística, probabilidad y matemáticas aplicadas, con especial interés en los métodos cuantitativos y su articulación con la investigación interdisciplinaria.",
          email: "bmsuarezs@eafit.edu.co",
          image: ""
        }
      ]
    },
    aliados: {
      leftText: "El proyecto reúne un equipo interdisciplinario de docentes e investigadores provenientes de la Escuela de Artes y Humanidades, la Escuela de Administración y la Escuela de Ciencias Aplicadas e Ingenierías.",
      list: [
        "Semillero en Narrativa y Hermenéutica Literaria",
        "Semillero en Poética y Traducción",
        "Maestría en Estudios Humanísticos (línea de estudios del lenguaje)",
        "Doctorado en Humanidades (línea en estudios en arte y literatura)"
      ]
    }
  },

  work: {
    hero: { image: "/trabajo.png", title: "Nuestro Trabajo" },
    contexto: {
      blocks: [
        { type: "paragraph", text: "La pertinencia de esta iniciativa radica en que las plataformas digitales han transformado la esfera pública y las formas en que se debaten y configuran las ideas. Los discursos ya no pertenecen solo a sus comunidades de origen: se reinterpretan, se mezclan y adquieren nuevos sentidos a medida que transitan por redes sociales, medios y repositorios digitales." },
        { type: "paragraph", text: "Comprender esos procesos es fundamental para interpretar fenómenos contemporáneos como la recepción de la ciencia, las narrativas sobre tecnología o el papel social de la literatura." },
        { type: "paragraph", text: "Este proyecto nace de la necesidad de comprender cómo los discursos literarios, científicos y tecnológicos influyen hoy en la manera en que una sociedad define lo que considera aceptable. En un entorno donde la información circula de forma masiva y acelerada, analizar estos discursos exige combinar la tradición analítica de las humanidades con herramientas digitales capaces de procesar grandes volúmenes de datos." }
      ],
      highlight: "En síntesis, esta iniciativa busca ofrecer una mirada profunda y actualizada sobre cómo se configuran los discursos que orientan la vida social, y cómo las humanidades y las tecnologías pueden trabajar juntas para comprenderlos mejor."
    },
    contenido: [
      { type: "paragraph", text: "La pertinencia de esta iniciativa radica en que las plataformas digitales han transformado la esfera pública y las formas en que se debaten y configuran las ideas. Los discursos ya no pertenecen solo a sus comunidades de origen: se reinterpretan, se mezclan y adquieren nuevos sentidos a medida que transitan por redes sociales, medios y repositorios digitales." },
      { type: "paragraph", text: "Comprender esos procesos es fundamental para interpretar fenómenos contemporáneos como la recepción de la ciencia, las narrativas sobre tecnología o el papel social de la literatura." },
      { type: "paragraph", text: "Este proyecto nace de la necesidad de comprender cómo los discursos literarios, científicos y tecnológicos influyen hoy en la manera en que una sociedad define lo que considera aceptable." }
    ],
    amarillo: { text: "En síntesis, esta iniciativa busca ofrecer una mirada profunda y actualizada sobre cómo se configuran los discursos que orientan la vida social, y cómo las humanidades y las tecnologías pueden trabajar juntas para comprenderlos mejor." },
    contenido2: [
      { type: "paragraph", text: "El proyecto también responde a un interés institucional por fortalecer las Humanidades Digitales y crear capacidades de análisis interdisciplinario." },
      { type: "list", text: "Esto incluye:", items: [
        "El desarrollo de archivos digitales.",
        "La articulación de semilleros y programas de formación avanzada.",
        "El uso de metodologías que integran lectura crítica, modelamiento computacional y análisis del discurso."
      ]},
      { type: "paragraph", text: "Con ello, la universidad amplía su potencial para generar conocimiento relevante y aportar a la reflexión pública de manera informada y rigurosa." }
    ],
    temas: [
      { title: "Esfera Pública", text: "Es el espacio social donde los ciudadanos debaten asuntos que afectan al conjunto de la sociedad. Allí confluyen las voces, prácticas y expresiones de la sociedad civil que reaccionan, discuten, cuestionan o respaldan decisiones colectivas.", link: "/tema/esferaPublica" },
      { title: "Literatura", text: "Se entiende como un archivo vivo y plural que recoge, a lo largo del tiempo, los modos en que las sociedades imaginan, narran y debaten sus experiencias, incluyendo obras, subjetividades de autores, contextos culturales y prácticas de recepción.", link: "/tema/literatura" },
      { title: "Ciencia y Tecnología", text: "La ciencia se entiende como un conjunto de prácticas y discursos que circulan socialmente. La técnica es el saber hacer; la tecnología surge al combinar conocimiento científico y técnica para resolver problemas; y el objeto técnico es el producto concreto de ese proceso.", link: "/tema/ciencia" }
    ],
    metodologia: {
      title: "Metodología",
      contenido: [
        { type: "paragraph", text: "Para comprender un volumen de información tan amplio y heterogéneo como el que circula hoy en la esfera pública, el proyecto recurre a las Humanidades Digitales, un campo que combina saberes de distintas disciplinas, desde la lingüística y la filosofía hasta la estadística, la ciencia de datos y la informática." },
        { type: "paragraph", text: "Este enfoque permite que, desde el proyecto, se puedan gestionar repositorios en múltiples formatos y analizar grandes conjuntos de textos mediante técnicas propias del Big Data y del Procesamiento del Lenguaje Natural, que identifican patrones semánticos, relaciones conceptuales o variaciones en el tono afectivo de los discursos." },
        { type: "paragraph", text: "A la vez, los métodos interpretativos tradicionales de las humanidades serán claves para trabajar con los corpus digitales seleccionados, articulando así la lectura crítica con herramientas computacionales." }
      ],
      proceso: [
        { num: "1.", title: "Extracción", text: "Para la caracterización de los discursos en la esfera pública mediante Humanidades Digitales, este proyecto se apoya en técnicas de procesamiento de texto y Lenguaje Natural, integradas en una adaptación del modelo CRISP-DM. El proceso inicia con la extracción de datos, donde se emplean herramientas de visión computacional para reunir y estructurar la información." },
        { num: "2.", title: "Preprocesamiento", text: "Luego se hace el preprocesamiento, en el que los textos se depuran y se transforman en representaciones numéricas, de modo que el corpus quede en condiciones óptimas para el análisis computacional." },
        { num: "3.", title: "Procesamiento", text: "En la fase de procesamiento, los datos se convierten en vectores o matrices que permiten captar patrones relevantes del discurso." },
        { num: "4.", title: "Visualización y análisis", text: "Finalmente, la etapa de visualización y análisis traduce los resultados en formas interpretables que facilitarán la comprensión de temas, relaciones y dinámicas discursivas dentro del corpus." }
      ],
      corpusTitle: "Presentación del corpus",
      corpus: [
        { type: "paragraph", text: "El proyecto trabaja actualmente con un corpus construido a partir de columnas de opinión publicadas en El Espectador, Semana y El Tiempo, tres de los medios más influyentes en Colombia. Estas columnas se obtienen mediante técnicas de web scraping, un procedimiento que implica la revisión de aspectos legales y éticos." },
        { type: "paragraph", text: "Por ello, el equipo avanza bajo las recomendaciones del Comité de Ética de la Universidad EAFIT, garantizando el uso responsable de la información y la firma de cláusulas de confidencialidad cuando sea necesario. Este proceso adquiere especial importancia ante la posibilidad de que algunos sitios modifiquen o restrinjan su acceso en el futuro, lo que hace urgente asegurar la preservación del material." },
        { type: "paragraph", text: "La selección temporal —2019, 2020 y 2021— responde al impacto que tuvo la pandemia de COVID-19 en la esfera pública colombiana. Estos años concentran transformaciones significativas en los modos de comunicar, interpretar y debatir asuntos de interés colectivo." },
        { type: "paragraph", text: "Las columnas publicadas en este periodo permiten observar cómo la literatura, la ciencia y el vocabulario asociado a ambas áreas emergen y dialogan en el espacio mediático." },
        { type: "paragraph", text: "El corpus busca identificar menciones a obras, autores y lugares literarios, así como rastrear el uso de conceptos científicos que circularon en un momento de crisis sanitaria global. En conjunto, esta selección ofrece un material privilegiado para estudiar la manera en que distintos discursos se entrelazan y configuran la conversación pública en Colombia." },
        { type: "paragraph", text: "En los próximos años, el proyecto integrará otros corpus textuales." }
      ]
    }
  },

  research: {
    items: [
      {
        id: "carolina-campuzano",
        title: "Carolina Campuzano Baena",
        description: "Estudiante del Doctorado en Artes y Humanidades y Magíster en Estudios Humanísticos por la Universidad EAFIT, comunicadora social-periodista de la Universidad Pontificia Bolivariana y docente en el área de comunicación y de Humanidades. Analiza el corpus Medellín en 100 palabras (2018–2025) desde las humanidades digitales para identificar espacios urbanos y afectos recurrentes mediante técnicas de cartografía narrativa.",
        date: "2025-11-01",
        link: "#",
        dynamic: false
      },
      {
        id: "karen-gomez",
        title: "Karen Melissa Gómez Montoya",
        description: "Estudiante de la Maestría en Ciencia de Datos y Analítica e ingeniera matemática de EAFIT. Investiga métodos de PLN y minería de texto para analizar corpus textual y caracterizar discursos relacionados con la ciencia en la esfera pública, a partir de columnas de opinión de periódicos colombianos.",
        date: "2025-11-01",
        link: "#",
        dynamic: false
      },
      {
        id: "dora-alzate",
        title: "Dora Cecilia Alzate Gallo",
        description: "Estudiante de la Maestría en Estudios Humanísticos de EAFIT, filóloga hispanista e ingeniera industrial. Su investigación caracteriza la incidencia del discurso literario en la esfera pública colombiana a partir de columnas de opinión de El Tiempo, El Espectador y Revista Semana (2018–2020).",
        date: "2025-11-01",
        link: "#",
        dynamic: false
      },
      {
        id: "daniela-lopez",
        title: "Daniela López Sánchez",
        description: "Estudiante del Doctorado en Artes y Humanidades, magíster en Estudios Humanísticos y psicóloga por la Universidad EAFIT. Analiza los usos de las ciencias sociales en columnas de opinión sobre el Sistema Integral de Verdad, Justicia, Reparación y No Repetición (SIVJRNR) combinando humanidades digitales y análisis del discurso.",
        date: "2025-11-01",
        link: "#",
        dynamic: false
      },
      {
        id: "sara-angel",
        title: "Sara Ángel Gómez",
        description: "Estudiante del Doctorado en Artes y Humanidades, magíster en Diseño de Materiales e ingeniera en diseño de producto por la Universidad EAFIT. Combina su formación técnica con la docencia y una sensibilidad creativa para comunicar ciencia mediante el arte y la visualización de información.",
        date: "2025-11-01",
        link: "#",
        dynamic: false
      }
    ]
  },

  fullResearch: [],

  academicParticipation: {
    events: [
      {
        title: "Seminario Internacional de Narrativas — Universidad EAFIT",
        date: "Noviembre 2025",
        description: "Encuentro académico centrado en los desafíos y posibilidades que enfrentan las humanidades en la era de los datos. Reunió a investigadores, docentes, estudiantes y profesionales para debatir sobre digitalización, preservación, minería de datos, análisis computacional y narrativas vinculadas a ecosistemas GLAM."
      },
      {
        title: "Maratón HD — Red Colombiana de Humanidades Digitales",
        date: "Septiembre 2025",
        description: "Espacio colaborativo e intensivo donde investigadores, docentes y estudiantes desarrollaron proyectos digitales en torno al patrimonio, los datos y la cultura. Su objetivo fue impulsar el trabajo interdisciplinario y fortalecer la comunidad de Humanidades Digitales en Colombia."
      },
      {
        title: "Global Classroom — King's College & EAFIT",
        date: "2025",
        description: "Mini-curso bilingüe con el propósito de fortalecer una red internacional de aprendizaje en Humanidades Digitales mediante sesiones con doctorandos y una investigadora del King's Digital Lab, quienes compartieron perspectivas metodológicas y temáticas en diálogo con docentes y estudiantes de EAFIT."
      }
    ]
  },

  extraLiteratura: { items: [] },
  extraCiencia: { items: [] },
  extraEsferaPublica: { items: [] },
  footer: { contact: "Proyecto Esfera Pública, Literatura y Ciencia — Universidad EAFIT", email: "hmanriqu@eafit.edu.co" }
}

/* ── API remota (Upstash via /api/storage) ── */
const API_BASE = "/api/storage"

async function readRemote(): Promise<ContentData> {
  try {
    const res = await fetch(`${API_BASE}?key=${STORAGE_KEY}`, { cache: "no-store" })
    if (!res.ok) throw new Error("fetch failed")
    const json = await res.json()
    if (json.value) return { ...DEFAULT_DATA, ...json.value } as ContentData
  } catch (e) {
    console.warn("[data-store] remote read failed, using localStorage:", e)
  }
  if (typeof window !== "undefined") {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) { try { return { ...DEFAULT_DATA, ...JSON.parse(raw) } } catch {} }
  }
  return DEFAULT_DATA
}

async function writeRemote(data: ContentData): Promise<boolean> {
  if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  try {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: STORAGE_KEY, value: data }),
    })
    return res.ok
  } catch (e) {
    console.error("[data-store] remote write failed:", e)
    return false
  }
}

/* ── helpers síncronos (compatibilidad con código existente) ── */
function readRaw(): ContentData {
  if (typeof window === "undefined") return DEFAULT_DATA
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? { ...DEFAULT_DATA, ...JSON.parse(raw) } : DEFAULT_DATA
}

function writeRaw(data: ContentData) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  writeRemote(data)
}

/* ── API pública (misma interfaz que el original) ── */
export function loadData(): ContentData { return readRaw() }
export async function loadDataAsync(): Promise<ContentData> { return readRemote() }
export function saveData(data: ContentData) { writeRaw(data) }
export async function saveDataAsync(data: ContentData): Promise<boolean> { return writeRemote(data) }
export function resetData() { writeRaw(DEFAULT_DATA) }

export function getSection<K extends keyof ContentData>(section: K): ContentData[K] { return readRaw()[section] }
export async function getSectionAsync<K extends keyof ContentData>(section: K): Promise<ContentData[K]> {
  const data = await readRemote(); return data[section]
}

export function saveSection<K extends keyof ContentData>(section: K, value: ContentData[K]) {
  const data = readRaw(); data[section] = value; writeRaw(data)
}
export async function saveSectionAsync<K extends keyof ContentData>(section: K, value: ContentData[K]): Promise<boolean> {
  const data = await readRemote(); data[section] = value; return writeRemote(data)
}

export function getGlobalSettings() { return readRaw().globalSettings || {} }
export function saveGlobalSettings(settings: AnyObject) {
  const data = readRaw(); data.globalSettings = { ...(data.globalSettings || {}), ...settings }; writeRaw(data)
}

export function addToSection<K extends keyof ContentData, SK extends keyof ContentData[K]>(section: K, subkey: SK, newItem: any) {
  const data = readRaw()
  const target = (data[section] as any)[subkey] as any[]
  if (!Array.isArray(target)) throw new Error("Target is not an array")
  target.push(newItem); writeRaw(data); return data
}

export function updateItemInSection<K extends keyof ContentData, SK extends keyof ContentData[K]>(section: K, subkey: SK, index: number, patch: any) {
  const data = readRaw()
  const target = (data[section] as any)[subkey] as any[]
  if (!Array.isArray(target)) throw new Error("Target is not an array")
  target[index] = { ...target[index], ...patch }; writeRaw(data); return data
}

export function deleteSection<K extends keyof ContentData>(section: K) {
  if (typeof window === "undefined") return
  const data = readRaw()
  ;(data as any)[section] = (DEFAULT_DATA as any)[section] ?? null; writeRaw(data)
}

export function saveHome(newHome: any) { saveSection("home", newHome) }

export function deleteFromList(key: string, index: number) {
  const data = readRaw() as any
  const list = data[key]; if (!Array.isArray(list)) return
  list.splice(index, 1); writeRaw(data); return data
}

export function updateSectionItem<K extends keyof ContentData>(section: K, subkey: string, value: any) {
  const data = readRaw() as any
  if (!data[section]) data[section] = {}
  ;(data[section] as any)[subkey] = value; writeRaw(data); return data
}