"use client"

import type { ContentData } from "@/lib/data-store"
import { useState } from "react"
import { Trash2, Plus } from "lucide-react"

export function AdminInicioEditor({
  data,
  onSave,
}: {
  data: ContentData
  onSave: (data: ContentData) => void
}) {
  const [hero, setHero] = useState(data.hero)

  
  const handleSave = () => {
    const newData = { ...data, hero }
    onSave(newData)
    alert("Sección Inicio guardada correctamente")
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">Título Principal</label>
        <input
          type="text"
          value={hero.title}
          onChange={(e) => setHero({ ...hero, title: e.target.value })}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400"
          placeholder="Título del inicio"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Subtítulo</label>
        <textarea
          value={hero.subtitle}
          onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 h-20"
          placeholder="Subtítulo descriptivo"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">URL del Video (embed)</label>
        <input
          type="text"
          value={hero.videoUrl}
          onChange={(e) => setHero({ ...hero, videoUrl: e.target.value })}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 text-sm"
          placeholder="https://www.youtube.com/embed/..."
        />
      </div>

      

      <button
        onClick={handleSave}
        className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
      >
        Guardar Cambios
      </button>
    </div>
  )
}
