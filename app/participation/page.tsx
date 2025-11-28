"use client"
import { getSection } from "@/lib/data-store"
import EditToggle from "@/components/admin/admin-toggle"
import ParticipationAddForm from "@/components/admin/editors/participation-editor"

import { loadData } from "@/lib/data-store"
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react"

export default function ParticipacionesPage() {
  const extra = getSection("extraParticipation")

  const data = loadData()
  const events = Array.isArray(data.academicParticipation)
    ? data.academicParticipation
    : (data.academicParticipation as any)?.events ?? []
  
  return (
    <main className="bg-[#f7f4ef] min-h-screen">

      {/* HERO ELEGANTE */}
      <section className="flex items-center justify-center min-h-[40vh] bg-[#26201F] text-white">
        <div className="text-center px-6">
          <h1 className="text-4xl md:text-7xl font-title text-[#fff5d9] drop-shadow-lg">Participaciones</h1>
        </div>
      </section>

      <section className="py-20 px-6 max-w-4xl mx-auto space-y-10">
        {(() => {
          interface AcademicEvent {
            id: Key
            title: string
            date: string
            description?: string
          }

          return (events as AcademicEvent[]).map((event) => (
            <div
              key={event.id}
              className="p-8 bg-white rounded-2xl shadow-lg border border-[#aa5806]/30 hover:shadow-xl transition"
            >
              <h2 className="text-3xl font-title text-[#01252c]">
                {event.title}
              </h2>

              <p className="text-[#aa5806] mt-1 font-semibold">
                {event.date}
              </p>

              <p className="mt-4 text-lg leading-relaxed text-[#01121A]/90">
                {event.description}
              </p>
            </div>
          ))
        })()}
      </section>
      {extra.events.length > 0 && (
  <section className="max-w-6xl mx-auto py-20 px-6">
    
    <h2 className="text-4xl font-title text-[#01252c] mb-10">
      Nuevas Participaciones
    </h2>

    <div className="grid grid-cols-1 gap-10">
      {extra.events.map((ev: any) => (
        <div 
          key={ev.id} 
          className="bg-white shadow-xl rounded-2xl p-8 border border-[#aa5806]/40"
        >
          <h3 className="text-2xl font-title text-[#01121A] mb-3">
            {ev.title}
          </h3>

          {ev.date && (
            <p className="text-sm text-[#01252c]/70 mb-4">{ev.date}</p>
          )}

          <p className="text-lg text-[#01121A]/90 leading-relaxed">
            {ev.description}
          </p>
        </div>
      ))}
    </div>
  </section>
)}
      <EditToggle>
      <ParticipationAddForm />
      </EditToggle>
    </main>

  )
}
