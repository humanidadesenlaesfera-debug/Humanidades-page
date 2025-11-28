"use client"

export default function Aliados() {
  return (
    <section className="w-full flex flex-col md:flex-row min-h-[450px]">

      {/* CUADRO IZQUIERDO */}
      <div className="bg-[#26201F] shadow-xl rounded-xl p-10 w-full md:w-1/2 border border-[#E8D7A4]/30 flex items-center">
        <p className="text-base text-[#E8D7A4] font-body leading-relaxed text-center mx-auto">
          El proyecto reúne un equipo interdisciplinario de docentes e investigadores de
          varias escuelas académicas de la Universidad EAFIT.
        </p>
      </div>

      {/* INFORMACIÓN DERECHA */}
      <div className="flex-1 bg-[#fffbf0] p-10 flex items-center">
        <div className="max-w-xl">
          <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-4">
            Como aliados académicos se articulan diversos semilleros y programas:
          </p>

          <ul className="list-disc list-inside text-lg font-body text-[#01121A]/90 leading-relaxed mb-4">
            <li>Semillero en Narrativa y Hermenéutica Literaria</li>
            <li>Semillero en Poética y Traducción</li>
            <li>Maestría en Estudios Humanísticos</li>
            <li>Doctorado en Humanidades</li>
          </ul>

          <p className="text-lg font-body text-[#01121A]/90 leading-relaxed">
            Estos espacios aportan talento estudiantil y capacidad investigativa.
          </p>
        </div>
      </div>
    </section>
  )
}
