"use client"

import { useState } from "react"
import { getSection, saveSection } from "@/lib/data-store"

export default function CienciaAddForm() {
  const extra = getSection("extraCiencia")

  const [title, setTitle] = useState("")
  const [text, setText] = useState("")
  const [image, setImage] = useState("")
  const [success, setSuccess] = useState(false)

  function addItem() {
    if (!title.trim() || !text.trim()) return

    const newItem = {
      id: crypto.randomUUID(),
      title,
      text,
      image
    }

    const updated = [...extra.items, newItem]

    saveSection("extraCiencia", { items: updated })

    setTitle("")
    setText("")
    setImage("")
    setSuccess(true)

    setTimeout(() => setSuccess(false), 2000)
  }

  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-md border border-gray-200">

      <h2 className="text-2xl font-title mb-6 text-[#01252c]">
        Agregar Contenido de Ciencia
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
          placeholder="Texto del bloque"
        />

        <label className="font-semibold">URL de imagen (opcional)</label>
        <input 
          className="border p-2 rounded-md"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="https://..."
        />

        <button
          onClick={addItem}
          className="mt-4 bg-[#aa5806] hover:bg-[#8a4604] text-white py-2 px-4 rounded-md"
        >
          Agregar Bloque de Ciencia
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
