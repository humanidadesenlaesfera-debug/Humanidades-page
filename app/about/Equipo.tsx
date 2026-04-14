"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { getSection } from "@/lib/data-store"
 
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function Equipo() {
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

  const members = (about?.team?.members || []) as any[]

  return (
    <>
      <div className="relative z-10 max-w-4xl px-6 mx-auto text-center mb-10">
        <h1 className="text-5xl md:text-7xl font-title text-[#01121A] drop-shadow-lg">Equipo de Investigación</h1>
      </div>

      <section className="py-20 px-6 max-w-6xl mx-auto space-y-16">
        {members.map((m, idx) => (
          <motion.div
            key={idx}
            className={`flex flex-col md:flex-row items-center md:items-start gap-20 ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <div className="flex-shrink-0">
              <img
                src={m.image || "/equipo1.jpg"}
                alt={m.name}
                className="w-78 h-78 md:w-110 md:h-110 rounded-full border-2 border-[#099396] shadow-xl object-cover"
              />
            </div>

            <div className="md:flex-1 text-left md:text-right">
              <h3 className="text-3xl md:text-4xl font-title font-bold mb-2 text-[#01121A]">{m.name}</h3>
              <span className="font-semibold">{m.role}</span>

              <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mt-2">{m.bio}</p>

              {m.email && (
                <a href={`mailto:${m.email}`} className="text-[#CA6702] font-body underline hover:text-[#099396] transition mt-3 block">{m.email}</a>
              )}
            </div>
          </motion.div>
        ))}
      </section>
    </>
  )
}
