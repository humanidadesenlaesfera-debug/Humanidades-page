"use client"

import { useAdmin } from "@/context/AdminContext"
import ResearchAddForm from "@/components/admin/editors/research-editor"
import ParticipationAddForm from "@/components/admin/editors/participation-editor"

export default function AdminPage() {
  const { isAdmin } = useAdmin()

  if (!isAdmin)
    return (
      <div className="p-10 text-center text-lg text-red-600">
        No tienes permiso para ver esta página.
      </div>
    )

  return (
    <main className="p-8 flex flex-col gap-10">
      <h1 className="text-3xl font-bold">Panel Administrador</h1>

      {/* ⭐ Aquí se muestran los formularios solo si eres admin */}
      <ResearchAddForm />
    <ParticipationAddForm />
    </main>
  )
}
