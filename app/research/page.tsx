"use client"
import { useAdmin } from "@/context/AdminContext";
import { useEffect, useState } from "react";
import EditToggle from "@/components/admin/admin-toggle"
import ResearchAddForm from "@/components/admin/editors/research-editor"
import { deleteFromList } from "@/lib/data-store";
import { loadData } from "@/lib/data-store"

export default function ResearchSection() {
   // 🔽 CARGAR CONTENIDO QUE AGREGA EL ADMIN
   const { isAdmin } = useAdmin();
  const [dynamicItems, setDynamicItems] = useState<any[]>([])

  // 🔥 Cargar localStorage SOLO en el cliente
  useEffect(() => {
    const data = loadData()
    setDynamicItems(data.fullResearch || [])
  }, [])

  return (
    <main className="min-h-screen w-full bg-[#f7f4ef] font-body">

      <section className="relative w-full min-h-screen flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-[#aa5806] md:bg-transparent z-10"></div>

    <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url('/investigacion.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />
       {/* Contenido con overlay */}
<div className="relative z-10 px-6">
  <div className="
    bg-gray/40
    md:bg-gray/30
    backdrop-blur-md 
    px-6 md:px-10 
    py-8 md:py-12 
    rounded-2xl 
    max-w-3xl 
    mx-auto
    border border-white/10 
    shadow-xl
  ">
    <h1 className="text-4xl md:text-7xl font-title text-[#fff5d9] drop-shadow-lg">
      Investigaciones
    </h1>


  </div>
</div>
    
      </section>

      {/* 🔶 SECCIÓN RESPONSABLE + DESCRIPCIÓN */}
      <section className="max-w-6xl mx-auto py-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* IZQUIERDA: TARJETA DEL RESPONSABLE */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-[#aa5806]/40">

          {/* NOMBRE */}
          <h2 className="text-3xl font-title text-[#01121A] text-center font-bold">
            Carolina Campuzano Baena
          </h2>

          {/* CARGO */}
          <p className="text-center text-[#01252c]/70 mt-2 font-medium">
            Estudiante del Doctorado en Artes y Humanidades y Magíster en Estudios Humanísticos por parte de la Universidad EAFIT
          </p>

          <div className="w-full h-[2px] bg-[#aa5806] my-6 opacity-60"></div>

          {/* CONTACTO */}
          <p className="text-left font-body text-[#01121A]/90 leading-relaxed">
            Comunicadora social-periodista de la Universidad Pontificia Bolivariana y docente en el área de comunicación y de Humanidades. Su labor articula la comunicación, la educación y las humanidades para comprender cómo el conocimiento circula y transforma lo social.
          </p>

        </div>

        {/* DERECHA: DESCRIPCIÓN DEL PROYECTO */}
        <div className="text-left">

          <h3 className="text-3xl font-title text-[#01252c] mb-6">
            Sobre el Proyecto
          </h3>

          <p className="text-lg text-[#01121A]/90 leading-relaxed mb-6">
           Su propuesta consiste analizar el corpus Medellín en 100 palabras (2018–2025) desde las humanidades digitales para identificar los espacios urbanos y afectos más recurrentes en los relatos de este concurso de la Caja de Compensación Familiar de Antioquia (Comfama) en colaboración con el Metro de Medellín y respaldada por la Fundación Plagio de Chile.
          </p>

          <p className="text-lg text-[#01121A]/90 leading-relaxed mb-6">
            Busca visualizar patrones espaciales y emocionales en la representación literaria de la ciudad mediante técnicas digitales de análisis y cartografía narrativa. Estos hallazgos se complementarán con prácticas de investigación-creación, como derivas urbanas y ejercicios de correspondencia, para contrastar los datos con experiencias situadas en la ciudad.
          </p>
        </div>

        {/* IZQUIERDA: TARJETA DEL RESPONSABLE */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-[#aa5806]/40">

          {/* NOMBRE */}
          <h2 className="text-3xl font-title text-[#01121A] text-center font-bold">
            Karen Melissa Gómez Montoya
          </h2>

          {/* CARGO */}
          <p className="text-center text-[#01252c]/70 mt-2 font-medium">
Estudiante de la Maestría en Ciencia de Datos y Analítica e ingeniera matemática de EAFIT          
          </p>

          <div className="w-full h-[2px] bg-[#aa5806] my-6 opacity-60"></div>

          {/* CONTACTO */}
          <p className="text-left font-body text-[#01121A]/90 leading-relaxed">
Cuenta con experiencia en análisis de datos y en métodos de procesamiento de lenguaje natural. Sus intereses de investigación se enfocan en el desarrollo de técnicas de PLN y estrategias de minería de texto para apoyar el análisis avanzado de textos.          
          </p>

        </div>

        {/* DERECHA: DESCRIPCIÓN DEL PROYECTO */}
        <div className="text-left">

          <h3 className="text-3xl font-title text-[#01252c] mb-6">
            Sobre el Proyecto
          </h3>

          <p className="text-lg text-[#01121A]/90 leading-relaxed mb-6">
            Actualmente investiga métodos de procesamiento del lenguaje natural y minería de texto para analizar corpus textual y apoyar el análisis del discurso. En este momento trabaja en la caracterización de discursos relacionados con la ciencia en la esfera pública, a partir de un corpus de columnas de opinión de periódicos colombianos.          
          </p>

        <span className="font-semibold mb-2 block font-title">Artículos</span>
            <ul className="list-disc list-inside text-lg text-[#01121A]/90 leading-relaxed mb-6">
            <li>Suárez-Sierra, B.M., Gómez-Montoya, K.M. & Taimal, C.A. Pollutants exceedances modeling using non-homogeneous poisson processes: a case study for Medellín and Bogotá, 2018-2020.</li>
            <li>Air Qual Atmos Health 18, 2385–2404 (2025).</li>
            <li>https://doi.org/10.1007/s11869-025-01762-z</li>
            </ul>

        <span className="font-semibold mb-2 block font-title">Ponencias</span>
            <p className="text-lg text-[#01121A]/90 leading-relaxed mb-6">
            “Ciencia en la esfera pública de Colombia: Análisis del discurso en columnas de opinión con metodologías de humanidades digitales” - XVI CLATSE – Congreso Latinoamericano de Sociedades de Estadística, Ecuador, 2025.
            </p>
        </div>

                {/* IZQUIERDA: TARJETA DEL RESPONSABLE */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-[#aa5806]/40">

          {/* NOMBRE */}
          <h2 className="text-3xl font-title text-[#01121A] text-center font-bold">
            Dora Cecilia Alzate Gallo
          </h2>

          {/* CARGO */}
          <p className="text-center text-[#01252c]/70 mt-2 font-medium">
Estudiante de la Maestría en Estudios Humanísticos de la Escuela de Artes y Humanidades de EAFIT          
          </p>

          <div className="w-full h-[2px] bg-[#aa5806] my-6 opacity-60"></div>

          {/* CONTACTO */}
          <p className="text-left font-body text-[#01121A]/90 leading-relaxed">
filóloga hispanista e ingeniera industrial de la Universidad de Antioquia. Ha sido docente de cátedra para el curso de Lectura Crítica en la Universidad de Antioquia y tallerista en el club de Lectura de Hojas de Hierba.          
          </p>

            <p className="text-left font-body text-[#01121A]/90 leading-relaxed">
Cuenta además con experiencia en gestión de proyectos, en el ámbito editorial como pasante en Dejusticia y correctora de estilo para la Universidad de Medellín. Sus intereses de investigación se centran en el análisis del discurso, la lingüística de corpus, la literatura, las humanidades digitales y el estudio de la violencia contra las mujeres.          
          </p>

        </div>

        {/* DERECHA: DESCRIPCIÓN DEL PROYECTO */}
        <div className="text-left">

          <h3 className="text-3xl font-title text-[#01252c] mb-6">
            Sobre el Proyecto
          </h3>

          <p className="text-lg text-[#01121A]/90 leading-relaxed mb-6">
Como asistente de investigación, su labor se enfoca en caracterizar la incidencia del discurso literario en la esfera pública colombiana y en analizar cómo dicha esfera influye en las dinámicas de producción y recepción del discurso literario. Para ello,

se ha recopilado un corpus de columnas de opinión de medios tradicionales —El Tiempo, El Espectador y Revista Semana— entre 2018 y 2020. El estudio combina un primer nivel de análisis sobre la presencia de títulos de obras, autores, personajes y lugares literarios en el corpus con una segunda etapa que busca responder a la pregunta: ¿qué funciones o usos literarios le atribuye la esfera pública a la literatura?          
          </p>

        <span className="font-semibold mb-2 block font-title">Ponencias</span>
            <ul className="list-disc list-inside text-lg text-[#01121A]/90 leading-relaxed mb-6">
            <li>Análisis crítico del discurso de testimonios de violencias basadas en género publicados en el medio periodístico Volcánicas – XV Congreso Internacional de la ALED (2023).</li>
            <li>Literatura y esfera pública: menciones literarias en columnas de opinión de El Espectador, El Tiempo y Semana (2018–2020) – IX Seminario Internacional de Narrativas (2025).</li>
            </ul>
        </div>

        
        
         {/* IZQUIERDA: TARJETA DEL RESPONSABLE */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-[#aa5806]/40">

          {/* NOMBRE */}
          <h2 className="text-3xl font-title text-[#01121A] text-center font-bold">
            Daniela López Sánchez
          </h2>

          {/* CARGO */}
          <p className="text-center text-[#01252c]/70 mt-2 font-medium">
Estudiante del Doctorado en Artes y Humanidades, magíster en Estudios Humanísticos y psicóloga por la Universidad EAFIT          
          </p>

          <div className="w-full h-[2px] bg-[#aa5806] my-6 opacity-60"></div>

          {/* CONTACTO */}
          <p className="text-left font-body text-[#01121A]/90 leading-relaxed">
Desarrolla investigación cualitativa centrada en los discursos de la memoria y la reparación. Su trabajo combina análisis del discurso, inspirado en modelos sociocognitivos, con reflexiones éticas y políticas para abordar la reconciliación social.          
          </p>

        </div>

        {/* DERECHA: DESCRIPCIÓN DEL PROYECTO */}
        <div className="text-left">

          <h3 className="text-3xl font-title text-[#01252c] mb-6">
            Sobre el Proyecto
          </h3>

          <p className="text-lg text-[#01121A]/90 leading-relaxed mb-6">
Su propuesta consiste en analizar los usos de las ciencias sociales en columnas de opinión que abordan el Sistema Integral de Verdad, Justicia, Reparación y No Repetición (SIVJRNR), para comprender su papel en la construcción de la esfera pública en Colombia.
          </p>

         <p className="text-lg text-[#01121A]/90 leading-relaxed mb-6">
El desarrollo metodológico combinará herramientas de las humanidades digitales —como minería de datos, análisis asistido por software y visualización de información— con enfoques propios del análisis del discurso. Esta integración permitirá identificar y examinar los elementos discursivos mediante los cuales se movilizan conceptos y lenguajes de las ciencias sociales en el debate público alrededor de la justicia transicional en Colombia.          
          </p>
        </div>

      </section>
{/* ⭐⭐ CONTENIDO DINÁMICO ABAJO ⭐⭐ */}
<section className="max-w-6xl mx-auto py-8 px-6 space-y-8">

  
  {dynamicItems.map((item, index) => (
    <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-16">

      {/* 🟧 IZQUIERDA: TARJETA DEL INVESTIGADOR */}
      <div className="bg-white shadow-xl rounded-2xl p-8 border border-[#aa5806]/40">
        <h2 className="text-3xl font-title text-[#01121A] text-center font-bold">
          {item.person.name}
        </h2>

        <p className="text-center text-[#01252c]/70 mt-2 font-medium">
          {item.person.role}
        </p>

        <div className="w-full h-[2px] bg-[#aa5806] my-6 opacity-60"></div>

        <p className="text-left font-body text-[#01121A]/90 leading-relaxed whitespace-pre-line">
          {item.person.bio}
        </p>

        {item.person.image && (
          <img
            src={item.person.image}
            alt="Foto investigador"
            className="mt-4 rounded-xl w-full object-cover shadow-md"
          />
        )}
      </div>

      {/* 🟧 DERECHA: INFORMACIÓN DEL PROYECTO */}
      <div className="text-left">
        <h3 className="text-3xl font-title text-[#01252c] mb-6">
          {item.project.title}
        </h3>

        <p className="text-lg text-[#01121A]/90 leading-relaxed mb-6 whitespace-pre-line">
          {item.project.description}
        </p>

        {item.project.date && (
          <p className="text-lg text-[#01121A]/90 leading-relaxed mb-6 whitespace-pre-line">
            {item.project.date}
          </p>
        )}

        {item.project.gallery?.length > 0 && (
          <>
            <span className="font-semibold mb-2 block font-title">Artículos & Ponencias</span>

            <ul className="list-disc list-inside text-lg text-[#01121A]/90 leading-relaxed mb-6">
              {item.project.gallery.map((entry: string, i: number) => (
                <li key={i}>{entry}</li>
              ))}
            </ul>

            <button
  onClick={() => {
    deleteFromList("fullResearch", index);
    window.location.reload(); // refrescar la página para ver el cambio
  }}
  className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
>
  Eliminar Investigación
</button>

          </>
        )}
      </div>

    </div>
  ))}

</section>


     

  <EditToggle>
  <ResearchAddForm />
</EditToggle>

    </main>
  )
}
