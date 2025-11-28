import { getSection } from "@/lib/data-store"
import EditToggle from "@/components/admin/admin-toggle"
import CienciaAddForm from "@/components/admin/editors/ciencia-editor"



export default function Ciencia() {
  const extra = getSection("extraCiencia")

  return (
    <>  
     <section className="relative w-full min-h-screen flex items-center justify-center text-center">
    <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url('/ciencia.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />
       {/* Contenido con overlay */}
<div className="relative z-10 px-6">
  <div className="
    bg-gray/40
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
      Ciencia y Tecnología
    </h1>


  </div>
</div>
    
      </section>

      {/* 🔹 CONTENIDO POST HERO */}
      <section className="max-w-4xl mx-auto py-20 px-6 text-left">

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Desde la historia cultural, la ciencia no se define por una única fórmula, sino por la manera en que sus prácticas y discursos viajan, se reinterpretan y son apropiados en distintos contextos.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Los científicos producen conocimiento mediante métodos rigurosos, pero también construyen formas de hablar sobre el mundo: metáforas, modelos y estilos de comunicación que ayudan a explicar fenómenos y que, con el tiempo, se integran a la cultura.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Estas formas discursivas, así como las prácticas experimentales, cruzan fronteras y aparecen en la literatura, la educación o los medios, dando lugar a nuevas narrativas, géneros y modos de comprender la realidad. La ciencia, entonces, se entiende como un fenómeno social en continuo movimiento, cuya circulación moldea nuestra manera de pensar y narrar el mundo.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            La ciencia busca comprender fenómenos a través de métodos sistemáticos y validados por comunidades académicas.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            La técnica es el saber hacer: procedimientos que permiten ejecutar acciones de forma eficaz. La tecnología surge al combinar conocimiento científico y técnica para resolver problemas mediante herramientas o sistemas diseñados.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Finalmente, el objeto técnico es el producto concreto de ese proceso, aquello que usamos en la vida cotidiana y que materializa esa interacción entre saberes.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Estas distinciones permiten analizar cómo ideas, prácticas y dispositivos circulan en la esfera pública y cómo cada uno influye en la construcción de sentidos sobre ciencia y tecnología.        
        </p>

        <div>
        <h3 className="text-3xl font-title text-[#01252c] mb-6">
            ¿Cómo se articula la ciencia y la tecnología al proyecto?        
        </h3>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            En el campo de la ciencia y la tecnología, el proyecto analiza cómo ideas, conceptos y prácticas científicas circulan fuera de sus comunidades especializadas y se integran en discursos públicos más amplios.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Estos desplazamientos generan metáforas, modelos explicativos y estilos de hablar que influyen en cómo la ciudadanía entiende fenómenos como la conciencia, la inteligencia artificial o los avances biomédicos. También se estudia cómo las representaciones sociales de la tecnología, sus promesas de progreso, pero también sus riesgos y dilemas, afectan la forma en que se percibe su impacto en la vida cotidiana.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Observar estas dinámicas permite identificar cómo la ciencia participa en la configuración de valores, temores y expectativas colectivas, y cómo esos imaginarios repercuten en la recepción pública del conocimiento científico.        
        </p>

        </div>
      </section>
        {extra.items.length > 0 && (
  <section className="max-w-6xl mx-auto py-20 px-6">
    
    <h2 className="text-4xl font-title text-[#01252c] mb-10">
      Más Contenidos de Ciencia
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
      {extra.items.map((item: any) => (
        <div 
          key={item.id} 
          className="bg-white shadow-xl rounded-2xl p-8 border border-[#aa5806]/40"
        >
          <h3 className="text-2xl font-title text-[#01121A] mb-4">
            {item.title}
          </h3>

          <p className="text-lg text-[#01121A]/90 leading-relaxed mb-6">
            {item.text}
          </p>

          {item.image && (
            <img 
              src={item.image}
              alt=""
              className="w-full rounded-lg shadow-md"
            />
          )}
        </div>
      ))}
    </div>

  </section>
)}
  <EditToggle>
  <CienciaAddForm />
</EditToggle>
    </>
  )
}