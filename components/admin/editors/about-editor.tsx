"use client"

import type { ContentData, TeamMember, Ally } from "@/lib/data-store"
import { useState } from "react"
import { Trash2, Plus } from "lucide-react"

export function AdminAboutEditor({
  data,
  onSave,
}: {
  data: ContentData
  onSave: (data: ContentData) => void
}) {
  const [about, setAbout] = useState(data.aboutUs)

  const handleAddTeamMember = () => {
    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: "Nuevo Miembro",
      role: "Rol",
      bio: "Biografía",
    }
    setAbout({
      ...about,
      team: [...about.team, newMember],
    })
  }

  const handleRemoveTeamMember = (id: string) => {
    setAbout({
      ...about,
      team: about.team.filter((m) => m.id !== id),
    })
  }

  const handleUpdateTeamMember = (id: string, updates: Partial<TeamMember>) => {
    setAbout({
      ...about,
      team: about.team.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    })
  }

  const handleAddAlly = () => {
    const newAlly: Ally = {
      id: Date.now().toString(),
      name: "Nuevo Aliado",
      description: "Descripción",
    }
    setAbout({
      ...about,
      allies: [...about.allies, newAlly],
    })
  }

  const handleRemoveAlly = (id: string) => {
    setAbout({
      ...about,
      allies: about.allies.filter((a) => a.id !== id),
    })
  }

  const handleUpdateAlly = (id: string, updates: Partial<Ally>) => {
    setAbout({
      ...about,
      allies: about.allies.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    })
  }

  const handleSave = () => {
    const newData = { ...data, aboutUs: about }
    onSave(newData)
    alert("Sección Sobre Nosotros guardada correctamente")
  }

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-medium mb-2">Descripción General</label>
        <textarea
          value={about.description}
          onChange={(e) => setAbout({ ...about, description: e.target.value })}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 h-24"
          placeholder="Descripción de la organización"
        />
      </div>

      {/* Team Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Equipo</h3>
          <button
            onClick={handleAddTeamMember}
            className="flex items-center gap-1 px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm"
          >
            <Plus size={16} /> Agregar Miembro
          </button>
        </div>
        <div className="space-y-4">
          {about.team.map((member) => (
            <div key={member.id} className="p-4 bg-slate-700 rounded-lg space-y-2">
              <div className="flex justify-between items-start">
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={member.name}
                    onChange={(e) => handleUpdateTeamMember(member.id, { name: e.target.value })}
                    placeholder="Nombre"
                    className="w-full px-3 py-1 bg-slate-600 border border-slate-500 rounded text-white placeholder-slate-400"
                  />
                  <input
                    type="text"
                    value={member.role}
                    onChange={(e) => handleUpdateTeamMember(member.id, { role: e.target.value })}
                    placeholder="Rol"
                    className="w-full px-3 py-1 bg-slate-600 border border-slate-500 rounded text-white placeholder-slate-400"
                  />
                  <textarea
                    value={member.bio}
                    onChange={(e) => handleUpdateTeamMember(member.id, { bio: e.target.value })}
                    placeholder="Biografía"
                    className="w-full px-3 py-1 bg-slate-600 border border-slate-500 rounded text-white placeholder-slate-400 h-20"
                  />
                </div>
                <button
                  onClick={() => handleRemoveTeamMember(member.id)}
                  className="p-2 bg-red-600 hover:bg-red-700 rounded text-white ml-2"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Allies Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Aliados</h3>
          <button
            onClick={handleAddAlly}
            className="flex items-center gap-1 px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm"
          >
            <Plus size={16} /> Agregar Aliado
          </button>
        </div>
        <div className="space-y-4">
          {about.allies.map((ally) => (
            <div key={ally.id} className="p-4 bg-slate-700 rounded-lg space-y-2">
              <div className="flex justify-between items-start">
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={ally.name}
                    onChange={(e) => handleUpdateAlly(ally.id, { name: e.target.value })}
                    placeholder="Nombre de aliado"
                    className="w-full px-3 py-1 bg-slate-600 border border-slate-500 rounded text-white placeholder-slate-400"
                  />
                  <textarea
                    value={ally.description}
                    onChange={(e) => handleUpdateAlly(ally.id, { description: e.target.value })}
                    placeholder="Descripción"
                    className="w-full px-3 py-1 bg-slate-600 border border-slate-500 rounded text-white placeholder-slate-400 h-16"
                  />
                </div>
                <button
                  onClick={() => handleRemoveAlly(ally.id)}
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
