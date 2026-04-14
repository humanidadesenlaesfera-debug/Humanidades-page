"use client"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useAdmin } from "@/context/AdminContext"
import { useRouter } from "next/navigation"

export function Navigation() {
  const { isAdmin, login, logout } = useAdmin()
  const router = useRouter()

  const [showPrompt, setShowPrompt] = useState(false)
  const [password, setPassword] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null)

  function handleLogin() {
    if (login(password)) {
      setShowPrompt(false)
      setPassword("")
      router.push("/admin")
    } else {
      alert("Contraseña incorrecta")
    }
  }

  const closeMobileMenu = () => setIsOpen(false)

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/about", label: "Sobre Nosotros" },
    { href: "/work", label: "Nuestro Trabajo" },
    {
      href: "#",
      label: "Temas",
      sublinks: [
        { href: "/tema/esferaPublica", label: "Esfera Pública" },
        { href: "/tema/literatura", label: "Literatura" },
        { href: "/tema/ciencia", label: "Ciencia y Tecnología" },
      ],
    },
    { href: "/research", label: "Investigaciones" },
    { href: "/participation", label: "Participaciones" },
  ]

  return (
    <nav className="fixed top-0 z-50 w-full bg-transparent backdrop-blur-lg border-b border-transparent">

      {/* MODAL DE ADMIN */}
      {showPrompt && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 z-[9999] flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80">
            <h2 className="text-xl font-bold mb-4 text-[#aa5806]">
              Ingreso Administrador
            </h2>
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="border p-2 w-full mb-4 rounded-md"
            />
            <div className="flex justify-between">
              <button onClick={handleLogin} className="px-4 py-2 bg-[#aa5806] text-white rounded-md">
                Entrar
              </button>
              <button onClick={() => setShowPrompt(false)} className="px-4 py-2 bg-gray-400 text-white rounded-md">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-16 gap-12 relative">

          {/* LOGO */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="absolute left-4 sm:left-8 text-2xl font-title font-extrabold text-[#CA6702] hover:text-[#099396] transition-colors"
          >
            PROYECT
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setHoveredMenu(link.label)}
                onMouseLeave={() => setHoveredMenu(null)}
              >
                <Link
                  href={link.href}
                  className="text-[#01121A] hover:text-[#aa5806] transition-colors font-medium text-sm uppercase tracking-wide"
                >
                  {link.label}
                </Link>

                <AnimatePresence>
                  {hoveredMenu === link.label && link.sublinks && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 -translate-x-1/2 mt-3 bg-[#01121A] rounded-xl shadow-xl border border-white/10 w-52 py-3 z-50"
                    >
                      {link.sublinks.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          className="block px-4 py-2 text-sm text-white hover:bg-[#aa5806] hover:text-black rounded-lg transition-colors"
                        >
                          {s.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* ADMIN BUTTON DESKTOP */}
            {!isAdmin ? (
              <button
                onClick={() => setShowPrompt(true)}
                className="text-[#01121A] px-4 py-2 bg-[#fffbf0] hover:text-[#aa5806] rounded-md font-semibold"
              >
                Admin
              </button>
            ) : (
              <div className="flex gap-2">
                <Link
                  href="/admin"
                  className="text-[#aa5806] px-4 py-2 bg-[#fffbf0] rounded-md font-semibold hover:bg-[#aa5806] hover:text-white transition"
                >
                  Panel
                </Link>
                <button
                  onClick={logout}
                  className="bg-red-600 px-4 py-2 rounded-md text-white font-semibold"
                >
                  Salir
                </button>
              </div>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden absolute right-4 text-[#01121A]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 bg-[#01121A] text-white rounded-b-xl">
            {navLinks.map((link) => (
              <div key={link.label} className="px-4">
                <Link
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="block py-2 text-white hover:text-[#aa5806] text-sm uppercase tracking-wide"
                >
                  {link.label}
                </Link>
                {link.sublinks && (
                  <div className="ml-4 border-l border-gray-600 pl-4 space-y-1">
                    {link.sublinks.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        onClick={closeMobileMenu}
                        className="block py-1 text-gray-300 hover:text-[#aa5806] text-xs uppercase tracking-wide"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* ADMIN MOBILE */}
            <div className="px-4 pt-2">
              {!isAdmin ? (
                <button
                  onClick={() => { closeMobileMenu(); setShowPrompt(true) }}
                  className="block w-full py-2 text-left text-white hover:text-[#aa5806] text-sm uppercase tracking-wide"
                >
                  Admin
                </button>
              ) : (
                <div className="space-y-1">
                  <Link
                    href="/admin"
                    onClick={closeMobileMenu}
                    className="block py-2 text-[#aa5806] text-sm uppercase tracking-wide"
                  >
                    Panel Admin
                  </Link>
                  <button
                    onClick={() => { logout(); closeMobileMenu() }}
                    className="block w-full py-2 text-left text-red-500 hover:text-red-700 text-sm uppercase tracking-wide"
                  >
                    Salir
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}