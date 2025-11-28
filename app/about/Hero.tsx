"use client"

export default function Hero() {
  const data =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("page_about") || "{}")
      : {}

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center text-center">
    <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url('/work.png')`,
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
      Sobre nosotros
    </h1>


  </div>
</div>
    
      </section>

  )
}
