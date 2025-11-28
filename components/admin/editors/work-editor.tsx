"use client"

import type { ContentData, Topic } from "@/lib/data-store"
import { useState } from "react"
import { Trash2, Plus } from "lucide-react"

export function AdminWorkEditor({
  data,
  onSave,
}: {
  data: ContentData
  onSave: (data: ContentData) => void
}) {
  const [work, setWork] = useState(data.work)

  const handleAddTopic = () => {
    const newTopic: Topic = {
      id: Date.now().toString(),
      title: "Nuevo Tema",
      description: "Descripción",
    }
    setWork({
      ...work,
      mainTopics: [...work.mainTopics, newTopic],
    })
  }

  const handleRemoveTopic = (id: string) => {
    setWork({
      ...work,
      mainTopics: work.mainTopics.filter((t) => t.id !== id),
    })
  }

  const handleUpdateTopic = (id: string, updates: Partial<Topic>) => {
    setWork({
      ...work,
      mainTopics: work.mainTopics.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    })
  }

  const handleSave = () => {
    const newData = { ...data, work }
    onSave(newData)
    alert("Sección Nuestro Trabajo guardada correctamente")
  }

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-medium mb-2">Contexto del Proyecto</label>
        <textarea
          value={work.context}
          onChange={(e) => setWork({ ...work, context: e.target.value })}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 h-24"
          placeholder="Contexto y descripción"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Metodología</label>
        <textarea
          value={work.methodology}
          onChange={(e) => setWork({ ...work, methodology: e.target.value })}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 h-24"
          placeholder="Descripción de la metodología"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Temas Principales</h3>
          <button
            onClick={handleAddTopic}
            className="flex items-center gap-1 px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm"
          >
            <Plus size={16} /> Agregar Tema
          </button>
        </div>
        <div className="space-y-4">
          {work.mainTopics.map((topic) => (
            <div key={topic.id} className="p-4 bg-slate-700 rounded-lg space-y-2">
              <div className="flex justify-between items-start">
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={topic.title}
                    onChange={(e) => handleUpdateTopic(topic.id, { title: e.target.value })}
                    placeholder="Título del tema"
                    className="w-full px-3 py-1 bg-slate-600 border border-slate-500 rounded text-white placeholder-slate-400"
                  />
                  <textarea
                    value={topic.description}
                    onChange={(e) => handleUpdateTopic(topic.id, { description: e.target.value })}
                    placeholder="Descripción"
                    className="w-full px-3 py-1 bg-slate-600 border border-slate-500 rounded text-white placeholder-slate-400 h-16"
                  />
                </div>
                <button
                  onClick={() => handleRemoveTopic(topic.id)}
                  className="p-2 bg-red-600 hover:bg-red-700 rounded text-white ml-2"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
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
