"use client"

import { getSection } from "@/lib/data-store"
import EditToggle from "@/components/admin/admin-toggle"
import ParticipationAddForm from "@/components/admin/editors/participation-editor"

export default function ParticipacionesPage() {

  // 🔥 Ahora solo usamos UNA fuente de datos correcta:
  const section = getSection("academicParticipation")
  const events = section.events || []

  return (
    <main className="bg-[#f7f4ef] min-h-screen">

      {/* HERO */}
      <section className="flex items-center justify-center min-h-[40vh] bg-[#26201F] text-white">
        <div className="text-center px-6">
          <h1 className="text-4xl md:text-7xl font-title text-[#fff5d9] drop-shadow-lg">
            Participaciones
          </h1>
        </div>
      </section>

      {/* LISTA DE PARTICIPACIONES */}
      <section className="py-20 px-6 max-w-4xl mx-auto space-y-10">
        {events.map((event, index) => (
          <div
            key={index}
            className="p-8 bg-white rounded-2xl shadow-lg border border-[#aa5806]/30 hover:shadow-xl transition"
          >
            <h2 className="text-3xl font-title text-[#01252c]">
              {event.title}
            </h2>

            {event.date && (
              <p className="text-[#aa5806] mt-1 font-semibold">
                {event.date}
              </p>
            )}

            <p className="mt-4 text-lg leading-relaxed text-[#01121A]/90">
              {event.description}
            </p>
          </div>
        ))}
      </section>

      {/* EDITOR SOLO PARA ADMIN */}
      <EditToggle>
        <ParticipationAddForm />
      </EditToggle>

    </main>
  )
}
