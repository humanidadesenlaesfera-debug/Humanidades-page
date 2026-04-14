"use client"

import { useRouter } from "next/navigation"
import { Pencil } from "lucide-react"
import { useAdmin } from "@/context/AdminContext"

type EditPencilProps = {
  section: string
  subkey?: string
  label?: string
}

export default function EditPencil({ section, subkey, label }: EditPencilProps) {
  const { isAdmin } = useAdmin()
  const router = useRouter()

  if (!isAdmin) return null

  const goToAdmin = () => {
    const params = new URLSearchParams()
    if (section) params.set("section", section)
    if (subkey) params.set("subkey", subkey)
    router.push(`/admin?${params.toString()}`)
  }

  return (
    <button
      type="button"
      onClick={goToAdmin}
      className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#aa5806]/40 bg-white/90 px-3 py-1.5 text-sm font-medium text-[#aa5806] shadow-sm transition hover:bg-white hover:shadow"
      aria-label={label || "Editar sección"}
      title={label || "Editar sección"}
    >
      <Pencil size={14} />
      <span>{label || "Editar"}</span>
    </button>
  )
}
