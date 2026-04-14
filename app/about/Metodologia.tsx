"use client"

import { useEffect, useState } from "react"
import { getSection } from "@/lib/data-store"
 
export default function Metodologia() {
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

  const meta = about?.metodologia || {}

  return (
    <section className="w-full py-20 px-8 bg-[#fffbf0] text-center">
      <h2 className="text-3xl font-title font-bold text-[#01121A] mb-6">{meta.title}</h2>

      <p className="text-lg max-w-3xl mx-auto font-body text-[#01121A]/90 leading-relaxed">
        {meta.text}
      </p>
    </section>
  )
}
