"use client"

import { useEffect, useState } from "react"
import { getSection } from "@/lib/data-store"
 
export default function EsferaPublica() {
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

  const left = about?.esfera || {}

  return (
    <section className="flex flex-col md:flex-row min-h-[400px]">
      <div className="flex-1 bg-[#E8D7A4] flex items-center justify-center p-10">
        <div className="max-w-md text-left">
          <h2 className="text-3xl font-title font-bold text-[#01121A] mb-4">
            {left.leftTitle}
          </h2>

          <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mb-4">
            {left.leftText}
          </p>
        </div>
      </div>

      <div className="flex-1 bg-[#CA6702] flex items-center justify-center p-10">
        <div className="max-w-md text-left">
          <p className="text-base md:text-lg font-body text-white/90 leading-relaxed mb-4">
            {left.rightText}
          </p>
        </div>
      </div>
    </section>
  )
}
