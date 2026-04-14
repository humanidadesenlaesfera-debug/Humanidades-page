"use client"

import { useEffect, useState } from "react"
import { getSection } from "@/lib/data-store"
 
export default function Hero() {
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

  const hero = about?.hero || {}

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center text-center">
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: `url('${hero.image || "/work.png"}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      />

      <div className="relative z-10 px-6">
        <div className="bg-gray/40 md:bg-gray/30 backdrop-blur-md px-6 md:px-10 py-8 md:py-12 rounded-2xl max-w-3xl mx-auto border border-white/10 shadow-xl">
          <h1 className="text-4xl md:text-7xl font-title text-[#fff5d9] drop-shadow-lg">
            {hero.title}
          </h1>

          <p className="text-lg md:text-xl text-[#fff5d9]/90 mt-6 font-body">
            {hero.subtitle}
          </p>
        </div>
      </div>
    </section>
  )
}
