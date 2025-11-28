import { Mail, User } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#01121A] text-white py-12 mt-16">
      <div className="max-w-6xl mx-auto px-6">

        {/* Contenido principal */}
        <div className="space-y-8 text-center">

          {/* Preguntas generales */}
          <div>
            <div className="flex justify-center items-center gap-2">
              <Mail className="w-5 h-5 text-[#aa5806]" />
              <h3 className="text-xl font-semibold">Preguntas generales</h3>
            </div>
            <p className="text-[#aa5806] mt-1">
              hmanriqu@eafit.edu.co
            </p>
          </div>

          {/* Investigador líder */}
          <div>
            <div className="flex justify-center items-center gap-2">
              <User className="w-5 h-5 text-[#aa5806]" />
              <h3 className="text-xl font-semibold">
                Investigador principal del proyecto
              </h3>
            </div>
            <p className="text-[#aa5806] mt-1">
              hmanriqu@eafit.edu.co
            </p>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-white/20 mt-10 pt-6 text-center">
          <p className="text-sm text-white/60">
            © 2025 Universidad EAFIT — Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
