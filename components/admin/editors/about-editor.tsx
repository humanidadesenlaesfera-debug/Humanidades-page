"use client"

import type { ContentData } from "@/lib/data-store"
import { useState } from "react"

export function AdminAboutEditor({
  data,
  onSave,
}: {
  data: ContentData
  onSave: (data: ContentData) => void
}) {
  const [about, setAbout] = useState(data.aboutUs)

  const handleSave = () => {
    const newData = { ...data, aboutUs: about }
    onSave(newData)
    alert("Sección Sobre Nosotros guardada correctamente")
  }

  return (
    <div className="space-y-8">
      {/* Descripción */}
      <div>
        <label className="block text-sm font-medium mb-2">Descripción General</label>
        <textarea
          value={about.description}
          onChange={(e) => setAbout({ ...about, description: e.target.value })}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white h-24"
          placeholder="Descripción de la organización"
        />
      </div>

      {/* Imagen */}
      <div>
        <label className="block text-sm font-medium mb-2">URL de Imagen</label>
        <input
          type="text"
          value={about.image || ""}
          onChange={(e) => setAbout({ ...about, image: e.target.value })}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
          placeholder="https://..."
        />
      </div>

      {/* Video */}
      <div>
        <label className="block text-sm font-medium mb-2">URL de Video</label>
        <input
          type="text"
          value={about.video || ""}
          onChange={(e) => setAbout({ ...about, video: e.target.value })}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
          placeholder="https://..."
        />
      </div>

      {/* Botón guardar */}
      <button
        onClick={handleSave}
        className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
      >
        Guardar Cambios
      </button>
    </div>
  )
}
