"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { getTeamMember } from "@/lib/team-data"

const SIMULATION_URL = "https://altagracia-360.anyprinter001.chatgpt.site/simulacion"
const INVITATION_URL = "https://altagracia-360.anyprinter001.chatgpt.site/"

const copy = {
  es: {
    eyebrow: "Alta Gracia · Córdoba · piloto en preparación",
    tagline: "La ciudad que hacemos entre todos.",
    intro:
      "Una propuesta de ciudad virtual construida en comunidad. AltaGracIA 360° reúne memoria viva, cuidado del territorio y acceso a herramientas digitales para crear sobre lo que ya existe en Alta Gracia.",
    videoTitle: "Primer video",
    videoBody:
      "Una presentación animada de la idea: cómo un aporte en el barrio puede abrir la posibilidad de crear, y cómo esa cadena vuelve a la comunidad.",
    videoLabel: "Presentación animada de AltaGracIA 360°",
    captions: "Subtítulos en español",
    citiesTitle: "Tres ciudades en una",
    cities: [
      { name: "La que existe", body: "Sus calles, sus comercios, el arroyo y los lugares que necesitan cuidado." },
      { name: "La que recordamos", body: "Historias, fotos y saberes compartidos con permiso." },
      { name: "La que imaginamos", body: "Recorridos, juegos y encuentros que sus habitantes pueden inventar." },
    ],
    chainTitle: "Cómo funciona un aporte",
    chain: [
      "Una tarea elegida en el territorio o en digital, con su permiso acordado.",
      "Una persona revisa la evidencia: acepta, pide una corrección o reserva lo privado.",
      "El aporte validado habilita créditos para una idea propia o cómputo para un proyecto.",
      "Lo creado vuelve al barrio y puede inspirar la próxima tarea.",
    ],
    simTitle: "Simulación de 12 meses",
    simBody:
      "Antes de abrir el piloto, modelamos la cadena de aportes y cuatro escenarios de ventas. El punto de partida son 20 Nio y USD 400, con 12 horas presenciales y 12 digitales por persona al mes. Son hipótesis editables: podés mover altas, bajas, ventas y costos.",
    simCta: "Abrir la simulación",
    inviteCta: "Ver la invitación y sumarse",
    whoTitle: "Quién lo impulsa",
    whoBody:
      "AltaGracIA 360° nace de Saira Asua, diseñadora web y vibe coder de AlterMundi. Une años de trabajo comunitario y de gestión pública en Alta Gracia con el desarrollo colaborativo junto a IA, para que la ciudad pueda crear sus propias herramientas.",
    whoCta: "Conocer a Saira",
    note: "Ilustración conceptual. El piloto está en preparación; cifras y reglas son supuestos a validar.",
    illustration: "Ilustración conceptual de un barrio serrano con una plaza, un arroyo y un trazado digital sobre el paisaje",
  },
  en: {
    eyebrow: "Alta Gracia · Córdoba · pilot in preparation",
    tagline: "The city we make together.",
    intro:
      "A proposal for a virtual city built by its community. AltaGracIA 360° brings together living memory, care for the territory and access to digital tools so people can create on top of what already exists in Alta Gracia.",
    videoTitle: "First video",
    videoBody:
      "An animated presentation of the idea: how a contribution in the neighbourhood can open the possibility to create, and how that chain returns to the community.",
    videoLabel: "Animated presentation of AltaGracIA 360°",
    captions: "Spanish captions",
    citiesTitle: "Three cities in one",
    cities: [
      { name: "The one that exists", body: "Its streets, its shops, the stream and the places that need care." },
      { name: "The one we remember", body: "Stories, photos and knowledge shared with consent." },
      { name: "The one we imagine", body: "Walks, games and gatherings its people can invent." },
    ],
    chainTitle: "How a contribution works",
    chain: [
      "A task chosen on the ground or online, with its consent agreed.",
      "Someone reviews the evidence: accepts it, asks for a fix or keeps private what must stay private.",
      "A validated contribution unlocks credits for one's own idea or compute for a project.",
      "What gets made returns to the neighbourhood and can inspire the next task.",
    ],
    simTitle: "12-month simulation",
    simBody:
      "Before opening the pilot, we modelled the chain of contributions and four sales scenarios. The starting point is 20 Nio and USD 400, with 12 in-person and 12 online hours per person per month. These are editable assumptions: you can change sign-ups, drop-outs, sales and costs.",
    simCta: "Open the simulation",
    inviteCta: "See the invitation and join",
    whoTitle: "Who drives it",
    whoBody:
      "AltaGracIA 360° comes from Saira Asua, AlterMundi's web designer and vibe coder. She joins years of community and local public-sector work in Alta Gracia with collaborative development alongside AI, so the city can build its own tools.",
    whoCta: "Meet Saira",
    note: "Conceptual illustration. The pilot is in preparation; figures and rules are assumptions still to be validated.",
    illustration: "Conceptual illustration of a hillside neighbourhood with a square, a stream and a digital trace over the landscape",
  },
} as const

const linkButton =
  "inline-flex min-h-11 items-center justify-center gap-2 border-2 px-5 py-2 font-mono text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"

export function Altagracia360() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const saira = getTeamMember("saira-asua")

  return (
    <article className="container mx-auto px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl space-y-10 sm:space-y-14">
        <header className="grid gap-8 border-2 border-border bg-card p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:p-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{t.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">AltaGracIA 360°</h1>
            <p className="mt-3 text-xl font-semibold text-primary sm:text-2xl">{t.tagline}</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/75 sm:text-lg">{t.intro}</p>
          </div>
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden border-2 border-primary/30">
              <Image src="/altagracia360/ciudad.webp" alt={t.illustration} fill priority sizes="(max-width: 1024px) 100vw, 480px" className="object-cover" />
            </div>
            <figcaption className="mt-2 font-mono text-xs text-foreground/60">{t.note}</figcaption>
          </figure>
        </header>

        <section aria-labelledby="video-title" className="grid gap-8 border-2 border-border bg-background/70 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-12">
          <div className="mx-auto w-full max-w-[360px]">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/altagracia360/portada.jpg"
              aria-label={t.videoLabel}
              className="aspect-[9/16] w-full border-2 border-primary/40 bg-black"
            >
              <source src="/altagracia360/presentacion.mp4" type="video/mp4" />
              <track kind="captions" src="/altagracia360/subtitulos.es.vtt" srcLang="es" label={t.captions} default />
            </video>
          </div>
          <div>
            <h2 id="video-title" className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{t.videoTitle}</h2>
            <p className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">{t.videoBody}</p>

            <h3 className="mt-10 font-mono text-xs uppercase tracking-[0.18em] text-primary">{t.citiesTitle}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {t.cities.map((city) => (
                <li key={city.name} className="border-l-2 border-primary/60 bg-card/60 px-4 py-3">
                  <p className="font-semibold">{city.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/75">{city.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="chain-title" className="border-2 border-border bg-background/70 p-6 sm:p-10 lg:p-12">
          <h2 id="chain-title" className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{t.chainTitle}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {t.chain.map((step, i) => (
              <li key={step} className="border border-border bg-card/60 p-4">
                <span className="font-mono text-sm text-primary">0{i + 1}</span>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80 sm:text-base">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="sim-title" className="border-2 border-primary bg-card p-6 sm:p-10 lg:p-12">
          <h2 id="sim-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t.simTitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/80 sm:text-lg">{t.simBody}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={SIMULATION_URL} target="_blank" rel="noopener noreferrer" className={`${linkButton} border-primary bg-primary text-primary-foreground hover:bg-primary/90`}>
              {t.simCta}<ExternalLink className="size-4" aria-hidden />
            </a>
            <a href={INVITATION_URL} target="_blank" rel="noopener noreferrer" className={`${linkButton} border-border text-foreground/80 hover:border-primary/60 hover:text-primary`}>
              {t.inviteCta}<ExternalLink className="size-4" aria-hidden />
            </a>
          </div>
        </section>

        {saira ? (
          <section aria-labelledby="who-title" className="flex flex-col items-start gap-6 border-2 border-border bg-background/70 p-6 sm:flex-row sm:items-center sm:gap-9 sm:p-10 lg:p-12">
            {saira.portrait ? (
              <div className="relative size-32 shrink-0 overflow-hidden rounded-full border-2 border-primary/40 sm:size-40">
                <Image src={saira.portrait} alt={saira.name} fill sizes="160px" className="object-cover" />
              </div>
            ) : null}
            <div>
              <h2 id="who-title" className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{t.whoTitle}</h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground/80 sm:text-lg">{t.whoBody}</p>
              <Link href={`/equipo/${saira.slug}/`} className="mt-4 inline-flex min-h-11 items-center gap-2 py-2 font-mono text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:text-accent">
                {t.whoCta}<ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </section>
        ) : null}
      </div>
    </article>
  )
}
