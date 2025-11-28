"use client"

import { loadData } from "@/lib/data-store"
import { useEffect, useState } from "react"

export function InicioSection() {
  const [data, setData] = useState(loadData())

  useEffect(() => {
    const handleStorageChange = () => setData(loadData())
    window.addEventListener("storage", handleStorageChange)
    window.addEventListener("focus", handleStorageChange)
    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("focus", handleStorageChange)
    }
  }, [])

  const hero = data.hero

  return (
    <>
      {/* Sección 1 — Hero con imagen de fondo */}
      <section
        id="inicio"
        className="relative w-full min-h-screen flex items-center justify-center text-center"
      >
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url('/proyec2.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />

        {/* Contenido con overlay */}
<div className="relative z-10 px-6">
  <div className="
    bg-black/40 
    md:bg-black/30
    backdrop-blur-md 
    px-6 md:px-10 
    py-8 md:py-12 
    rounded-2xl 
    max-w-3xl 
    mx-auto
    border border-white/10 
    shadow-xl
  ">
    <h1 className="text-4xl md:text-5xl font-title text-[#fff5d9] drop-shadow-lg">
      {hero.title}
    </h1>

    <p className="text-lg md:text-xl text-[#fff5d9]/90 mt-6 font-body">
      {hero.subtitle}
    </p>
  </div>
</div>
      </section>

      {/* Sección 2 — Texto debajo */}
      <section className="py-20 px-6 text-left max-w-4xl mx-auto">
        <p className="text-lg leading-relaxed font-body">
            Este proyecto interdisciplinario de la Universidad EAFIT estudia cómo los discursos literarios, 
            científicos y tecnológicos circulan en la esfera pública colombiana y cómo influyen en la definición 
            de aquello que la sociedad considera aceptable, relevante o legítimo. Al mismo tiempo, analiza de qué 
            manera la esfera pública transforma estos discursos, condicionando sus formas de argumentación, sus usos y 
            sus significados en contextos contemporáneos.
        </p>
      </section>

      {/* ⭐ Sección 3 — Tarjetas dinámicas */}
<section className="py-20 px-6 max-w-5xl mx-auto">
  <div className="grid md:grid-cols-2 gap-10">
    
    {/* Tarjeta 1 */}
    <div className="group p-8 rounded-2xl border-2 border-[#fff5d9] bg-[#E8D7A4]/40 backdrop-blur-md shadow-xl transition-transform duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-[#aa5806]">
      <h3 className="text-2xl font-title font-black text-[#aa5806] mb-4 group-hover:text-[#01353f] transition-colors duration-300">
        Enfoque
      </h3>
      <p className="text-[#01121A] dark:text-gray-200 font-body leading-relaxed">
        Para abordar estas preguntas, el equipo integra metodologías de las Humanidades Digitales, 
        como el procesamiento de lenguaje natural, la minería de textos, la construcción de corpus y la 
        visualización de datos, con enfoques clásicos de análisis literario, lingüístico, filosófico y hermenéutico. 
        Esta articulación permite examinar patrones, tensiones e interacciones discursivas a gran escala, revelando 
        dinámicas que los análisis tradicionales no alcanzan a capturar.
      </p>
    </div>

    {/* Tarjeta 2 */}
    <div className="group p-8 rounded-2xl border-2 border-[#fff5d9]/50 bg-[#E8D7A4]/40 backdrop-blur-md shadow-xl transition-transform duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-[#01353f]">
      <h3 className="text-2xl font-title font-black text-[#01353f] mb-4 group-hover:text-[#aa5806] transition-colors duration-300">
        Objetivos
      </h3>
      <p className="text-[#01121A] dark:text-gray-200 font-body leading-relaxed">
         El proyecto reúne investigadores y estudiantes de diversas escuelas académicas, semilleros y programas
        de formación de pregrado, maestría y doctorado. 
      </p>

      <ul className="list-disc list-inside space-y-2 text-[#01121A] dark:text-gray-200 font-body">
        <li>Avanzar en la comprensión de cómo literatura. </li>
        <li>Ciencia y tecnología participan en la configuración de la vida pública en Colombia.</li>
        <li>Fortalecer las capacidades institucionales en análisis digital. </li>
        <li>Preservación de archivos y trabajo interdisciplinario.</li>
      </ul>

      <p className="text-[#01121A] dark:text-gray-200 font-body mt-4">
        Con ello, EAFIT consolida una red de saberes capaz de proyectar nuevas investigaciones y contribuir 
        a la reflexión pública desde las Humanidades Digitales.
      </p>
      
    </div>

  </div>
</section>

          {/* 🔶 Temas principales (3 tarjetas horizontales) */}
      <section className="py-20 px-6 bg-[#01252c] text-white">
        <h2 className="text-center text-4xl font-title font-bold mb-12">Temas Principales</h2>

        <div className="max-w-5xl mx-auto space-y-6">

          <div className="p-6 rounded-xl bg-[#01121A] border border-[#aa5806]/40 shadow-lg hover:scale-[1.02] transition cursor-pointer">
            <h3 className="text-2xl font-title text-[#aa5806]">Esfera Pública</h3>
        
          </div>

          <div className="p-6 rounded-xl bg-[#01121A] border border-[#aa5806]/40 shadow-lg hover:scale-[1.02] transition cursor-pointer">
            <h3 className="text-2xl font-title text-[#aa5806]">Literatura</h3>
      
          </div>

          <div className="p-6 rounded-xl bg-[#01121A] border border-[#aa5806]/40 shadow-lg hover:scale-[1.02] transition cursor-pointer">
            <h3 className="text-2xl font-title text-[#aa5806]">Ciencia</h3>
         
          </div>

        </div>
      </section>

      {/* 🔥 CTA */}
      <section className="py-24 bg-[#aa5806] text-white text-center">
        <h2 className="text-4xl font-title mb-6">Explora nuestro trabajo</h2>
        <a
          href="/work"
          className="px-10 py-4 bg-white text-[#01121A] rounded-xl font-body font-semibold text-lg transition hover:bg-gray-200"
        >
          Ver Metodología
        </a>
      </section>

      
    </>
    
  )
}
