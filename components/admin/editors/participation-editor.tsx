"use client"

import { useState } from "react"
import { getSection, saveSection } from "@/lib/data-store"

export default function ParticipationAddForm() {
  const extra = getSection("extraParticipation")

  const [title, setTitle] = useState("")
  const [date, setDate] = useState("")
  const [description, setDescription] = useState("")
  const [success, setSuccess] = useState(false)

  function addEvent() {
    if (!title.trim() || !description.trim()) return

    const newEvent = {
      id: crypto.randomUUID(),
      title,
      date,
      description,
    }

    const updated = [...extra.events, newEvent]

    saveSection("extraParticipation", { events: updated })

    setTitle("")
    setDate("")
    setDescription("")
    setSuccess(true)

    setTimeout(() => setSuccess(false), 2000)
  }

  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-md border border-gray-200">

      <h2 className="text-2xl font-title mb-6 text-[#01252c]">
        Agregar Participación
      </h2>

      <div className="flex flex-col gap-4">

        <label className="font-semibold">Título del evento</label>
        <input 
          className="border p-2 rounded-md"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: Congreso de Humanidades 2025"
        />

        <label className="font-semibold">Fecha (opcional)</label>
        <input 
          className="border p-2 rounded-md"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          placeholder="Ej: Marzo 2025"
        />

        <label className="font-semibold">Descripción</label>
        <textarea
          className="border p-2 rounded-md h-32"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descripción del evento"
        />

        <button
          onClick={addEvent}
          className="mt-4 bg-[#aa5806] hover:bg-[#8a4604] text-white py-2 px-4 rounded-md"
        >
          Agregar Participación
        </button>

        {success && (
          <p className="text-green-600 mt-2 font-medium">
            ✔ Guardado correctamente
          </p>
        )}

      </div>
    </div>
  )
}
