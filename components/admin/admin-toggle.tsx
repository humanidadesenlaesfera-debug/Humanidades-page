"use client"

import { useState } from "react"
import { useAdmin } from "@/context/AdminContext"

export default function EditToggle({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAdmin()
  const [open, setOpen] = useState(false)

  if (!isAdmin) return null

  return (
    <div className="my-6">
      <button
        onClick={() => setOpen(!open)}
        className="mb-4 bg-[#aa5806] hover:bg-[#8a4604] text-white px-4 py-2 rounded-md font-medium"
      >
        {open ? "Cerrar editor" : "Editar sección"}
      </button>

      {open && (
        <div className="border border-[#aa5806]/40 rounded-xl p-4 bg-white shadow-md">
          {children}
        </div>
      )}
    </div>
  )
}
