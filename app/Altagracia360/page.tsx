import type { Metadata } from "next"
import { Altagracia360 } from "@/components/altagracia360"

const title = "AltaGracIA 360° · Beca Mozilla 2027/2028"
const description =
  "Vecinos con agentes de IA que construyen juntos la Alta Gracia digital y salen a mejorar la real. Carta de intención de Saira Asua."

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/altagracia360/logo.svg", apple: "/altagracia360/logo.svg" },
  alternates: { canonical: "/Altagracia360/" },
  openGraph: {
    type: "website",
    siteName: "AltaGracIA 360°",
    locale: "es_AR",
    title,
    description,
    url: "/Altagracia360/",
    images: [{ url: "/altagracia360/tajamar-shore.jpg", alt: "El Tajamar de Alta Gracia" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/altagracia360/tajamar-shore.jpg"],
  },
}

export default function Altagracia360Page() {
  return <Altagracia360 />
}
