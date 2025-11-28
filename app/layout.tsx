import type React from "react" 
import type { Metadata } from "next"
import "@fontsource/cinzel/700.css"
import "@fontsource/poppins/400.css"
import "@fontsource/poppins/500.css"
import "@fontsource/poppins/600.css"
import {Footer} from "@/components/footer"
import { AdminProvider } from "@/context/AdminContext"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"

import { Navigation } from "@/components/layout/navigation"

export const metadata: Metadata = {
  title: "Humanidades en la Esfera",
  description: "Plataforma escalable de investigación académica",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <AdminProvider>
          {/* Navbar */}
          <Navigation />
          <div >
            {children}
            
          </div>
          
        </AdminProvider>
          
        <Analytics />
        <Footer />
      </body>
     
    </html>
  )
}
