"use client"

import { useState, useEffect } from "react"
import { loadData } from "@/lib/data-store"

export default function WorkPage() {
  const [data, setData] = useState(loadData())

  useEffect(() => {
    const ref = () => setData(loadData())
    window.addEventListener("storage", ref)
    window.addEventListener("focus", ref)
    return () => {
      window.removeEventListener("storage", ref)
      window.removeEventListener("focus", ref)
    }
  }, [])

  const work = data.work
  const heroImage = work?.hero?.image || "/proyec2.jpg";
  const heroTitle = work?.hero?.title || "Nuestro Trabajo";


  return (
    <main className="min-h-screen font-body">

      {/* ✏ HERO */}
      <section className="relative w-full min-h-screen flex items-center justify-center text-center">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />

        <div className="relative z-10 px-6">
          <div className="bg-black/40 px-10 py-12 rounded-2xl border border-white/10 shadow-xl">
            <h1 className="text-5xl md:text-7xl font-title text-[#fff5d9] drop-shadow-lg">
              {heroTitle}
            </h1>
          </div>
        </div>
      </section>

      {/* ✏ CONTENIDO 1 */}
      <div className="w-full py-12">
        <div className="max-w-3xl mx-auto px-6 text-left space-y-5">
          {work.contenido?.map((block: any, i: number) => (
            <p key={i} className="text-lg text-[#01121A]/90 leading-relaxed">
              {block.text}
            </p>
          ))}
        </div>
      </div>

      {/* ✏ BLOQUE AMARILLO */}
      {work.amarillo && (
        <div className="w-full py-20 px-8 bg-[#ffeab0] text-center">
          <p className="text-lg font-title text-[#01121A]/90 leading-relaxed">
            {work.amarillo.text}
          </p>
        </div>
      )}

      {/* ✏ CONTENIDO 2 */}
      <div className="w-full py-20 px-8 max-w-6xl mx-auto space-y-5">
        {work.contenido2?.map((block: any, i: number) => {
          if (block.type === "paragraph")
            return (
              <p key={i} className="text-lg text-[#01121A]/90 leading-relaxed">
                {block.text}
              </p>
            )
          if (block.type === "list")
            return (
              <ul key={i} className="list-disc ml-5 space-y-2 text-lg text-[#01121A]/90">
                {block.items.map((item: string, j: number) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            )
        })}
      </div>

      {/* ✏ TEMAS PRINCIPALES */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-center text-4xl font-title font-bold text-[#01121A] mb-12">
          Temas Principales
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {work.temas?.map((t: any, i: number) => (
            <div
              key={i}
              className="group p-8 rounded-2xl bg-[#01252c] border border-[#01252c]/40 shadow-xl hover:-translate-y-2 transition"
            >
              <h3 className="text-2xl font-title text-[#aa5806] mb-4">{t.title}</h3>
              <p className="text-[#E8D7A4] mb-6">{t.text}</p>
              {t.link && (
                <a
                  href={t.link}
                  className="inline-block px-5 py-2 bg-[#aa5806] text-white rounded-lg hover:bg-[#01252c]"
                >
                  Leer más
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ✏ METODOLOGÍA */}
      <section className="py-20 px-8 text-center">
        <h2 className="text-4xl font-title font-bold text-[#01121A] mb-6">
          {work.metodologia?.title}
        </h2>
      </section>

      {/* ✏ TEXTO METODOLOGÍA */}
      <div className="max-w-6xl mx-auto px-8 space-y-5">
        {work.metodologia?.contenido?.map((p: any, i: number) => (
          <p key={i} className="text-lg text-[#01121A]/90 leading-relaxed">{p.text}</p>
        ))}
      </div>

      {/* ✏ PROCESO */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-center text-3xl font-title font-bold text-[#01121A] mb-16">Proceso</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {work.metodologia?.proceso?.map((p: any, i: number) => (
            <div key={i} className="bg-[#26201F] p-8 rounded-2xl border border-[#aa5806]/40 shadow-xl">
              <p className="text-[#aa5806] text-xl mb-2 font-bold">{p.num}</p>
              <h3 className="text-2xl font-title text-[#aa5806] mb-4">{p.title}</h3>
              <p className="text-[#E8D7A4]">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ✏ Corpus */}
      {work.metodologia && Array.isArray(work.metodologia.corpus) && work.metodologia.corpus.length > 0 && (
        <>
          <section className="py-20 px-8 bg-[#ffeab0] text-center">
            <h2 className="text-4xl font-title font-bold text-[#01121A] mb-6">
              {work.metodologia.corpusTitle}
            </h2>
          </section>

          <div className="max-w-6xl mx-auto px-8 space-y-5">
            {work.metodologia.corpus?.map((p: any, i: number) => (
              <p key={i} className="text-lg text-[#01121A]/90 leading-relaxed">{p.text}</p>
            ))}
          </div>
        </>
      )}
    </main>
  )
}
