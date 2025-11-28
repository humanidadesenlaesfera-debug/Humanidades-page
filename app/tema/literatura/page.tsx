import { getSection } from "@/lib/data-store"
import EditToggle from "@/components/admin/admin-toggle"
import LiteraturaAddForm from "@/components/admin/editors/literatura-editor"



export default function Literatura() {
  const extra = getSection("extraLiteratura")
  return (
    <>  
     {/* 🔶 HERO CINEMÁTICO */}
      <section className="relative w-full min-h-screen flex items-center justify-center text-center">
        {/* Fondo sólido SOLO en celular */}
  <div className="absolute inset-0 bg-[#aa5806] md:bg-transparent z-10"></div>
     <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url('/literatura.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />

        {/* Contenido con overlay */}
<div className="relative z-10 px-6">
  <div className="
    bg-gray/20 
    md:bg-gray/30
    backdrop-blur-md 
    px-6 md:px-10 
    py-8 md:py-12 
    rounded-2xl 
    max-w-3xl 
    mx-auto
    border border-white/10 
    shadow-xl
  ">
    <h1 className="text-4xl md:text-7xl font-title text-[#fff5d9] drop-shadow-lg">
      Literatura
    </h1>

  
  </div>
</div>

      </section>

      {/* 🔹 CONTENIDO POST HERO */}
      <section className="max-w-4xl mx-auto py-20 px-6 text-left">
        <h3 className="text-3xl font-title text-[#01252c] mb-6">
          ¿Qué entendemos por literatura en el proyecto?
        </h3>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Este proyecto se enfoca específicamente en las artes literarias. A partir de este foco, la literatura se entiende como un archivo vivo y plural que recoge, a lo largo del tiempo, los modos en que las sociedades imaginan, narran y debaten sus experiencias. Este archivo se compone principalmente de obras escritas, pero también incluye todo lo que rodea su creación y su recepción:        
        </p>

        <ul className="list-disc list-inside text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            <li>las subjetividades de los autores.</li>
            <li>sus redes de influencia.</li>
            <li>los contextos históricos y culturales de producción.</li>
            <li>las prácticas de mediación editorial.</li>
            <li>los múltiples caminos por los cuales los lectores interpretan, discuten y resignifican los textos.</li>
        </ul>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Las obras, núcleo de este universo, dialogan al mismo tiempo con el mundo y con la tradición literaria, reescribiendo temas, formas y recursos que se transforman con cada nueva lectura.        
        </p>

        <div>
        <h3 className="text-3xl font-title text-[#01252c] mb-6">
            ¿Cómo se articula la literatura al proyecto?        
        </h3>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Para estudiar la presencia de la literatura en la esfera pública, el proyecto analiza cómo obras, autores, personajes o lugares literarios aparecen en los discursos colectivos, especialmente en formatos como columnas de opinión u otros medios de participación ciudadana.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            En el ámbito literario, el proyecto busca comprender cómo la creación y la crítica intervienen activamente en la conversación pública. Las obras y sus lecturas pueden cuestionar perspectivas dominantes, abrir debates éticos y ofrecer marcos simbólicos para interpretar asuntos colectivos.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Al mismo tiempo, el clima de opinión y las dinámicas de la esfera pública influyen en qué temas se escriben, cómo se reciben las obras y qué valoraciones críticas ganan relevancia.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Observar esta doble vía, la manera en que la literatura incide en la esfera pública y la forma en que esta moldea su producción y recepción, permite entender el papel que la ficción y la crítica tienen en la configuración de lo social.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Gracias a las herramientas de las Humanidades Digitales como la codificación de textos, el análisis masivo de obras y la visualización de redes de influencia, hoy es posible rastrear cómo circulan los géneros, cómo se conforman los cánones y cómo se consolidan procesos de legitimación cultural que antes quedaban ocultos.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Estos métodos amplían la forma de entender la literatura: no ya como un conjunto aislado de obras, sino como un tejido dinámico que participa activamente en la vida social, influye en la esfera pública y revela patrones culturales que emergen al analizar grandes corpus digitales.        
        </p>
        </div>
      </section>

      {extra.items.length > 0 && (
  <section className="max-w-6xl mx-auto py-20 px-6">
    
    <h2 className="text-4xl font-title text-[#01252c] mb-10">
      Más Contenidos de Literatura
    </h2>

    <div className="grid grid-cols-1 gap-10">
      
      {extra.items.map((item: any) => (
        <div 
          key={item.id}
          className="bg-white shadow-xl rounded-2xl p-8 border border-[#aa5806]/40"
        >
          <h3 className="text-2xl font-title text-[#01121A] mb-3">
            {item.title}
          </h3>

          <p className="text-lg text-[#01121A]/90 leading-relaxed">
            {item.text}
          </p>
        </div>
      ))}

    </div>

  </section>
)}
  <EditToggle>
  <LiteraturaAddForm />
  </EditToggle>
    </>
  )
}