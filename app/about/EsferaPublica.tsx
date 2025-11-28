"use client"

export default function EsferaPublica() {
  return (
    <section className="flex flex-col md:flex-row min-h-[400px]">

      {/* MITAD IZQUIERDA (Beige) */}
      <div className="flex-1 bg-[#E8D7A4] flex items-center justify-center p-10">
        <div className="max-w-md text-left">
          <h2 className="text-3xl font-title font-bold text-[#01121A] mb-4">
            La esfera pública
          </h2>

          <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mb-4">
            Es un espacio donde confluyen <span className="font-semibold">opiniones, saberes, controversias y valores</span>, 
            y donde los discursos moldean percepciones colectivas.
          </p>

          <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed">
            Sin embargo, aún se sabe poco sobre cómo interactúan entre sí y cómo se transforman por los medios y 
            los acontecimientos históricos.
          </p>
        </div>
      </div>

      {/* MITAD DERECHA (Naranja) */}
      <div className="flex-1 bg-[#CA6702] flex items-center justify-center p-10">
        <div className="max-w-md text-left">
          <p className="text-base md:text-lg font-body text-white/90 leading-relaxed mb-4">
            <span className="font-semibold">Frente a este reto</span>, el proyecto articula métodos clásicos de las humanidades 
            —interpretación textual, análisis discursivo, crítica literaria y filosófica—
            con metodologías de las Humanidades Digitales.
          </p>

          <p className="text-base md:text-lg font-body text-white/90 leading-relaxed mb-4">
            Esta integración permite analizar datos masivos, detectar patrones y observar transformaciones discursivas.
          </p>

          <p className="text-base md:text-lg font-body text-white/90 leading-relaxed">
            Su relevancia aumenta en un contexto de aceleración informativa y reconfiguración de la opinión pública.
          </p>
        </div>
      </div>
    </section>
  )
}
