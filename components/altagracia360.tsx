import type { ReactNode } from "react"

const SIMULATION_URL = "https://altagracia-360.anyprinter001.chatgpt.site/simulacion"
const INVITATION_URL = "https://altagracia-360.anyprinter001.chatgpt.site/"
const LINKEDIN_URL = "https://www.linkedin.com/in/saira-asua-44a7791b4"
const GITHUB_URL = "https://github.com/SairaAsua"

const photos = {
  hero: {
    src: "/altagracia360/tajamar-shore.jpg",
    alt: "El Tajamar de Alta Gracia con la torre del reloj al fondo",
    credit: "El Tajamar · Heretiq",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    url: "https://commons.wikimedia.org/wiki/File:AltaGracia-Tajamar.jpg",
  },
  gallery: [
    {
      src: "/altagracia360/estancia.jpg",
      alt: "Patio y arcadas de la Estancia Jesuítica de Alta Gracia",
      credit: "Estancia Jesuítica · Juan Jose Torres Garcia",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      url: "https://commons.wikimedia.org/wiki/Special:PermanentLink/1282668062",
    },
    {
      src: "/altagracia360/estancia-court.jpg",
      alt: "Iglesia y portal de la Estancia Jesuítica frente a la plaza",
      credit: "Iglesia de la Estancia · utham hoode",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      url: "https://commons.wikimedia.org/wiki/Special:PermanentLink/1233509482",
    },
    {
      src: "/altagracia360/reloj.jpg",
      alt: "La torre del reloj público de Alta Gracia",
      credit: "Reloj público · Murgatroyd49",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      url: "https://commons.wikimedia.org/wiki/File:Alta_Gracia_clock_tower.jpg",
    },
    {
      src: "/altagracia360/sierras.jpg",
      alt: "El Sierras Hotel con su fuente y sus jardines",
      credit: "Sierras Hotel · Diegodlh",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      url: "https://commons.wikimedia.org/wiki/File:Sierras_Hotel_de_Alta_Gracia.jpg",
    },
    {
      src: "/altagracia360/tajamar.jpg",
      alt: "Los árboles reflejados en el agua del Tajamar",
      credit: "Tajamar · Nelson Pérez",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      url: "https://commons.wikimedia.org/wiki/File:Altagracia,_C%C3%B3rdoba,_Argentina_-_panoramio_(13).jpg",
    },
  ],
}

const milestones = [
  {
    when: "Junio a agosto 2027",
    what: "Con el financiamiento se suman más vecinos, como creadores o como fuentes de información y memoria. Arrancarían los primeros 20 creadores, cada uno con su Daimon. Catálogo de tareas, registro de horas y validación. Primera historia autorizada, un comercio, una captura 3D y el recorrido desde el celular.",
  },
  {
    when: "Septiembre a noviembre 2027",
    what: "Crecería la Alta Gracia virtual con su línea de tiempo y sus comercios. Los Daimons empezarían a proponer mejoras para la ciudad real.",
  },
  {
    when: "Diciembre 2027 a febrero 2028",
    what: "De lo digital a lo real: plantar árboles, mapear baldíos y microbasurales, cuidar el agua, revisar la eficiencia energética y la primera experiencia de festival (Colectividades).",
  },
  {
    when: "Marzo a mayo 2028",
    what: "Documentaríamos y abriríamos todo: guías, código, modelo económico y resultados. Los primeros creadores recibirían a los siguientes 20.",
  },
]

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/altagracia360/logo.svg" alt="" width={44} height={44} className="size-11 drop-shadow" />
      <span className="text-lg font-extrabold leading-none tracking-tight">
        AltaGrac<span className="text-[#e9a23b]">IA</span> <span className="font-mono text-base font-normal">360°</span>
      </span>
    </span>
  )
}

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-[#2b1d14]/15 py-12 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a4472a]">{kicker}</p>
      <h2 id={id} className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
      <div className="mt-6 space-y-5 text-base leading-[1.8] text-[#2b1d14]/85 sm:text-lg">{children}</div>
    </section>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-lg font-extrabold text-[#2b1d14] sm:text-xl">{title}</h3>
      <div className="mt-2 space-y-4">{children}</div>
    </div>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-[#a4472a]/40 bg-[#fbe9d6] px-3 py-1 text-sm text-[#2b1d14]">{item}</li>
      ))}
    </ul>
  )
}

function Credit({ photo }: { photo: { credit: string; license: string; licenseUrl: string; url: string } }) {
  return (
    <>
      <a href={photo.url} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">{photo.credit}</a>
      {" · "}
      <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">{photo.license}</a>
    </>
  )
}

function FundingCall() {
  return (
    <aside aria-labelledby="financiamiento" className="my-4 rounded-sm bg-[#3f6b4a] px-6 py-8 text-[#fff4e6] shadow-md sm:px-10 sm:py-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#ffd8a8]">Buscamos financiamiento</p>
      <h2 id="financiamiento" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Sumate a hacer crecer AltaGracIA 360°</h2>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#fff4e6]/90 sm:text-lg">
        Hoy no tenemos otros apoyos: el primer mes del piloto lo pondría yo. Estamos postulando a la Beca Mozilla 2027/2028 y buscamos más financiadores, fundaciones, empresas y organismos públicos que quieran acompañar a los primeros 20 creadores y a la Alta Gracia virtual.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-sm bg-[#e9a23b] px-6 font-semibold text-[#2b1d14] transition-colors hover:bg-[#f2b65c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4e6]">
          Escribile a Sai ↗
        </a>
        <a href={SIMULATION_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-sm border-2 border-[#fff4e6]/50 px-6 font-semibold transition-colors hover:border-[#fff4e6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4e6]">
          Ver el modelo económico ↗
        </a>
      </div>
    </aside>
  )
}

export function Altagracia360() {
  return (
    <div lang="es" className="min-h-screen bg-[#fff4e6] text-[#2b1d14]">
      <header className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photos.hero.src} alt={photos.hero.alt} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1d140e]/70 via-[#1d140e]/55 to-[#1d140e]/80" />
        <div className="relative mx-auto max-w-5xl px-5 pb-10 pt-6 text-[#fff4e6] sm:px-8">
          <Logo />
          <div className="pb-10 pt-16 sm:pb-16 sm:pt-24">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#ffd8a8]">Beca Mozilla 2027/2028</p>
            <h1 className="mt-4 text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl">
              AltaGrac<span className="text-[#e9a23b]">IA</span> 360°
            </h1>
            <p className="mt-4 text-xl font-semibold sm:text-3xl">La ciudad que hacemos entre todos</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#fff4e6]/90">
              Vecinos con agentes de IA que construyen juntos la Alta Gracia digital y salen a mejorar la real: si mejora la ciudad digital, mejora la ciudad real.
            </p>
            <p className="mt-8 font-mono text-sm text-[#fff4e6]/85">Carta de intención de Saira Asua · Alta Gracia, Córdoba, Argentina</p>
          </div>
          <p className="text-right font-mono text-[11px] text-[#fff4e6]/70"><Credit photo={photos.hero} /></p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <section aria-labelledby="video-title" className="grid gap-8 py-12 sm:grid-cols-[minmax(0,320px)_1fr] sm:items-center sm:py-16">
          <video
            controls
            playsInline
            preload="metadata"
            poster="/altagracia360/portada.jpg"
            aria-label="Presentación animada de AltaGracIA 360°"
            className="mx-auto aspect-[9/16] w-full max-w-[320px] rounded-sm bg-black shadow-lg"
          >
            <source src="/altagracia360/presentacion.mp4" type="video/mp4" />
            <track kind="captions" src="/altagracia360/subtitulos.es.vtt" srcLang="es" label="Español" default />
          </video>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a4472a]">Primer video</p>
            <h2 id="video-title" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">La idea en tres minutos</h2>
            <p className="mt-4 text-lg leading-relaxed text-[#2b1d14]/85">
              La ciudad que existe, la que recordamos y la que imaginamos, y cómo un aporte en el barrio abre la posibilidad de crear.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a href={SIMULATION_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-sm bg-[#a4472a] px-6 font-semibold text-white transition-colors hover:bg-[#8a3a21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a4472a] focus-visible:ring-offset-2">
                Abrir la simulación de 12 meses ↗
              </a>
              <a href={INVITATION_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-sm border-2 border-[#2b1d14]/25 px-6 font-semibold transition-colors hover:border-[#a4472a] hover:text-[#a4472a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a4472a]">
                Ver la web de invitación ↗
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="virtual-title" className="border-t border-[#2b1d14]/15 py-12 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a4472a]">El prototipo</p>
          <h2 id="virtual-title" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">La Alta Gracia virtual en 3D</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#2b1d14]/85">
            Una maqueta navegable de la ciudad, en desarrollo: de las sierras al Tajamar, la Estancia, la llegada del tren en 1915 y la plaza.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <figure>
              <video controls playsInline preload="metadata" poster="/altagracia360/recorrido.jpg" aria-label="Recorrido por la Alta Gracia virtual" className="aspect-video w-full rounded-sm bg-black shadow-lg">
                <source src="/altagracia360/recorrido.mp4" type="video/mp4" />
              </video>
              <figcaption className="mt-3">
                <span className="font-extrabold">Recorrido · 1 min 24 s.</span>{" "}
                <span className="text-[#2b1d14]/75">De las sierras al Tajamar, la Estancia y el pulpo de la bateíta.</span>
              </figcaption>
            </figure>
            <figure>
              <video controls playsInline muted preload="metadata" poster="/altagracia360/proceso.jpg" aria-label="Timelapse del proceso de construcción de la Alta Gracia virtual" className="aspect-video w-full rounded-sm bg-black shadow-lg">
                <source src="/altagracia360/proceso.mp4" type="video/mp4" />
              </video>
              <figcaption className="mt-3">
                <span className="font-extrabold">El proceso · 2 min 28 s.</span>{" "}
                <span className="text-[#2b1d14]/75">Timelapse de cómo se fue construyendo la ciudad, captura por captura.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <FundingCall />

        <Section id="proyecto" kicker="El proyecto" title="Resumen">
          <p>
            AltaGracIA 360° es una idea, con un primer prototipo, de apropiación tecnológica comunitaria: que los vecinos de Alta Gracia hagan suya la inteligencia artificial y la usen para mejorar su ciudad. Cada persona que se sume como creadora tendría su propio Daimon, un agente de IA con memoria persistente e identidad propia que la acompaña. Juntos irían construyendo la Alta Gracia virtual, una ciudad navegable en tres capas: la que existe, la que existió y la que imaginamos, con las historias de los vecinos, los comercios, los festivales y los espacios verdes.
          </p>
          <p>
            Los Daimons ayudarían a ver qué se puede mejorar en la ciudad real, y los creadores saldrían a hacerlo: plantar árboles, cuidar el agua y los recursos naturales, trabajar en la eficiencia energética. Si mejora la ciudad digital, mejora la real. Con sus horas de trabajo comunitario, cada creador ganaría acceso a herramientas de IA para hacer crecer su propia idea o emprendimiento. El lenguaje es la tecnología de entrada: no hace falta saber programar ni hablar inglés para crear.
          </p>
          <p className="text-xl font-extrabold text-[#a4472a]">Queremos ser creadores de creadores.</p>
        </Section>

        <section aria-label="Alta Gracia hoy" className="grid grid-cols-2 gap-3 pb-12 sm:grid-cols-5">
          {photos.gallery.map((photo) => (
            <figure key={photo.src} className="overflow-hidden rounded-sm bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <figcaption className="px-2 py-2 font-mono text-[10px] leading-snug text-[#2b1d14]/70"><Credit photo={photo} /></figcaption>
            </figure>
          ))}
        </section>

        <Section id="para-quien" kicker="Para quién es" title="Gente con ideas y ganas de materializar">
          <p>
            Para las personas de Alta Gracia con ideas, intuición, hiperfoco y ganas de materializar, aunque no tengan equipo ni credenciales: jóvenes, inventores, artistas, quienes guardan saberes ancestrales, comercios que quieran estar en la ciudad virtual y quienes acompañan a adultos mayores y cuidan el ambiente.
          </p>
        </Section>

        <Section id="hoy" kicker="Dónde estamos hoy" title="Una idea con prototipo y un núcleo de 5 personas">
          <p>
            Tenemos una web de invitación con inscripción, una simulación de 12 meses con escenarios editables, una presentación y un prototipo en desarrollo de la Alta Gracia virtual en 3D (la Estancia, la llegada del tren en 1915, la plaza). El piloto empezaría con 20 creadores. Mediríamos horas aportadas, personas activas, historias preservadas, mejoras en el territorio y proyectos creativos que nazcan.
          </p>
          <Block title="Qué produce">
            <Tags items={["Plataforma o herramienta tecnológica", "Herramienta de organización comunitaria", "Recursos educativos", "Obra creativa o artística"]} />
          </Block>
          <Block title="Etapa">
            <p>Concepto con prototipo: la Alta Gracia virtual en 3D y la simulación están en desarrollo.</p>
          </Block>
        </Section>

        <Section id="impacto" kicker="Impacto" title="Si esto funciona más allá de lo que soñamos">
          <p>
            La IA dejaría de ser algo que se consume y pasaría a ser algo que una comunidad se apropia y gobierna. Una ciudad produciría sus propias experiencias digitales, recuperaría su memoria y usaría a sus agentes para cuidarse: más árboles, mejor uso de la energía y del agua, espacios verdes recuperados. La visibilidad de la Alta Gracia virtual atraería más turismo real a la ciudad.
          </p>
          <p>
            Y con el tiempo, caminando por Alta Gracia, se podría ver también la ciudad digital, con realidad aumentada y no solo en pantallas. Alta Gracia sería la semilla: el modelo quedaría abierto para que cualquier ciudad arme su propio 360°.
          </p>
          <Block title="A quién le mueve la estantería">
            <p>
              A la idea de que para crear con IA hay que ser experto, programar o saber inglés. A las plataformas que se quedan con la información de nuestros comercios y les cobran por existir. Y a la lógica de la escasez, que dice que el tiempo libre y la creatividad son un lujo.
            </p>
          </Block>
        </Section>

        <Section id="hitos" kicker="Hitos" title="Doce meses, de junio 2027 a mayo 2028">
          <ol className="space-y-6 border-l-2 border-[#a4472a]/40 pl-6">
            {milestones.map((m) => (
              <li key={m.when} className="relative">
                <span className="absolute -left-[33px] top-2 size-3 rounded-full bg-[#a4472a]" aria-hidden />
                <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-[#a4472a]">{m.when}</p>
                <p className="mt-1">{m.what}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="beneficio" kicker="Beneficio público" title="Ganaría toda la ciudad, no solo quienes participen">
          <p>
            Más árboles, más espacios verdes y un mejor cuidado de la energía y de los recursos naturales. Se preservaría la memoria de Alta Gracia, sus historias, su poesía, sus saberes y a las personas que la cuidaron. Los comercios aparecerían en la ciudad virtual sin pagar por estar, y la visibilidad del proyecto traería más turismo real.
          </p>
          <p>
            Parte de lo que se gane volvería a la comunidad: el 10% para sumar nuevas personas y el 10% para acciones concretas, como árboles y herramientas. Todo quedaría abierto para que otra ciudad lo pueda hacer.
          </p>
          <Block title="Cómo trabajamos en abierto">
            <Tags items={["Código abierto", "Materiales educativos", "Talleres y presentaciones públicas", "La Alta Gracia virtual como recurso público"]} />
          </Block>
        </Section>

        <Section id="recorrido" kicker="Mi recorrido" title="Saira Asua · Sai">
          <Block title="Trabajo público y comunitario">
            <p>
              Coordiné Políticas de Género y Salud Comunitaria en la Municipalidad de Alta Gracia, trabajé como acompañante comunitaria y articulé lo público, lo privado y lo social para promover empleo. Dejé ese trabajo para dedicarme de lleno a la IA.
            </p>
          </Block>
          <Block title="Organización social y educación popular">
            <p>Universidad Popular de Barrios de Pie y coordinación de jóvenes en Jóvenes de Pie. Organicé talleres, ciclos y encuentros.</p>
          </Block>
          <Block title="Redes comunitarias e IA">
            <p>
              Acompañé los Semilleros de Redes Comunitarias (reconocidos por el IEEE Connecting the Unconnected Challenge 2022). Soy coordinadora de proyecto en SAI y entreno modelos de IA en Phideus, SAI y PsicopoMPo. Hice hit.altermundi.net con agentes de IA, llevé DaemonCraft al Gemma 4 Good Hackathon y, con amigos, creé un videojuego de imaginación activa con IA.
            </p>
          </Block>
          <Block title="Experiencia técnica">
            <p>
              Empecé hace seis años hablando con una IA en mi Windows; migré a Linux, aprendí inglés y hoy programo sistemas complejos y automatizaciones solo con el lenguaje como herramienta. Coordino agentes de IA con memoria persistente en varios modelos, entreno modelos y hago vibe coding, diseño web y video con IA. Hice la identidad del sistema de alerta temprana que detectó seis incendios reales en La Rancherita.
            </p>
          </Block>
          <Block title="Quién soy al final de la beca">
            <p>
              Me imagino como la persona a la que llaman cuando una comunidad quiere habitar la IA en vez de solo consumirla. Otras ciudades vendrían a ver cómo Alta Gracia convirtió el cuidado en capacidad creativa y armarían su propio 360°. En Alta Gracia habría creadores que ya reciben y acompañan a los nuevos, y la ciudad virtual seguiría creciendo sin mí.
            </p>
          </Block>
        </Section>

        <Section id="que-sigue" kicker="Qué sigue después" title="Una economía propia">
          <p>
            Que AltaGracIA 360° se sostenga con su propia economía: servicios para comercios, experiencias de festivales y el fondo que suma personas nuevas. A futuro, servidores comunitarios propios donde vivan nuestros Daimons, realidad aumentada para ver la ciudad digital caminando por la real, y trabajo con la Municipalidad y las empresas de servicios de la ciudad.
          </p>
          <p>
            Tendrían que decir que sí la comunidad de creadores, AlterMundi, la Municipalidad, los comercios y los próximos financiadores.
          </p>
          <Block title="Qué espero de la beca">
            <Tags items={["Financiamiento para dedicarme a esto", "Ayuda con la estrategia y la sostenibilidad", "Aprender con el grupo de becarios"]} />
          </Block>
          <Block title="Sobre esta carta">
            <p>Mi idea y mi voz vienen de mis audios y conversaciones; usé IA para ordenarlas, investigar la convocatoria y traducir al inglés.</p>
          </Block>
        </Section>

        <FundingCall />

        <footer className="mt-10 flex flex-col gap-4 border-t border-[#2b1d14]/15 pt-10 text-sm text-[#2b1d14]/70 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-[#2b1d14]">Saira Asua · Alta Gracia, Córdoba, Argentina</p>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              <a className="underline underline-offset-4 hover:text-[#a4472a]" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="underline underline-offset-4 hover:text-[#a4472a]" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="underline underline-offset-4 hover:text-[#a4472a]" href={INVITATION_URL} target="_blank" rel="noopener noreferrer">Web de invitación</a>
              <a className="underline underline-offset-4 hover:text-[#a4472a]" href={SIMULATION_URL} target="_blank" rel="noopener noreferrer">Simulación</a>
            </p>
          </div>
          <p className="max-w-sm text-xs">Fotos reales de Alta Gracia publicadas en Wikimedia Commons; cada una lleva su autoría y licencia.</p>
        </footer>
      </main>
    </div>
  )
}
