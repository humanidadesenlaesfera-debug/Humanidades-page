"use client"

export default function Contexto() {
    return(
        <main className="min-h-screen font-body" >
          <section className="relative w-full min-h-screen flex items-center justify-center text-center">
    <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url('/trabajo.png')`,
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
      Nuestro Trabajo
    </h1>


  </div>
</div>
    
      </section>


    <div className="w-full py-12">
        <div className="max-w-3xl mx-auto px-6 text-left">

          <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mb-4">
            La pertinencia de esta iniciativa radica en que las plataformas digitales han transformado 
            la esfera pública y las formas en que se debaten y configuran las ideas. Los discursos ya no 
            pertenecen solo a sus comunidades de origen: se reinterpretan, se mezclan y adquieren nuevos 
            sentidos a medida que transitan por redes sociales, medios y repositorios digitales.
          </p>

          <p className="text-base md:text-lg font-title text-[#01121A]/90 leading-relaxed mb-4">
            Los discursos ya no pertenecen solo a sus comunidades de origen:
          </p>

          <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mb-5">
            se reinterpretan, se mezclan y adquieren nuevos 
            sentidos a medida que transitan por redes sociales, medios y repositorios digitales.
          </p>
        </div>
      </div>
                <div className="w-full py-20 px-8 bg-[#ffeab0] text-center">
            <p className="text-base md:text-lg font-title text-[#01121A]/90 leading-relaxed">
                Comprender esos procesos es fundamental para interpretar fenómenos contemporáneos como 
                la recepción de la ciencia, las narrativas sobre tecnología o el papel social de la literatura.
            </p>
        </div>

            <div className="w-full py-20 px-8 text-left max-w-6xl mx-auto">
            <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5">
                Este proyecto nace de la necesidad de comprender cómo los discursos literarios, 
                científicos y tecnológicos influyen hoy en la manera en que una sociedad define 
                lo que considera aceptable. En un entorno donde la información circula de forma 
                masiva y acelerada, analizar estos discursos exige combinar la tradición analítica 
                de las humanidades con herramientas digitales capaces de procesar grandes volúmenes 
                de datos.
            </p>

            <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5">
                El proyecto también responde a un interés institucional por fortalecer las Humanidades 
                Digitales y crear capacidades de análisis interdisciplinario. Esto incluye el desarrollo
                de:           
            </p>

            <ul className="list-disc list-inside text-base text-left md:text-lg font-Poppins text-[#01121A]/90 leading-relaxed mb-5">
                <li>Archivos digitales.</li>
                <li>La articulación de semilleros y programas de formación avanzada.</li>
                <li>El uso de metodologías que integran lectura crítica.</li>
                <li>Modelamiento computacional.</li>
                <li>Análisis del discurso.</li>
            </ul>
            <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5"> 
                Con ello, la universidad amplía su potencial para generar 
                conocimiento relevante y aportar a la reflexión pública de manera informada y rigurosa. 
            </p>

            <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed">
                En síntesis, esta iniciativa busca ofrecer una mirada profunda y actualizada 
                sobre cómo se configuran los discursos que orientan la vida social, y cómo las 
                humanidades y las tecnologías pueden trabajar juntas para comprenderlos mejor.            
            </p>
        </div>

        <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-center text-4xl font-title font-bold text-[#01121A] mb-12">
            Temas Principales
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
            
            {/* TARJETA 1 — Esfera Pública */}
            <div className="group p-8 rounded-2xl bg-[#01252c] backdrop-blur-md 
            border border-[#01252c]/40 shadow-xl hover:-translate-y-2 transition-all duration-500">
            
            <h3 className="text-2xl font-title text-[#aa5806] mb-4 font-bold">
                Esfera Pública
            </h3>

            <p className="text-[#E8D7A4] font-body leading-relaxed mb-6">
                Es el espacio social donde la ciudadanía debate asuntos de interés colectivo, 
                diferente tanto de la vida privada como de la gestión gubernamental.
            </p>

            <a
                href="/tema/esferaPublica"
                className="inline-block px-5 py-2 bg-[#aa5806] text-white rounded-lg 
                hover:bg-[#01252c] transition font-body"
            >
                Leer más
            </a>
            </div>

            {/* TARJETA 2 — Literatura */}
            <div className="group p-8 rounded-2xl bg-[#01252c] backdrop-blur-md 
            border border-[#01252c]/40 shadow-xl hover:-translate-y-2 transition-all duration-500">

            <h3 className="text-2xl font-title text-[#aa5806] mb-4 font-bold">
                Literatura
            </h3>

            <p className="text-[#E8D7A4] font-body leading-relaxed mb-6">
                Se entiende como un archivo vivo de obras, prácticas creativas y experiencias 
                de lectura que dialogan con el mundo y con la tradición cultural.
            </p>

            <a
                href="/tema/literatura"
                className="inline-block px-5 py-2 bg-[#aa5806] text-white rounded-lg 
                hover:bg-[#01252c] transition font-body"
            >
                Leer más
            </a>
            </div>

            {/* TARJETA 3 — Ciencia y Tecnología */}
            <div className="group p-8 rounded-2xl bg-[#01252c] backdrop-blur-md 
            border border-[#aa5806]/40 shadow-xl hover:-translate-y-2 transition-all duration-500">

            <h3 className="text-2xl font-title text-[#aa5806] mb-4 font-bold">
                Ciencia y Tecnología
            </h3>

            <p className="text-[#E8D7A4] font-body leading-relaxed mb-6">
                La ciencia se entiende como un conjunto de prácticas y discursos que circulan 
                socialmente; la técnica es el saber hacer, la tecnología su aplicación, y el objeto 
                técnico su resultado.
            </p>

            <a
                href="/tema/ciencia"
                className="inline-block px-5 py-2 bg-[#aa5806] text-white rounded-lg 
                hover:bg-[#01252c] transition font-body"
            >
                Leer más
            </a>
            </div>

        </div>
        </section>

        
  
        </main>
    )
}