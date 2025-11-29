// This allows all components to access and update content without touching code

export interface ContentData {
  hero: {
    title: string
    subtitle: string
    videoUrl: string
  
  }
  aboutUs: {
      title: string
    description: string
    image?: string
    video?: string
    extraBlocks: {
      title: string
      text: string
      image?: string
      video?: string
    }[]
  }
  work: {
    context: string
    mainTopics: Topic[]
    methodology: string
  }
  research: {
    items: ResearchItem[]
  }
  academicParticipation: {
   events: TeamParticipation[]
  
  }

  fullResearch: {
    person: {
      name: string
      role: string
      bio: string
      image: string
    },
    project: {
      title: string
      description: string
      date: string
      pdf?: string
      gallery: string[]
    }
  }[]
 

extraAboutUsBlocks: {
  blocks: {
    id: string
    title: string
    text: string
    image?: string
    video?: string
  }[]
}


extraCiencia: {
  items: {
    id: string
    title: string
    text: string
    image?: string
  }[]
}

extraLiteratura: {
  items: {
    id: string
    title: string
    text: string
  }[]
}

extraEsferaPublica: {
  items: {
    id: string
    title: string
    text: string
  }[]
}

}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image?: string
}

export interface Ally {
  id: string
  name: string
  description: string
  logo?: string
}

export interface Topic {
  id: string
  title: string
  description: string
}

export interface ResearchItem {
  id: string
  title: string
  description: string
  date: string
  link?: string
  dynamic?: boolean
}
export interface TeamParticipation {
  title: string
  date: string
  description: string
}

const STORAGE_KEY = "scalable-marketing-content"

const DEFAULT_DATA: ContentData = {
  hero: {
    title: "Arte, ciencia y tecnología en la esfera pública",
    subtitle: "El aporte de las Humanidades Digitales al análisis de los discursos en la esfera pública en Colombia",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",

  },
  aboutUs: {
      title: "Sobre Nosotros",
    description: "Información general sobre el proyecto.",
    image: "",
    video: "",
    extraBlocks: []
  
  },
  work: {
    context: "Nuestro trabajo se centra en resolver problemas académicos complejos mediante metodología rigurosa.",
    mainTopics: [
      {
        id: "1",
        title: "Tema 1: Investigación Primaria",
        description: "Recolección de datos y análisis fundamental",
      },
      {
        id: "2",
        title: "Tema 2: Síntesis de Resultados",
        description: "Integración de hallazgos y formulación de conclusiones",
      },
    ],
    methodology: "Utilizamos metodología mixta: cuantitativa y cualitativa para garantizar rigor científico.",
  },
  research: {
    items: [
      {
        id: "1",
        title: "Investigación 1: Estado del Arte",
        description: "Análisis comprehensivo de literatura relevante",
        date: "2024-01-15",
        link: "#",
      },
      {
        id: "2",
        title: "Investigación 2: Hallazgos Preliminares",
        description: "Resultados iniciales del proyecto de investigación",
        date: "2024-03-20",
        link: "#",
      },
    ],
  },
 academicParticipation:{
   events: [
   
    {
    
    title: "Seminario Internacional de Narrativas",
    date: "noviembre 2025",
    description:
      "El Seminario Internacional de Narrativas de la Universidad EAFIT es un encuentro académico que en su edición 2025 se centró en los desafíos y posibilidades que enfrentan las humanidades en la era de los datos. Esta edición reúne a investigadores, docentes, estudiantes y profesionales para debatir sobre digitalización, preservación, minería de datos, análisis computacional y narrativas vinculadas a ecosistemas GLAM."
  },

    {
    
    title: "Maratón HD",
    date: "septiembre 2025",
    description:
      "La Maratón de HD de la Red Colombiana de Humanidades Digitales es un espacio colaborativo e intensivo donde investigadores, docentes y estudiantes desarrollan proyectos digitales en torno al patrimonio, los datos y la cultura. Su objetivo es impulsar el trabajo interdisciplinario y fortalecer la comunidad de Humanidades Digitales en Colombia."
  },

    {
    
    title: "Global Classroom King’s College & EAFIT",
    date: "",
    description:
      "Los participantes del proyecto asistieron al Global Classroom King’s College, un mini-curso bilingüe con el propósito de fortalecer una red internacional de aprendizaje en Humanidades Digitales mediante sesiones con doctorandos y una investigadora del King’s Digital Lab, quienes compartieron perspectivas metodológicas y temáticas en diálogo con docentes y estudiantes de EAFIT."
  },
    ],
  },
fullResearch: [],
extraAboutUsBlocks: { blocks: [] },
extraCiencia: { items: [] },
extraLiteratura: { items: [] },
extraEsferaPublica: { items: [] },


}
  
 
  


export function loadData(): ContentData {
  if (typeof window === "undefined") return DEFAULT_DATA

  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : DEFAULT_DATA
}

export function saveData(data: ContentData): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function resetData(): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA))
}

export function updateSection<K extends keyof ContentData>(section: K, updates: Partial<ContentData[K]>): ContentData {
  const data = loadData()
  data[section] = { ...data[section], ...updates }
  saveData(data)
  return data
}

export function getSection<K extends keyof ContentData>(section: K): ContentData[K] {
  const data = loadData()
  return data[section]
}


export function saveSection<K extends keyof ContentData>(section: K, value: ContentData[K]) {
  const data = loadData()
  data[section] = value
  saveData(data)
}

// 🟧 AGREGA ELEMENTO A UNA SUB-SECCIÓN (como research.items)
export function addToSection<K extends keyof ContentData>(
  section: K,
  subkey: keyof ContentData[K],
  newItem: any
): ContentData {
  const data = loadData();

  const target = data[section][subkey];

  if (!Array.isArray(target)) {
    throw new Error(`La sub-sección ${String(section)}.${String(subkey)} no es una lista.`);
  }

  target.push(newItem);
  saveData(data);

  return data;
}

// 🗑 ELIMINAR ELEMENTO DE UNA LISTA (fullResearch, extraCiencia, etc.)
export function deleteFromList<K extends keyof ContentData>(
  section: K,
  index: number
): ContentData {
  const data = loadData();

  const target = data[section];

  if (!Array.isArray(target)) {
    throw new Error(`La sección ${String(section)} no es una lista, no se puede eliminar.`);
  }

  target.splice(index, 1);
  saveData(data);

  return data;
}






