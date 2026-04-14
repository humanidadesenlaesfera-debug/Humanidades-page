"use client"

import { useEffect, useState } from "react"
import { getSection } from "@/lib/data-store"
 
export default function Aliados() {
  const [about, setAbout] = useState<any>(() => getSection("aboutUs"))

  useEffect(() => {
    const onChange = () => setAbout(getSection("aboutUs"))
    window.addEventListener("storage", onChange)
    window.addEventListener("focus", onChange)
    return () => {
      window.removeEventListener("storage", onChange)
      window.removeEventListener("focus", onChange)
    }
  }, [])

  const aliados = about?.aliados || {}

  return (
    <section className="w-full flex flex-col md:flex-row min-h-[450px]">
      <div className="bg-[#26201F] shadow-xl rounded-xl p-10 w-full md:w-1/2 border border-[#E8D7A4]/30 flex items-center">
        <p className="text-base text-[#E8D7A4] font-body leading-relaxed text-center mx-auto">
          {aliados.leftText}
        </p>
      </div>

      <div className="flex-1 bg-[#fffbf0] p-10 flex items-center">
        <div className="max-w-xl">
          <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-4">
            Como aliados académicos se articulan diversos semilleros y programas:
          </p>

          <ul className="list-disc list-inside text-lg font-body text-[#01121A]/90 leading-relaxed mb-4">
            {(aliados.list || []).map((li: string, i: number) => (
              <li key={i}>{li}</li>
            ))}
          </ul>

          <p className="text-lg font-body text-[#01121A]/90 leading-relaxed">
            Estos espacios aportan talento estudiantil y capacidad investigativa.
          </p>
        </div>
      </div>
    </section>
  )
}
