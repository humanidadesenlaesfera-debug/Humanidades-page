"use client"

import { useState } from "react"
import { getSection, saveSection } from "@/lib/data-store"

export default function ResearchAddForm() {
  const existingSection = getSection("research")
const existing = existingSection.items || []


  const [researcher, setResearcher] = useState({
    name: "",
    role: "",
    bio: "",
    extra: "",
    image: ""
  })

  const [project, setProject] = useState({
    title: "",
    description1: "",
    description2: "",
  })

  const [articles, setArticles] = useState<string[]>([])
  const [talks, setTalks] = useState<string[]>([])

  const [newArticle, setNewArticle] = useState("")
  const [newTalk, setNewTalk] = useState("")

  const [success, setSuccess] = useState(false)

  function addArticle() {
    if (!newArticle.trim()) return
    setArticles(prev => [...prev, newArticle])
    setNewArticle("")
  }

  function addTalk() {
    if (!newTalk.trim()) return
    setTalks(prev => [...prev, newTalk])
    setNewTalk("")
  }

  function save() {
    // map local state to the expected ContentData shape: { person, project }
    const block = {
       dynamic: true,
      person: {
        name: researcher.name,
        role: researcher.role,
        bio: researcher.bio,
        image: researcher.image
      },
      project: {
        title: project.title,
        description: project.description1,
        date: project.description2,
        // combine articles and talks into gallery to fit the expected string[] shape
        gallery: [...articles, ...talks]
      }
    }

    // existing may contain older shaped items; cast to any so the merged array can be saved
    const existingFull = getSection("fullResearch") || []
  const updated = [...(existingFull as any), block]

  saveSection("fullResearch", updated)


    setResearcher({
      name: "",
      role: "",
      bio: "",
      extra: "",
      image: ""
    })

    setProject({
      title: "",
      description1: "",
      description2: "",
    })

    setArticles([])
    setTalks([])

    setSuccess(true)
    setTimeout(() => setSuccess(false), 2000)
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-300">

      <h2 className="text-3xl font-title text-[#01252c] mb-8">
        Agregar Nueva Investigación Completa
      </h2>

      {/* GRID 2 COLUMNAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* LEFT: RESEARCHER */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[#aa5806]">
            Información del Investigador
          </h3>

          <div className="flex flex-col gap-4">
            <input
              placeholder="Nombre completo"
              value={researcher.name}
              onChange={(e) => setResearcher({ ...researcher, name: e.target.value })}
              className="border p-2 rounded-md"
            />

            <input
              placeholder="Cargo"
              value={researcher.role}
              onChange={(e) => setResearcher({ ...researcher, role: e.target.value })}
              className="border p-2 rounded-md"
            />

            <textarea
              placeholder="Biografía / descripción"
              value={researcher.bio}
              onChange={(e) => setResearcher({ ...researcher, bio: e.target.value })}
              className="border p-2 rounded-md h-24"
            />

            <textarea
              placeholder="Texto adicional (opcional)"
              value={researcher.extra}
              onChange={(e) => setResearcher({ ...researcher, extra: e.target.value })}
              className="border p-2 rounded-md h-24"
            />

            <input
              placeholder="URL de la imagen"
              value={researcher.image}
              onChange={(e) => setResearcher({ ...researcher, image: e.target.value })}
              className="border p-2 rounded-md"
            />
          </div>
        </div>

        {/* RIGHT: PROJECT */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[#aa5806]">
            Proyecto de Investigación
          </h3>

          <div className="flex flex-col gap-4">

            <input
              placeholder="Título del proyecto"
              value={project.title}
              onChange={(e) => setProject({ ...project, title: e.target.value })}
              className="border p-2 rounded-md"
            />

            <textarea
              placeholder="Descripción principal"
              value={project.description1}
              onChange={(e) => setProject({ ...project, description1: e.target.value })}
              className="border p-2 rounded-md h-24"
            />

            <textarea
              placeholder="Descripción secundaria"
              value={project.description2}
              onChange={(e) => setProject({ ...project, description2: e.target.value })}
              className="border p-2 rounded-md h-24"
            />

            {/* Articles */}
            <div>
              <label className="font-semibold">Artículos</label>
              <div className="flex gap-2 mt-1">
                <input
                  value={newArticle}
                  onChange={(e) => setNewArticle(e.target.value)}
                  placeholder="Agregar artículo"
                  className="border p-2 rounded-md flex-1"
                />
                <button
                  onClick={addArticle}
                  className="bg-[#aa5806] text-white px-3 py-2 rounded-md"
                >
                  +
                </button>
              </div>

              <ul className="mt-2 list-disc ml-6 text-sm">
                {articles.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>

            {/* Talks */}
            <div>
              <label className="font-semibold">Ponencias</label>
              <div className="flex gap-2 mt-1">
                <input
                  value={newTalk}
                  onChange={(e) => setNewTalk(e.target.value)}
                  placeholder="Agregar ponencia"
                  className="border p-2 rounded-md flex-1"
                />
                <button
                  onClick={addTalk}
                  className="bg-[#aa5806] text-white px-3 py-2 rounded-md"
                >
                  +
                </button>
              </div>

              <ul className="mt-2 list-disc ml-6 text-sm">
                {talks.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>

      <button
        onClick={save}
        className="mt-8 bg-[#aa5806] hover:bg-[#8a4604] text-white px-6 py-3 rounded-md text-lg"
      >
        Guardar Investigación Completa
      </button>

      {success && (
        <p className="text-green-600 text-lg mt-3">
          ✔ Investigación agregada correctamente
        </p>
      )}

    </div>
  )
}
