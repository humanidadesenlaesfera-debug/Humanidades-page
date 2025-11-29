"use client"

import { useState } from "react"
import { getSection, saveSection } from "@/lib/data-store"

export default function ParticipationEditor() {

  // 🟣 Cargar participaciones existentes
  const existingSection = getSection("academicParticipation")
  const existing = existingSection?.events || []

  const [title, setTitle] = useState("")
  const [date, setDate] = useState("")
  const [description, setDescription] = useState("")
  const [success, setSuccess] = useState(false)

  // 🟢 Guardar nueva participación
  function save() {
    const newEvent = {
      title,
      date,
      description,
    }

    const updated = [...existing, newEvent]

    saveSection("academicParticipation", { events: updated })

    setTitle("")
    setDate("")
    setDescription("")

    setSuccess(true)
    setTimeout(() => setSuccess(false), 2000)
  }


  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-300">

      <h2 className="text-3xl font-title text-[#01252c] mb-6">
        Agregar Participación Académica
      </h2>

      {/* FORM */}
      <div className="flex flex-col gap-4 mb-8">
        
        <input
          placeholder="Título del evento"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded-md"
        />

        <input
          placeholder="Fecha (opcional)"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded-md"
        />

        <textarea
          placeholder="Descripción del evento"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded-md h-24"
        />

        <button
          onClick={save}
          className="bg-[#aa5806] hover:bg-[#8a4604] text-white px-6 py-3 rounded-md text-lg"
        >
          Guardar Participación
        </button>

        {success && (
          <p className="text-green-600 text-lg mt-2">
            ✔ Participación agregada correctamente
          </p>
        )}
      </div>

      {/* LISTA DE PARTICIPACIONES */}
      <h3 className="text-2xl font-bold mb-4 text-[#01252c]">
        Participaciones Agregadas
      </h3>

      <div className="space-y-4">
        {existing.map((event, index) => (
          <div 
            key={index}
            className="p-4 border rounded-lg bg-gray-50 shadow-sm"
          >
            <h4 className="font-semibold text-lg">{event.title}</h4>
            <p className="text-sm opacity-70">{event.date}</p>
            <p className="mt-2">{event.description}</p>

          </div>
        ))}
      </div>

    </div>
  )
}
