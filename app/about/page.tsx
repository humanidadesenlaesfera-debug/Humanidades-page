import Hero from "./Hero"
import EsferaPublica from "./EsferaPublica"
import Metodologia from "./Metodologia"
import Equipo from "./Equipo"
import Aliados from "./Aliados"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <EsferaPublica />
      <Metodologia />
      <Equipo />
      <Aliados />
    </main>
  )
}
