"use client"

import { useState } from "react"
import { getSection, saveSection } from "@/lib/data-store"

export default function EsferaAddForm() {
  const extra = getSection("extraEsferaPublica") // storage dinámico

  const [title, setTitle] = useState("")
  const [text, setText] = useState("")
  const [success, setSuccess] = useState(false)

  function addItem() {
    if (!title.trim() || !text.trim()) return

    const newItem = {
      id: crypto.randomUUID(),
      title,
      text
    }

    const updated = [...extra.items, newItem]
    saveSection("extraEsferaPublica", { items: updated })

    setTitle("")
    setText("")
    setSuccess(true)

    setTimeout(() => setSuccess(false), 2000)
  }

  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-md border border-gray-200">

      <h2 className="text-2xl font-title mb-6 text-[#01252c]">
        Agregar Contenido de Esfera Pública
      </h2>

      <div className="flex flex-col gap-4">

        <label className="font-semibold">Título</label>
        <input 
          className="border p-2 rounded-md"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título del bloque"
        />

        <label className="font-semibold">Texto</label>
        <textarea
          className="border p-2 rounded-md h-32"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Texto que aparecerá en la sección"
        />

        <button
          onClick={addItem}
          className="mt-4 bg-[#aa5806] hover:bg-[#8a4604] text-white py-2 px-4 rounded-md"
        >
          Agregar Bloque de Esfera Pública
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
