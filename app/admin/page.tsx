"use client"

import { useState, useEffect } from "react"
import { useAdmin } from "@/context/AdminContext"
import { loadDataAsync, saveSectionAsync } from "@/lib/data-store"
import { ChevronDown, ChevronUp, Plus, Trash2, Save, CheckCircle, AlertCircle, Loader2 } from "lucide-react"

// ─── Estilos base ─────────────────────────────────────────────────────────────
const inp = "w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:border-[#aa5806]"
const ta = `${inp} resize-none`
const btnPrimary = "flex items-center gap-1 px-4 py-2 rounded-md font-medium text-sm bg-[#aa5806] hover:bg-[#8a4604] text-white transition"
const btnDanger = "flex items-center gap-1 px-3 py-1.5 rounded-md text-sm bg-red-100 hover:bg-red-200 text-red-700 transition"
const btnGhost = "flex items-center gap-1 px-4 py-2 rounded-md font-medium text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 transition"

// ─── Sección colapsable ───────────────────────────────────────────────────────
function Section({ title, children, open: defaultOpen = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 transition text-left"
      >
        <span className="font-semibold text-[#01252c]">{title}</span>
        {open ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
      </button>
      {open && <div className="px-6 py-5 bg-white border-t border-gray-100 space-y-4">{children}</div>}
    </div>
  )
}

// ─── Toast global ─────────────────────────────────────────────────────────────
function Toast({ status }: { status: "idle" | "saving" | "ok" | "error" }) {
  if (status === "idle") return null
  const bg = status === "saving" ? "bg-[#aa5806]" : status === "ok" ? "bg-green-600" : "bg-red-600"
  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-white text-sm font-medium ${bg}`}>
      {status === "saving" && <Loader2 size={16} className="animate-spin" />}
      {status === "ok" && <CheckCircle size={16} />}
      {status === "error" && <AlertCircle size={16} />}
      {status === "saving" ? "Guardando para todos..." : status === "ok" ? "¡Guardado! Todos lo verán." : "Error al guardar. Intenta de nuevo."}
    </div>
  )
}

// ─── PANEL PRINCIPAL ──────────────────────────────────────────────────────────
export default function AdminPage() {
  const { isAdmin } = useAdmin()
  const [data, setData] = useState<any>(null)
  const [status, setStatus] = useState<"idle" | "saving" | "ok" | "error">("idle")

  useEffect(() => { loadDataAsync().then(setData) }, [])

  if (!isAdmin) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f7f4ef]">
      <div className="text-center p-10 bg-white rounded-2xl shadow-lg">
        <p className="text-xl text-red-600 font-semibold mb-2">Acceso restringido</p>
        <p className="text-gray-500 text-sm">Inicia sesión como administrador desde el menú de navegación.</p>
      </div>
    </div>
  )

  if (!data) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f7f4ef]">
      <Loader2 className="animate-spin text-[#aa5806]" size={36} />
    </div>
  )

  async function save(section: string, value: any) {
    setStatus("saving")
    const ok = await saveSectionAsync(section as any, value)
    setData((prev: any) => ({ ...prev, [section]: value }))
    setStatus(ok ? "ok" : "error")
    setTimeout(() => setStatus("idle"), 3000)
  }

  return (
    <main className="min-h-screen bg-[#f7f4ef] py-12 px-4">
      <Toast status={status} />
      <div className="max-w-3xl mx-auto space-y-4">

        {/* Cabecera */}
        <div className="mb-8">
          <h1 className="text-3xl font-title text-[#01252c] font-bold">Panel de Administración</h1>
          <p className="text-sm text-gray-500 mt-1">
            🌐 Los cambios se guardan en el servidor y son visibles para <strong>todos los visitantes</strong>.
          </p>
        </div>

        {/* ── INICIO ─────────────────────────────────────── */}
        <Section title="🏠 Inicio — Hero y texto" open>
          <HomeHeroEditor data={data.home} onSave={(v) => save("home", v)} />
        </Section>

        <Section title="🏠 Inicio — Tarjetas">
          <HomeCardsEditor data={data.home} onSave={(v) => save("home", v)} />
        </Section>

        {/* ── SOBRE NOSOTROS ─────────────────────────────── */}
        <Section title="👥 Sobre Nosotros — Hero">
          <SimpleHeroEditor
            hero={data.aboutUs?.hero}
            onSave={(hero) => save("aboutUs", { ...data.aboutUs, hero })}
          />
        </Section>

        <Section title="👥 Sobre Nosotros — Equipo de investigación">
          <TeamEditor data={data.aboutUs} onSave={(v) => save("aboutUs", v)} />
        </Section>

        <Section title="👥 Sobre Nosotros — Esfera pública y Metodología">
          <AboutTextEditor data={data.aboutUs} onSave={(v) => save("aboutUs", v)} />
        </Section>

        <Section title="👥 Sobre Nosotros — Aliados académicos">
          <AliadosEditor data={data.aboutUs} onSave={(v) => save("aboutUs", v)} />
        </Section>

        {/* ── INVESTIGACIONES ────────────────────────────── */}
        <Section title="🔬 Investigaciones">
          <ResearchEditor
            research={data.research}
            fullResearch={data.fullResearch}
            onSave={(r, fr) => { save("research", r); save("fullResearch", fr) }}
          />
        </Section>

        {/* ── PARTICIPACIONES ────────────────────────────── */}
        <Section title="🎤 Participaciones Académicas">
          <ParticipationEditor data={data.academicParticipation} onSave={(v) => save("academicParticipation", v)} />
        </Section>

        {/* ── TEMAS EXTRA ────────────────────────────────── */}
        <Section title="📚 Tema Literatura — Entradas adicionales">
          <ExtraItemsEditor
            items={data.extraLiteratura?.items || []}
            onSave={(items) => save("extraLiteratura", { items })}
          />
        </Section>

        <Section title="🔭 Tema Ciencia — Entradas adicionales">
          <ExtraItemsEditor
            items={data.extraCiencia?.items || []}
            onSave={(items) => save("extraCiencia", { items })}
          />
        </Section>

        <Section title="🌐 Tema Esfera Pública — Entradas adicionales">
          <ExtraItemsEditor
            items={data.extraEsferaPublica?.items || []}
            onSave={(items) => save("extraEsferaPublica", { items })}
          />
        </Section>

      </div>
    </main>
  )
}

// ─── HOME HERO + INTRO ────────────────────────────────────────────────────────
function HomeHeroEditor({ data, onSave }: { data: any; onSave: (v: any) => void }) {
  const [local, setLocal] = useState(data)
  const setHero = (key: string, val: string) => setLocal((p: any) => ({ ...p, hero: { ...p.hero, [key]: val } }))

  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Título del hero</label>
      <input className={inp} value={local.hero?.title || ""} onChange={e => setHero("title", e.target.value)} />

      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Subtítulo</label>
      <input className={inp} value={local.hero?.subtitle || ""} onChange={e => setHero("subtitle", e.target.value)} />

      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">URL imagen hero</label>
      <input className={inp} value={local.hero?.image || ""} onChange={e => setHero("image", e.target.value)} />

      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Texto introductorio</label>
      <textarea className={`${ta} h-28`} value={local.introText || ""} onChange={e => setLocal((p: any) => ({ ...p, introText: e.target.value }))} />

      <button className={btnPrimary} onClick={() => onSave(local)}><Save size={14} />Guardar</button>
    </div>
  )
}

// ─── HOME CARDS ───────────────────────────────────────────────────────────────
function HomeCardsEditor({ data, onSave }: { data: any; onSave: (v: any) => void }) {
  const [local, setLocal] = useState(data)
  const cards: any[] = local.cards || []

  const updateCard = (i: number, key: string, val: string) => {
    const next = [...cards]; next[i] = { ...next[i], [key]: val }
    setLocal((p: any) => ({ ...p, cards: next }))
  }
  const addCard = () => setLocal((p: any) => ({ ...p, cards: [...(p.cards || []), { title: "", text: "" }] }))
  const removeCard = (i: number) => setLocal((p: any) => ({ ...p, cards: p.cards.filter((_: any, idx: number) => idx !== i) }))

  return (
    <div className="space-y-4">
      {cards.map((card, i) => (
        <div key={i} className="border border-gray-200 rounded-lg p-4 space-y-2 bg-gray-50">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-[#aa5806]">Tarjeta {i + 1}</span>
            <button className={btnDanger} onClick={() => removeCard(i)}><Trash2 size={14} />Eliminar</button>
          </div>
          <input className={inp} placeholder="Título" value={card.title || ""} onChange={e => updateCard(i, "title", e.target.value)} />
          <textarea className={`${ta} h-20`} placeholder="Texto" value={card.text || ""} onChange={e => updateCard(i, "text", e.target.value)} />
        </div>
      ))}
      <div className="flex gap-2">
        <button className={btnGhost} onClick={addCard}><Plus size={14} />Agregar tarjeta</button>
        <button className={btnPrimary} onClick={() => onSave(local)}><Save size={14} />Guardar</button>
      </div>
    </div>
  )
}

// ─── SIMPLE HERO EDITOR ───────────────────────────────────────────────────────
function SimpleHeroEditor({ hero, onSave }: { hero: any; onSave: (v: any) => void }) {
  const [local, setLocal] = useState(hero || {})
  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold text-gray-500 uppercase">Título</label>
      <input className={inp} value={local.title || ""} onChange={e => setLocal((p: any) => ({ ...p, title: e.target.value }))} />
      <label className="block text-xs font-semibold text-gray-500 uppercase">Subtítulo</label>
      <input className={inp} value={local.subtitle || ""} onChange={e => setLocal((p: any) => ({ ...p, subtitle: e.target.value }))} />
      <label className="block text-xs font-semibold text-gray-500 uppercase">URL imagen</label>
      <input className={inp} value={local.image || ""} onChange={e => setLocal((p: any) => ({ ...p, image: e.target.value }))} />
      <button className={btnPrimary} onClick={() => onSave(local)}><Save size={14} />Guardar</button>
    </div>
  )
}

// ─── TEAM ─────────────────────────────────────────────────────────────────────
function TeamEditor({ data, onSave }: { data: any; onSave: (v: any) => void }) {
  const [local, setLocal] = useState(data)
  const members: any[] = local.team?.members || []

  const update = (i: number, key: string, val: string) => {
    const next = [...members]; next[i] = { ...next[i], [key]: val }
    setLocal((p: any) => ({ ...p, team: { members: next } }))
  }
  const add = () => setLocal((p: any) => ({ ...p, team: { members: [...(p.team?.members || []), { name: "", role: "", bio: "", email: "", image: "" }] } }))
  const remove = (i: number) => setLocal((p: any) => ({ ...p, team: { members: p.team.members.filter((_: any, idx: number) => idx !== i) } }))

  return (
    <div className="space-y-4">
      {members.map((m, i) => (
        <div key={i} className="border border-gray-200 rounded-lg p-4 space-y-2 bg-gray-50">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-[#aa5806]">{m.name || `Miembro ${i + 1}`}</span>
            <button className={btnDanger} onClick={() => remove(i)}><Trash2 size={14} />Eliminar</button>
          </div>
          <input className={inp} placeholder="Nombre completo" value={m.name || ""} onChange={e => update(i, "name", e.target.value)} />
          <input className={inp} placeholder="Cargo / Rol" value={m.role || ""} onChange={e => update(i, "role", e.target.value)} />
          <input className={inp} placeholder="Email" value={m.email || ""} onChange={e => update(i, "email", e.target.value)} />
          <input className={inp} placeholder="URL de foto" value={m.image || ""} onChange={e => update(i, "image", e.target.value)} />
          <textarea className={`${ta} h-24`} placeholder="Biografía" value={m.bio || ""} onChange={e => update(i, "bio", e.target.value)} />
        </div>
      ))}
      <div className="flex gap-2">
        <button className={btnGhost} onClick={add}><Plus size={14} />Agregar miembro</button>
        <button className={btnPrimary} onClick={() => onSave(local)}><Save size={14} />Guardar</button>
      </div>
    </div>
  )
}

// ─── ABOUT TEXT ───────────────────────────────────────────────────────────────
function AboutTextEditor({ data, onSave }: { data: any; onSave: (v: any) => void }) {
  const [local, setLocal] = useState(data)
  const setE = (key: string, val: string) => setLocal((p: any) => ({ ...p, esfera: { ...p.esfera, [key]: val } }))
  const setM = (key: string, val: string) => setLocal((p: any) => ({ ...p, metodologia: { ...p.metodologia, [key]: val } }))

  return (
    <div className="space-y-4">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Esfera Pública</p>
      <label className="block text-xs font-semibold text-gray-500">Título izquierdo</label>
      <input className={inp} value={local.esfera?.leftTitle || ""} onChange={e => setE("leftTitle", e.target.value)} />
      <label className="block text-xs font-semibold text-gray-500">Texto izquierdo</label>
      <textarea className={`${ta} h-20`} value={local.esfera?.leftText || ""} onChange={e => setE("leftText", e.target.value)} />
      <label className="block text-xs font-semibold text-gray-500">Texto derecho</label>
      <textarea className={`${ta} h-20`} value={local.esfera?.rightText || ""} onChange={e => setE("rightText", e.target.value)} />

      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider pt-2 border-t">Metodología</p>
      <label className="block text-xs font-semibold text-gray-500">Título</label>
      <input className={inp} value={local.metodologia?.title || ""} onChange={e => setM("title", e.target.value)} />
      <label className="block text-xs font-semibold text-gray-500">Texto</label>
      <textarea className={`${ta} h-20`} value={local.metodologia?.text || ""} onChange={e => setM("text", e.target.value)} />

      <button className={btnPrimary} onClick={() => onSave(local)}><Save size={14} />Guardar</button>
    </div>
  )
}

// ─── ALIADOS ──────────────────────────────────────────────────────────────────
function AliadosEditor({ data, onSave }: { data: any; onSave: (v: any) => void }) {
  const [local, setLocal] = useState(data)
  const list: string[] = local.aliados?.list || []

  const updateList = (i: number, val: string) => {
    const next = [...list]; next[i] = val
    setLocal((p: any) => ({ ...p, aliados: { ...p.aliados, list: next } }))
  }
  const addItem = () => setLocal((p: any) => ({ ...p, aliados: { ...p.aliados, list: [...(p.aliados?.list || []), ""] } }))
  const removeItem = (i: number) => setLocal((p: any) => ({ ...p, aliados: { ...p.aliados, list: p.aliados.list.filter((_: any, idx: number) => idx !== i) } }))

  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold text-gray-500">Texto principal</label>
      <textarea className={`${ta} h-20`} value={local.aliados?.leftText || ""} onChange={e => setLocal((p: any) => ({ ...p, aliados: { ...p.aliados, leftText: e.target.value } }))} />
      <p className="text-xs font-semibold text-gray-500">Lista de aliados</p>
      {list.map((li, i) => (
        <div key={i} className="flex gap-2">
          <input className={inp} value={li} onChange={e => updateList(i, e.target.value)} />
          <button className={btnDanger} onClick={() => removeItem(i)}><Trash2 size={14} /></button>
        </div>
      ))}
      <div className="flex gap-2">
        <button className={btnGhost} onClick={addItem}><Plus size={14} />Agregar</button>
        <button className={btnPrimary} onClick={() => onSave(local)}><Save size={14} />Guardar</button>
      </div>
    </div>
  )
}

// ─── RESEARCH ─────────────────────────────────────────────────────────────────
function ResearchEditor({ research, fullResearch, onSave }: { research: any; fullResearch: any[]; onSave: (r: any, fr: any) => void }) {
  const [items, setItems] = useState<any[]>(research?.items || [])
  const [full, setFull] = useState<any[]>(fullResearch || [])
  const [form, setForm] = useState({ name: "", role: "", bio: "", image: "", title: "", description: "", date: "" })

  const add = () => {
    if (!form.title && !form.name) return
    const newItem = { id: Date.now().toString(), title: form.title || form.name, description: form.description || form.bio, date: form.date, link: "#", dynamic: true }
    const newFull = { person: { name: form.name, role: form.role, bio: form.bio, image: form.image }, project: { title: form.title, description: form.description, date: form.date } }
    const ni = [...items, newItem]; const nf = [...full, newFull]
    setItems(ni); setFull(nf)
    setForm({ name: "", role: "", bio: "", image: "", title: "", description: "", date: "" })
    onSave({ items: ni }, nf)
  }

  const remove = (i: number) => {
    const ni = items.filter((_, idx) => idx !== i); const nf = full.filter((_, idx) => idx !== i)
    setItems(ni); setFull(nf); onSave({ items: ni }, nf)
  }

  return (
    <div className="space-y-4">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nueva investigación</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div><label className="text-xs text-gray-500">Nombre investigador</label>
          <input className={inp} value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
        <div><label className="text-xs text-gray-500">Cargo</label>
          <input className={inp} value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))} /></div>
        <div><label className="text-xs text-gray-500">Título del proyecto</label>
          <input className={inp} value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} /></div>
        <div><label className="text-xs text-gray-500">Fecha</label>
          <input className={inp} value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} /></div>
        <div><label className="text-xs text-gray-500">URL imagen</label>
          <input className={inp} value={form.image} onChange={e => setForm(p => ({ ...p, image: e.target.value }))} /></div>
      </div>
      <div><label className="text-xs text-gray-500">Biografía</label>
        <textarea className={`${ta} h-20`} value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} /></div>
      <div><label className="text-xs text-gray-500">Descripción del proyecto</label>
        <textarea className={`${ta} h-20`} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} /></div>
      <button className={btnPrimary} onClick={add}><Plus size={14} />Agregar investigación</button>

      {items.length > 0 && (
        <div className="mt-2 space-y-2">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Registradas ({items.length})</p>
          {items.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
              <div><p className="font-medium text-sm text-[#01252c]">{item.title}</p>
                <p className="text-xs text-gray-400">{item.date}</p></div>
              <button className={btnDanger} onClick={() => remove(i)}><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── PARTICIPATION ────────────────────────────────────────────────────────────
function ParticipationEditor({ data, onSave }: { data: any; onSave: (v: any) => void }) {
  const [events, setEvents] = useState<any[]>(data?.events || [])
  const [form, setForm] = useState({ title: "", date: "", description: "" })

  const add = () => {
    if (!form.title) return
    const next = [...events, { ...form }]
    setEvents(next); setForm({ title: "", date: "", description: "" }); onSave({ events: next })
  }
  const remove = (i: number) => {
    const next = events.filter((_, idx) => idx !== i); setEvents(next); onSave({ events: next })
  }

  return (
    <div className="space-y-3">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nueva participación</p>
      <div><label className="text-xs text-gray-500">Título del evento</label>
        <input className={inp} value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} /></div>
      <div><label className="text-xs text-gray-500">Fecha</label>
        <input className={inp} value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} /></div>
      <div><label className="text-xs text-gray-500">Descripción</label>
        <textarea className={`${ta} h-20`} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} /></div>
      <button className={btnPrimary} onClick={add}><Plus size={14} />Agregar</button>

      {events.length > 0 && (
        <div className="mt-2 space-y-2">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Registradas ({events.length})</p>
          {events.map((ev, i) => (
            <div key={i} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
              <div><p className="font-medium text-sm text-[#01252c]">{ev.title}</p>
                <p className="text-xs text-gray-400">{ev.date}</p></div>
              <button className={btnDanger} onClick={() => remove(i)}><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── EXTRA ITEMS ──────────────────────────────────────────────────────────────
function ExtraItemsEditor({ items, onSave }: { items: any[]; onSave: (items: any[]) => void }) {
  const [list, setList] = useState<any[]>(items)
  const [form, setForm] = useState({ title: "", text: "" })

  const add = () => {
    if (!form.title) return
    const next = [...list, { ...form }]; setList(next); setForm({ title: "", text: "" }); onSave(next)
  }
  const remove = (i: number) => {
    const next = list.filter((_, idx) => idx !== i); setList(next); onSave(next)
  }

  return (
    <div className="space-y-3">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nueva entrada</p>
      <div><label className="text-xs text-gray-500">Título</label>
        <input className={inp} value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} /></div>
      <div><label className="text-xs text-gray-500">Texto</label>
        <textarea className={`${ta} h-20`} value={form.text} onChange={e => setForm(p => ({ ...p, text: e.target.value }))} /></div>
      <button className={btnPrimary} onClick={add}><Plus size={14} />Agregar</button>

      {list.length > 0 && (
        <div className="mt-2 space-y-2">
          {list.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
              <p className="font-medium text-sm text-[#01252c]">{item.title}</p>
              <button className={btnDanger} onClick={() => remove(i)}><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}