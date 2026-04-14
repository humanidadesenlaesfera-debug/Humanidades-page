// app/components/InicioSection.tsx
"use client"

import { useEffect, useState } from "react"
import { getSection, saveSection } from "@/lib/data-store"
import { useAdmin } from "@/context/AdminContext"
import { Pencil, X } from "lucide-react"

function PencilButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-9 w-9 rounded-full bg-white/95 shadow-md border border-gray-200 flex items-center justify-center text-[#aa5806] hover:bg-white hover:scale-105 transition"
      aria-label="Editar contenido"
    >
      <Pencil size={16} />
    </button>
  )
}

function EditorModal({
  target,
  onClose,
  onSaved,
}: {
  target: any | null
  onClose: () => void
  onSaved: () => void
}) {
  const [draft, setDraft] = useState<any>({})

  useEffect(() => {
    if (!target) return
    const home = getSection("home") as any

    if (target.type === "hero") {
      setDraft({ ...(home.hero || {}) })
      return
    }
    if (target.type === "intro") {
      setDraft({ introText: home.introText || "" })
      return
    }
    if (target.type === "card" && typeof target.index === "number") {
      const card = home.cards?.[target.index] || { title: "", text: "", list: [] }
      setDraft({
        title: card.title || "",
        text: card.text || "",
        listText: Array.isArray(card.list) ? card.list.join("\n") : "",
      })
      return
    }
    if (target.type === "add-card") {
      setDraft({ title: "", text: "", listText: "" })
      return
    }
    if (target.type === "topic" && typeof target.index === "number") {
      const topic = home.mainTopics?.[target.index] || { title: "", link: "" }
      setDraft({ title: topic.title || "", link: topic.link || "" })
      return
    }
    if (target.type === "add-topic") {
      setDraft({ title: "", link: "" })
      return
    }
    if (target.type === "cta") {
      setDraft({ ...(home.cta || {}) })
    }
  }, [target])

  if (!target) return null

  const inputClass = "w-full rounded-md border border-gray-300 p-2 text-sm"

  const save = () => {
    const currentHome = getSection("home") as any
    const nextHome = {
      ...currentHome,
      cards: [...(currentHome.cards || [])],
      mainTopics: [...(currentHome.mainTopics || [])],
    }

    if (target.type === "hero") {
      nextHome.hero = {
        image: draft.image || "",
        title: draft.title || "",
        subtitle: draft.subtitle || "",
      }
    } else if (target.type === "intro") {
      nextHome.introText = draft.introText || ""
    } else if (target.type === "card" && typeof target.index === "number") {
      nextHome.cards[target.index] = {
        title: draft.title || "",
        text: draft.text || "",
        list: (draft.listText || "")
          .split("\n")
          .map((s: string) => s.trim())
          .filter(Boolean),
      }
    } else if (target.type === "add-card") {
      nextHome.cards.push({
        title: draft.title || "Nueva tarjeta",
        text: draft.text || "",
        list: (draft.listText || "")
          .split("\n")
          .map((s: string) => s.trim())
          .filter(Boolean),
      })
    } else if (target.type === "topic" && typeof target.index === "number") {
      nextHome.mainTopics[target.index] = {
        title: draft.title || "",
        link: draft.link || "",
      }
    } else if (target.type === "add-topic") {
      nextHome.mainTopics.push({ title: draft.title || "Nuevo tema", link: draft.link || "" })
    } else if (target.type === "cta") {
      nextHome.cta = {
        text: draft.text || "",
        buttonText: draft.buttonText || "",
        buttonLink: draft.buttonLink || "",
      }
    }

    saveSection("home", nextHome)
    onSaved()
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-6 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-[#01252c]">Editar contenido</h3>
          <button type="button" onClick={onClose} className="p-2 rounded-md hover:bg-gray-100" aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>

        {(target.type === "hero" || target.type === "cta") && (
          <div className="space-y-3">
            {target.type === "hero" && (
              <>
                <input className={inputClass} placeholder="Título" value={draft.title || ""} onChange={(e) => setDraft((p: any) => ({ ...p, title: e.target.value }))} />
                <input className={inputClass} placeholder="Subtítulo" value={draft.subtitle || ""} onChange={(e) => setDraft((p: any) => ({ ...p, subtitle: e.target.value }))} />
                <input className={inputClass} placeholder="URL imagen" value={draft.image || ""} onChange={(e) => setDraft((p: any) => ({ ...p, image: e.target.value }))} />
              </>
            )}

            {target.type === "cta" && (
              <>
                <input className={inputClass} placeholder="Texto CTA" value={draft.text || ""} onChange={(e) => setDraft((p: any) => ({ ...p, text: e.target.value }))} />
                <input className={inputClass} placeholder="Texto botón" value={draft.buttonText || ""} onChange={(e) => setDraft((p: any) => ({ ...p, buttonText: e.target.value }))} />
                <input className={inputClass} placeholder="Link botón" value={draft.buttonLink || ""} onChange={(e) => setDraft((p: any) => ({ ...p, buttonLink: e.target.value }))} />
              </>
            )}
          </div>
        )}

        {target.type === "intro" && (
          <textarea
            className={`${inputClass} min-h-40`}
            placeholder="Texto introductorio"
            value={draft.introText || ""}
            onChange={(e) => setDraft((p: any) => ({ ...p, introText: e.target.value }))}
          />
        )}

        {(target.type === "card" || target.type === "add-card") && (
          <div className="space-y-3">
            <input className={inputClass} placeholder="Título tarjeta" value={draft.title || ""} onChange={(e) => setDraft((p: any) => ({ ...p, title: e.target.value }))} />
            <textarea className={`${inputClass} min-h-28`} placeholder="Texto" value={draft.text || ""} onChange={(e) => setDraft((p: any) => ({ ...p, text: e.target.value }))} />
            <textarea
              className={`${inputClass} min-h-24`}
              placeholder="Lista (una línea por ítem)"
              value={draft.listText || ""}
              onChange={(e) => setDraft((p: any) => ({ ...p, listText: e.target.value }))}
            />
          </div>
        )}

        {(target.type === "topic" || target.type === "add-topic") && (
          <div className="space-y-3">
            <input className={inputClass} placeholder="Título tema" value={draft.title || ""} onChange={(e) => setDraft((p: any) => ({ ...p, title: e.target.value }))} />
            <input className={inputClass} placeholder="Link tema" value={draft.link || ""} onChange={(e) => setDraft((p: any) => ({ ...p, link: e.target.value }))} />
          </div>
        )}

        <div className="flex justify-end gap-2 mt-6">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50">Cancelar</button>
          <button type="button" onClick={save} className="px-4 py-2 rounded-md bg-[#aa5806] text-white hover:bg-[#8a4604]">Guardar</button>
        </div>
      </div>
    </div>
  )
}


export default function InicioSection() {
  const [home, setHome] = useState<any>(null)
  const { isAdmin } = useAdmin()
  const [modalTarget, setModalTarget] = useState<any | null>(null)

  useEffect(() => {
    setHome(getSection("home"))
    const handler = () => setHome(getSection("home"))
    window.addEventListener("storage", handler)
    window.addEventListener("focus", handler)
    return () => {
      window.removeEventListener("storage", handler)
      window.removeEventListener("focus", handler)
    }
  }, [])

  if (!home) return null

  return (
    <>
      {/* Modal (open if modalTarget set) */}
      <EditorModal
        target={modalTarget}
        onClose={() => setModalTarget(null)}
        onSaved={() => setHome(getSection("home"))}
      />

      {/* HERO */}
      <section id="inicio" className="relative w-full min-h-screen flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-cover bg-center z-0" style={{ backgroundImage: `url('${home.hero?.image || "/proyec2.jpg"}')`, backgroundAttachment: "fixed" }} />
        <div className="relative z-10 px-6">
          <div className="bg-black/40 md:bg-black/30 backdrop-blur-md px-6 md:px-10 py-8 md:py-12 rounded-2xl max-w-3xl mx-auto border border-white/10 shadow-xl">
            <h1 className="text-4xl md:text-5xl font-title text-[#fff5d9] drop-shadow-lg">{home.hero?.title}</h1>
            <p className="text-lg md:text-xl text-[#fff5d9]/90 mt-6 font-body">{home.hero?.subtitle}</p>
          </div>
        </div>

        {/* Pencil for hero */}
        {isAdmin && (
          <div className="absolute right-8 top-8">
            <PencilButton onClick={() => setModalTarget({ type: "hero" })} />
          </div>
        )}
      </section>

      {/* INTRO */}
      <section className="py-20 px-6 text-left max-w-4xl mx-auto relative">
        <p className="text-lg leading-relaxed font-body">{home.introText}</p>

        {isAdmin && (
          <div className="absolute -top-6 right-6">
            <PencilButton onClick={() => setModalTarget({ type: "intro" })} />
          </div>
        )}
      </section>

      {/* CARDS */}
      <section className="py-20 px-6 max-w-5xl mx-auto relative">
        <div className="grid md:grid-cols-2 gap-10">
          { (home.cards || []).map((card: any, i: number) => (
            <div key={i} className="group p-8 rounded-2xl border-2 border-[#fff5d9] bg-[#E8D7A4]/40 backdrop-blur-md shadow-xl transition-transform duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-[#aa5806] relative">
              <h3 className="text-2xl font-title font-black text-[#aa5806] mb-4 group-hover:text-[#01353f]">{card.title}</h3>
              <p className="text-[#01121A] font-body leading-relaxed">{card.text}</p>
              {card.list && (
                <ul className="list-disc list-inside mt-4 space-y-2">
                  {card.list.map((li: any, idx: number) => <li key={idx}>{li}</li>)}
                </ul>
              )}

              {isAdmin && (
                <div className="absolute top-3 right-3">
                  <PencilButton onClick={() => setModalTarget({ type: "card", index: i })} />
                </div>
              )}
            </div>
          )) }
        </div>

        {/* add card pencil */}
        {isAdmin && (
          <div className="flex justify-end mt-6">
            <button onClick={() => setModalTarget({ type: "add-card" })} className="px-4 py-2 bg-white rounded shadow">+ Agregar tarjeta</button>
          </div>
        )}
      </section>

      {/* TOPICS */}
      <section className="py-20 px-6 bg-[#01252c] text-white relative">
        <h2 className="text-center text-4xl font-title font-bold mb-12">Temas Principales</h2>
        <div className="max-w-5xl mx-auto space-y-6">
          { (home.mainTopics || []).map((t: any, i: number) => (
            <div key={i} className="p-6 rounded-xl bg-[#01121A] border border-[#aa5806]/40 shadow-lg hover:scale-[1.02] transition cursor-pointer relative">
              <h3 className="text-2xl font-title text-[#aa5806]">{t.title}</h3>
              {isAdmin && <div className="absolute top-3 right-3"><PencilButton onClick={() => setModalTarget({ type: "topic", index: i })} /></div>}
            </div>
          )) }
        </div>

        {isAdmin && (
          <div className="flex justify-end max-w-5xl mx-auto mt-6">
            <button onClick={() => setModalTarget({ type: "add-topic" })} className="px-4 py-2 bg-white rounded shadow">+ Agregar tema</button>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#aa5806] text-white text-center relative">
        <h2 className="text-4xl font-title mb-6">{home.cta?.text}</h2>
        <a href={home.cta?.buttonLink || "#"} className="px-10 py-4 bg-white text-[#01121A] rounded-xl font-body font-semibold text-lg transition hover:bg-gray-200">
          {home.cta?.buttonText}
        </a>

        {isAdmin && (
          <div className="absolute right-8 top-8">
            <PencilButton onClick={() => setModalTarget({ type: "cta" })} />
          </div>
        )}
      </section>
    </>
  )
}
