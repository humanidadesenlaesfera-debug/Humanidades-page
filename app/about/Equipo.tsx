"use client"

import { motion } from "framer-motion"

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function Equipo() {
  return (
    <>
   <div className="relative z-10 max-w-4xl px-6 mx-auto text-center mb-10">
  <h1 className="text-5xl md:text-7xl font-title text-[#01121A] drop-shadow-lg">
    Equipo de Investigación
  </h1>
</div>

<section className="py-20 px-6 max-w-6xl mx-auto space-y-16">
  {/* ======================================
     PERSONA 1 - HORACIO MANRIQUE
     ====================================== */}
  <motion.div
    className="flex flex-col md:flex-row items-center md:items-start gap-20"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeInUp}
  >
    <div className="flex-shrink-0">
      <img
        src="/equipo1.jpg"
        alt="Horacio Manrique Tisnés"
        className="w-78 h-78 md:w-110 md:h-110 rounded-full border-2 border-[#099396] shadow-xl object-cover"
      />
    </div>

    <div className="md:flex-1 text-left">
      <h3 className="text-3xl md:text-4xl font-title font-bold mb-2 text-[#01121A]">
        Horacio Manrique Tisnés
      </h3>
      <span className="font-semibold">Investigador principal</span>

      <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mt-2">
        Psicólogo de la Universidad de Antioquia, magíster en Filosofía y doctor 
        en Psicología. Investiga decisión, deliberación, intuición, sabiduría 
        práctica y discurso institucional.
      </p>

      <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mt-2">
        Actualmente profesor e investigador de la Universidad EAFIT.
      </p>
      <span className="font-semibold text-base md:text-lg text-[#01121A]/90 leading-relaxed m">Correo:</span>
      <a
        href="mailto:hmanriqu@eafit.edu.co"
        className="text-[#CA6702] font-body underline hover:text-[#099396] transition mt-3 block"
      >
        hmanriqu@eafit.edu.co
      </a>
    </div>
  </motion.div>

  {/* ======================================
     PERSONA 2 - CARLOS SALAZAR
     ====================================== */}
  <motion.div
    className="flex flex-col md:flex-row-reverse items-center md:items-start gap-20"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeInUp}
  >
    <div className="flex-shrink-0">
      <img
        src="/equipo2.jpg"
        alt="Carlos Andrés Salazar Martínez"
        className="w-78 h-78 md:w-110 md:h-110 rounded-full border-2 border-[#CA6702] shadow-xl object-cover"
      />
    </div>

    <div className="md:flex-1 text-left md:text-right">
      <h3 className="text-3xl md:text-4xl font-title font-bold mb-2 text-[#01121A]">
        Carlos Andrés Salazar Martínez
      </h3>
      <span>Co-investigador</span>

      <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mt-2">
        Doctor en Humanidades y magíster en Hermenéutica Literaria. Combina estudios 
        culturales de la mente con procesamiento de lenguaje natural.
      </p>

      <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mt-2">
        Profesor e investigador de la Escuela de Administración de la Universidad EAFIT.
      </p>
      <span className="font-semibold text-base md:text-lg text-[#01121A]/90 leading-relaxed m">Correo:</span>

      <a
        href="mailto:casalaza@eafit.edu.co"
        className="text-[#CA6702] font-body underline hover:text-[#099396] transition mt-3 block"
      >
        casalaza@eafit.edu.co
      </a>
    </div>
  </motion.div>

  {/* ======================================
     PERSONA 3 - JÚLDER GÓMEZ
     ====================================== */}
  <motion.div
    className="flex flex-col md:flex-row items-center md:items-start gap-20"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeInUp}
  >
    <div className="flex-shrink-0">
      <img
        src="/equipo1.jpg"
        alt="Júlder Alexander Gómez Posada"
        className="w-78 h-78 md:w-110 md:h-110 rounded-full border-2 border-[#099396] shadow-xl object-cover"
      />
    </div>

    <div className="md:flex-1 text-left">
      <h3 className="text-3xl md:text-4xl font-title font-bold mb-2 text-[#01121A]">
        Júlder Alexander Gómez Posada
      </h3>
      <span>Co-investigador</span>

      <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mt-2">
        Doctor en Filosofía. Investiga filosofía de la acción, argumentación, 
        actos de habla y discurso institucional.
      </p>

      <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mt-2">
        Profesor del Departamento de Humanidades de la Universidad EAFIT.
      </p>
      <span className="font-semibold text-base md:text-lg text-[#01121A]/90 leading-relaxed m">Correo:</span>
      <a
        href="mailto:jgomezp5@eafit.edu.co"
        className="text-[#CA6702] underline hover:text-[#099396] transition mt-3 block"
      >
        jgomezp5@eafit.edu.co
      </a>
    </div>
  </motion.div>

  {/* ======================================
     PERSONA 4 - JUAN PABLO PINO
     ====================================== */}
  <motion.div
    className="flex flex-col md:flex-row-reverse items-center md:items-start gap-20"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeInUp}
  >
    <div className="flex-shrink-0">
      <img
        src="/Juan_Pablo_Pino.png"
        alt="Juan Pablo Pino Posada"
        className="w-78 h-78 md:w-110 md:h-110 rounded-full border-2 border-[#CA6702] shadow-xl object-cover"
      />
    </div>

    <div className="md:flex-1 text-left md:text-right">
      <h3 className="text-3xl md:text-4xl font-title font-bold mb-2 text-[#01121A]">
        Juan Pablo Pino Posada
      </h3>
      <span>Co-investigador</span>

      <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mt-2">
        Doctor en Literatura por la Universidad de Hamburgo. Profesor de teoría
        literaria y literatura comparada en EAFIT.
      </p>
      <span className="font-semibold text-base md:text-lg text-[#01121A]/90 leading-relaxed m">Correo:</span>
      <a
        href="mailto:jppinop@eafit.edu.co"
        className="text-[#CA6702] underline hover:text-[#099396] transition mt-3 block"
      >
        jppinop@eafit.edu.co
      </a>
    </div>
  </motion.div>

  {/* ======================================
     PERSONA 5 - JORGE ALBERTO URIBE
     ====================================== */}
  <motion.div
    className="flex flex-col md:flex-row items-center md:items-start gap-20"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeInUp}
  >
    <div className="flex-shrink-0">
      <img
        src="/equipo1.jpg"
        alt="Jorge Alberto Uribe Lozada"
        className="w-78 h-78 md:w-110 md:h-110 rounded-full border-2 border-[#099396] shadow-xl object-cover"
      />
    </div>

    <div className="md:flex-1 text-left">
      <h3 className="text-3xl md:text-4xl font-title font-bold mb-2 text-[#01121A]">
        Jorge Alberto Uribe Lozada
      </h3>
      <span>Co-investigador</span>

      <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mt-2">
        Doctor en Teoría de la Literatura por la Universidade de Lisboa. Especialista 
        en Fernando Pessoa, edición crítica y estudios comparados.
      </p>
      <span className="font-semibold text-base md:text-lg text-[#01121A]/90 leading-relaxed m">Correo:</span>
      <a
        href="mailto:jauribel@eafit.edu.co"
        className="text-[#CA6702] underline hover:text-[#099396] transition mt-3 block"
      >
        jauribel@eafit.edu.co
      </a>
    </div>
  </motion.div>

  {/* ======================================
     PERSONA 6 - BIVIANA SUÁREZ
     ====================================== */}
  <motion.div
    className="flex flex-col md:flex-row-reverse items-center md:items-start gap-20"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeInUp}
  >
    <div className="flex-shrink-0">
      <img
        src="/equipo2.jpg"
        alt="Biviana Marcela Suárez Sierra"
        className="w-78 h-78 md:w-110 md:h-110 rounded-full border-2 border-[#CA6702] shadow-xl object-cover"
      />
    </div>

    <div className="md:flex-1 text-left md:text-right">
      <h3 className="text-3xl md:text-4xl font-title font-bold mb-2 text-[#01121A]">
        Biviana Marcela Suárez Sierra
      </h3>
      <span>Co-investigadora</span>

      <p className="text-base md:text-lg font-body text-[#01121A]/90 leading-relaxed mt-2">
        Doctora en Ciencias con énfasis en Probabilidad y Estadística.  
        Profesora del Departamento de Matemáticas de EAFIT.
      </p>
      <span className="font-semibold text-base md:text-lg text-[#01121A]/90 leading-relaxed m">Correo:</span>
      <a
        href="mailto:bmsuarezs@eafit.edu.co"
        className="text-[#CA6702] underline hover:text-[#099396] transition mt-3 block"
      >
        bmsuarezs@eafit.edu.co
      </a>
    </div>
  </motion.div>
</section>

  </>
  )
}
