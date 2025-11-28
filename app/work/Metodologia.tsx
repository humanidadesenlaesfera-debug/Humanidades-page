"use client"
export default function Metodologia() {
    return (
        <>
            <div className="w-full py-20 px-8 text-center">
                <h2 className="text-4xl font-title font-bold text-[#01121A] mb-6">
                    Metodología
                </h2>           
            </div>

            <div className="w-full px-8 text-center max-w-6xl mx-auto">
                <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5">
                    Para comprender un volumen de información tan amplio y heterogéneo como el que circula 
                    hoy en la esfera pública, el proyecto recurre a las Humanidades Digitales, un campo que 
                    combina saberes de distintas disciplinas, desde la lingüística y la filosofía hasta la 
                    estadística, la ciencia de datos y la informática.
                </p>

                <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5">
                    Este enfoque permite que, desde el proyecto, se puedan gestionar repositorios en múltiples 
                    formatos y analizar grandes conjuntos de textos mediante técnicas propias del Big Data y 
                    del Procesamiento del Lenguaje Natural, que identifican patrones semánticos, relaciones 
                    conceptuales o variaciones en el tono afectivo de los discursos.          
                </p>

                <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5"> 
                    A la vez, los métodos interpretativos tradicionales de las humanidades serán claves para 
                    trabajar con los corpus digitales seleccionados, articulando así la lectura crítica con 
                    herramientas computacionales. 
                </p>

                <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed">
                    En síntesis, esta iniciativa busca ofrecer una mirada profunda y actualizada 
                    sobre cómo se configuran los discursos que orientan la vida social, y cómo las 
                    humanidades y las tecnologías pueden trabajar juntas para comprenderlos mejor.            
                </p>
            </div>

    <section className="py-20 px-6 max-w-7xl mx-auto">

        <h2 className="text-center text-2xl md:text-3xl font-title font-bold text-[#01121A] mb-16">
            Proceso
        </h2>

        <div className="relative">

            {/* Contenedor de tarjetas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-12 relative z-10">

            {/* TARJETA BASE */}
            {[ 
                {
                num: "1.",
                title: "Extracción",
                text: "Para la caracterización de los discursos en la esfera pública mediante Humanidades Digitales, este proyecto se apoya en técnicas de procesamiento de texto y Lenguaje Natural, integradas en una adaptación del modelo CRISP-DM. El proceso inicia con la extracción de datos, donde se emplean herramientas de visión computacional, para reunir y estructurar la información."
                },
                {
                num: "2.",
                title: "Preprocesamiento",
                text: "Luego se hace el preprocesamiento, en el que los textos se depuran y se transforman en representaciones numéricas, de modo que el corpus quede en condiciones óptimas para el análisis computacional."
                },
                {
                num: "3.",
                title: "Procesamiento",
                text: "En la fase de procesamiento, los datos se convierten en vectores o matrices que permiten captar patrones relevantes del discurso."
                },
                {
                num: "4.",
                title: "Visualización y análisis",
                text: "Finalmente, la etapa de visualización y análisis traduce los resultados en formas interpretables que facilitarán la comprensión de temas, relaciones y dinámicas discursivas dentro del corpus."
                }
            ].map((item, index) => (
                <div 
                key={index}
                className="group bg-[#26201F] rounded-2xl p-6 md:p-8 shadow-xl border border-[#aa5806]/40 
                transition duration-500 hover:-translate-y-2 hover:border-[#aa5806] relative max-w-full overflow-hidden"
                >

                {/* Punto conector (solo en desktop y no para la última tarjeta) */}
                {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-6 w-4 h-4 rounded-full bg-[#aa5806]"></div>
                )}

                {/* Número */}
                <p className="text-[#aa5806] font-title text-xl mb-2 font-bold">
                    {item.num}
                </p>

                {/* Título — corregido para NO desbordar */}
                <h3 className="text-xl md:text-2xl font-title font-bold text-[#aa5806] mb-4 leading-tight break-words">
                    {item.title}
                </h3>

                {/* Texto — corregido */}
                <p className="text-[#E8D7A4] font-body leading-relaxed text-sm md:text-base break-words">
                    {item.text}
                </p>
                </div>
            ))}

            </div>
        </div>

        </section>

            <div className="w-full py-20 px-8 bg-[#ffeab0] text-center justify-center">
                <h2 className="text-4xl font-title font-bold text-[#01121A] mb-6">
                    Presentación corpus
                </h2>           
            </div>

            <div className="w-full px-8 text-center max-w-6xl mx-auto">
                <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5">
                    El proyecto trabaja actualmente con un corpus construido a partir de columnas de opinión 
                    publicadas en El Espectador, Semana y El Tiempo, tres de los medios más influyentes en 
                    Colombia. Estas columnas se obtienen mediante técnicas de web scraping, un procedimiento 
                    que implica la revisión de aspectos legales y éticos
                </p>

                <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5">
                    Por ello, el equipo avanza bajo las recomendaciones del Comité de Ética de la Universidad 
                    EAFIT, garantizando el uso responsable de la información y la firma de cláusulas de 
                    confidencialidad cuando sea necesario. Este proceso adquiere especial importancia ante 
                    la posibilidad de que algunos sitios modifiquen o restrinjan su acceso en el futuro, lo 
                    que hace urgente asegurar la preservación del material.
                </p>

                <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5"> 
                    La selección temporal, 2019, 2020 y 2021, responde al impacto que tuvo la pandemia de COVID-19 
                    en la esfera pública colombiana. Estos años concentran transformaciones significativas en los 
                    modos de comunicar, interpretar y debatir asuntos de interés colectivo.
                </p>

                <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5">
                    Las columnas publicadas en este periodo en las páginas web de los medios mencionados permiten 
                    observar cómo la literatura, la ciencia y el vocabulario asociado a ambas áreas emergen y 
                    dialogan en el espacio mediático.
                </p>

                <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed mb-5">
                    El corpus busca identificar menciones a obras, autores y lugares literarios, así como rastrear 
                    el uso de conceptos científicos que circularon en un momento de crisis sanitaria global. En 
                    conjunto, esta selección ofrece un material privilegiado para estudiar la manera en que distintos 
                    discursos se entrelazan y configuran la conversación pública en Colombia.                
                </p>

                <p className="text-base md:text-lg font-poppins text-[#01121A]/90 leading-relaxed">
                    En los próximos años, el proyecto integrará otros corpus textuales.                
                </p>
            </div>
        </>
    )
}