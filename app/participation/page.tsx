"use client"

import { useState, useEffect } from "react"
import { useAdmin } from "@/context/AdminContext"
import { loadDataAsync } from "@/lib/data-store"

export default function ParticipacionesPage() {
  const { isAdmin } = useAdmin()
  const [events, setEvents] = useState<any[]>([])

  useEffect(() => {
    loadDataAsync().then((data) => {
      setEvents(data.academicParticipation?.events || [])
    })
  }, [])

  return (
    <main className="bg-[#f7f4ef] min-h-screen">

      {/* HERO */}
      <section className="flex items-center justify-center min-h-[40vh] bg-[#26201F] text-white relative">
        <div className="text-center px-6">
          <h1 className="text-4xl md:text-7xl font-title text-[#fff5d9] drop-shadow-lg">
            Participaciones
          </h1>
        </div>
      </section>

      {/* LISTA DE PARTICIPACIONES */}
      <section className="py-20 px-6 max-w-4xl mx-auto space-y-10">
        {events.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">No hay participaciones registradas.</p>
        ) : (
          events.map((event, index) => (
            <div
              key={index}
              className="relative p-8 bg-white rounded-2xl shadow-lg border border-[#aa5806]/30 hover:shadow-xl transition"
            >
              <h2 className="text-3xl font-title text-[#01252c]">
                {event.title}
              </h2>

              {event.date && (
                <p className="text-[#aa5806] mt-1 font-semibold">{event.date}</p>
              )}

              <p className="mt-4 text-lg leading-relaxed text-[#01121A]/90">
                {event.description}
              </p>

              {event.image && (
                <img
                  src={event.image}
                  alt={event.title}
                  className="mt-4 rounded-lg shadow-md w-full object-cover"
                />
              )}
            </div>
          ))
        )}
      </section>

      {/* Aviso para el admin */}
      {isAdmin && (
        <div className="max-w-4xl mx-auto px-6 pb-10">
          <p className="text-sm text-center text-gray-400">
            Para agregar o eliminar participaciones, ve al{" "}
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