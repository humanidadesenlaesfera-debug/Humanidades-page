import { getSection } from "@/lib/data-store"
import EditToggle from "@/components/admin/admin-toggle"
import EsferaAddForm from "@/components/admin/editors/esfera-editor"


export default function EsferaPublica() {
  const extra = getSection("extraEsferaPublica")
  return (
    <>  
    <section className="relative w-full min-h-screen flex items-center justify-center text-center">
    <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url('/esferaPublica.png')`,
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
      Esfera Pública
    </h1>


  </div>
</div>
    
      </section>

      {/* 🔹 CONTENIDO POST HERO */}
      <section className="max-w-4xl mx-auto py-20 px-6 text-left">
        <h3 className="text-3xl font-title text-[#01252c] mb-6">
          ¿Qué entendemos por esfera pública?
        </h3>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
          La esfera pública es el espacio social donde los ciudadanos debaten asuntos que afectan al conjunto de la sociedad. A diferencia de la esfera privada, centrada en intereses individuales; y de la esfera gubernamental, responsable de ejecutar políticas públicas; la esfera pública reúne las voces, prácticas y expresiones de la sociedad civil que reaccionan, discuten, cuestionan o respaldan decisiones colectivas.
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
          Allí caben desde la actividad de organizaciones y gremios hasta la lectura crítica de obras literarias o la circulación de contenidos digitales que moldean la forma en que las personas comprenden los asuntos de interés común. En esta dimensión social, lo público se construye día a día a través del intercambio de ideas y la intervención de múltiples actores.
        </p>

        <div>
        <h3 className="text-3xl font-title text-[#01252c] mb-6">
          ¿Cómo son los discursos de la esfera pública?
        </h3>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Los discursos que circulan en la esfera pública se caracterizan por su vocación colectiva: buscan ser comprensibles para la mayoría, apelan a valores compartidos y tratan temas que afectan a toda la comunidad        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Se distinguen de los discursos personales, centrados en la experiencia individual, y de los discursos técnicos, propios de especialistas, por su carácter emocional, su orientación al desacuerdo y su atención a coyunturas específicas. Mientras el discurso técnico procura precisión y consenso, el discurso público es polémico, abierto a la confrontación argumentativa y permeado por emociones que movilizan a las audiencias.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Esta dinámica discursiva es esencial en sociedades democráticas, donde la deliberación y el contraste de perspectivas son parte del ejercicio ciudadano.        
        </p>
        </div>

        <div>
        <h3 className="text-3xl font-title text-[#01252c] mb-6">
          Conceptos articulados a la investigación sobre la esfera pública
        </h3>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            Para estudiar la esfera pública es necesario preguntarse qué temas se consideran de interés colectivo, qué valores y fines se invocan, cómo se justifica emocionalmente una postura y cuáles son los desacuerdos que persisten en el tiempo.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed mb-8">
            También importa identificar qué lenguaje se utiliza, qué tipo de actos comunicativos predominan, como llamados a la acción, declaraciones o compromisos, y cómo se organizan las coyunturas que marcan el debate público.        
        </p>

        <p className="text-lg font-body text-[#01121A]/90 leading-relaxed">
            Estas preguntas permiten mapear la estructura discursiva de una sociedad en un momento determinado y analizar, por ejemplo, qué lugar ocupan la literatura, la ciencia o la tecnología dentro de sus conversaciones colectivas.        
        </p>
        </div>
      </section>

      {extra.items.length > 0 && (
  <section className="max-w-6xl mx-auto py-20 px-6">

    <h2 className="text-4xl font-title text-[#01252c] mb-10">
      Más Contenidos sobre Esfera Pública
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
        <EsferaAddForm />
      </EditToggle>
    </>
  )
}