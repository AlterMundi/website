import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { PageBackground } from "@/components/page-background"
import { Altagracia360 } from "@/components/altagracia360"

const description =
  "AltaGracIA 360°: una ciudad virtual construida en comunidad en Alta Gracia. Primer video y simulación de 12 meses del piloto."

export const metadata: Metadata = {
  title: "AltaGracIA 360° — La ciudad que hacemos entre todos",
  description,
  alternates: { canonical: "/Altagracia360/" },
  openGraph: {
    title: "AltaGracIA 360° — La ciudad que hacemos entre todos",
    description,
    url: "/Altagracia360/",
    images: [{ url: "/altagracia360/portada.jpg" }],
  },
}

export default function Altagracia360Page() {
  return (
    <div className="relative min-h-screen w-full min-w-0 overflow-x-hidden noise-texture">
      <PageBackground />
      <Navbar />
      <main className="pt-14 sm:pt-16 md:pt-20">
        <Altagracia360 />
      </main>
      <Footer />
    </div>
  )
}
