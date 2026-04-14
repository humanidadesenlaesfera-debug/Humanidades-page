"use client"

import { useEffect, useState } from "react"
import { useAdmin } from "@/context/AdminContext"
import { loadDataAsync } from "@/lib/data-store"

export default function ResearchSection() {
  const { isAdmin } = useAdmin()
  const [items, setItems] = useState<any[]>([])

  useEffect(() => {
    loadDataAsync().then((data) => {
      setItems(data.research?.items || [])
    })
  }, [])

  return (
    <main className="min-h-screen w-full bg-[#f7f4ef] font-body">

      {/* HERO */}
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
        <div className="relative z-10 px-6">
          <div className="bg-gray/40 md:bg-gray/30 backdrop-blur-md px-6 md:px-10 py-8 md:py-12 rounded-2xl max-w-3xl mx-auto border border-white/10 shadow-xl">
            <h1 className="text-4xl md:text-7xl font-title text-[#fff5d9] drop-shadow-lg">
              Investigaciones
            </h1>
          </div>
        </div>
      </section>

      {/* LISTA */}
      <section className="max-w-4xl mx-auto py-16 px-6 space-y-6">
        {items.length === 0 ? (
          <p className="text-center text-gray-500">No hay investigaciones registradas.</p>
        ) : (
          items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-[#aa5806]/20 shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              {/* Franja superior de acento */}
              <div className="h-1 w-full bg-[#aa5806]" />

              <div className="p-8">
                {/* Número + Nombre */}
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-[#aa5806] font-title text-2xl font-bold leading-none mt-1 shrink-0">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <h2 className="text-2xl md:text-3xl font-title text-[#01121A] font-bold leading-snug">
                    {item.title}
                  </h2>
                </div>

                {/* Descripción */}
                <p className="font-body text-[#01121A]/80 leading-relaxed whitespace-pre-line pl-10">
                  {item.description}
                </p>

                {/* Fecha si existe */}
                {item.date && (
                  <p className="mt-4 pl-10 text-sm text-[#aa5806]/70 font-body">
                    {item.date}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </section>

      {/* Aviso para el admin */}
      {isAdmin && (
        <div className="max-w-6xl mx-auto px-6 pb-10">
          <p className="text-sm text-center text-gray-400">
            Para agregar o eliminar investigaciones, ve al{" "}
            <a href="/admin" className="text-[#aa5806] underline font-medium">
              Panel de Administración
            </a>
            .
          </p>
        </div>
      )}
    </main>
  )
}