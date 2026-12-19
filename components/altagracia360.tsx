import type { ReactNode } from "react"
import { PrototypeEmbed } from "@/components/altagracia360-embed"

const SIMULATION_URL = "https://altagracia-360.anyprinter001.chatgpt.site/simulacion"
const INVITATION_URL = "https://altagracia-360.anyprinter001.chatgpt.site/"
const LINKEDIN_URL = "https://www.linkedin.com/in/saira-asua-44a7791b4"
const GITHUB_URL = "https://github.com/SairaAsua"
const PROTOTYPE_URL = "https://eko.dmn.homes/altagracia/"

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
    what: "Con el financiamiento se suman más vecinos, como creadores o como fuentes de información y memoria. Arrancarían los primeros 20 creadores, cada uno con su Daimon, con la formación completa en modo intensivo: los 20 encuentros de la Oca de los Creadores. Catálogo de tareas, registro de horas y validación. Primera historia autorizada, un comercio, una captura 3D y el recorrido desde el celular.",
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

const learningBlocks = [
  {
    name: "Nuestra base",
    when: "Junio 2027 · semanas 1 y 2",
    sessions: [
      { title: "Conocer a tu Daimon", inPerson: "Ronda de presentación y primera charla de cada persona con su Daimon, por voz y desde el celular.", learn: "Qué es la IA, qué es un agente y qué es un Daimon; pedir con claridad y corregir.", proof: "Algo pequeño creado hablando." },
      { title: "Cuidar la compu y las cuentas", inPerson: "Taller con las compus y los celulares de cada persona.", learn: "Contraseñas, doble factor, actualizaciones, copias de seguridad y por qué las claves nunca van al chat.", proof: "Doble factor activado y una copia de seguridad hecha." },
      { title: "El espacio común", inPerson: "Armamos juntos los acuerdos del espacio y de las máquinas compartidas.", learn: "Turnos, orden, espacio en disco y dejar todo como lo encontramos.", proof: "El acuerdo del grupo, escrito y a la vista." },
      { title: "Ordenar la información", inPerson: "Cada persona arma la carpeta de su proyecto.", learn: "Nombres, carpetas, fuentes, permisos y qué es privado.", proof: "Una carpeta ordenada con su archivo de fuentes." },
    ],
  },
  {
    name: "Trabajar en equipo",
    when: "Junio 2027 · semanas 3 y 4",
    sessions: [
      { title: "Git: guardar versiones", inPerson: "Primer repositorio de cada persona, junto a su Daimon.", learn: "Guardar versiones, ver qué cambió y volver atrás.", proof: "Un repositorio con tres versiones propias." },
      { title: "Issues: de la idea a la tarea", inPerson: "Llevamos las ideas del grupo a un tablero común.", learn: "Escribir una tarea clara, asignarla y cerrarla con evidencia.", proof: "Un issue abierto y cerrado con evidencia." },
      { title: "Revisar entre compañeros", inPerson: "En parejas, cada persona revisa el trabajo de la otra.", learn: "Pedir revisión, dar devoluciones y sumar el aporte de otra persona.", proof: "Una revisión hecha y un cambio incorporado." },
      { title: "Validar entre todos", inPerson: "Ronda de revisión de las tareas de la semana.", learn: "El ciclo de una tarea: evidencia, validación y crédito.", proof: "La primera tarea validada con su crédito." },
    ],
  },
  {
    name: "Publicar",
    when: "Julio 2027 · semanas 5 y 6",
    sessions: [
      { title: "Mi primera web", inPerson: "Cada persona arma con su Daimon una web sobre su idea.", learn: "Cómo está hecha una web y cómo cambiarla hablando.", proof: "Una web propia que se abre en la compu." },
      { title: "Publicarla", inPerson: "Subimos las webs y las probamos en los celulares del grupo.", learn: "Del archivo al link: hosting, publicación y quién puede verla.", proof: "El link abre en el celular de otra persona." },
      { title: "Infraestructura", inPerson: "Visita a una red comunitaria y a un servidor con AlterMundi.", learn: "Qué es un servidor, un dominio y una red comunitaria, y cuánto cuesta tener los propios.", proof: "Un dibujo del camino que hace nuestra web hasta el celular." },
      { title: "Revisar lo que hizo la IA", inPerson: "Probamos las webs entre todos antes de mostrarlas.", learn: "Comprobar que funcione, cuidar la privacidad y no confiar a ciegas en la IA.", proof: "La lista de chequeo completa antes de publicar." },
    ],
  },
  {
    name: "La ciudad que recordamos y la que existe",
    when: "Julio 2027 · semanas 7 y 8",
    sessions: [
      { title: "Historias del barrio", inPerson: "Salida en duplas para entrevistar a vecinas y vecinos, acordando qué se puede grabar.", learn: "Entrevistar, transcribir y resumir sin perder la voz de quien cuenta.", proof: "Una historia autorizada." },
      { title: "Fotos y archivo", inPerson: "Jornada para digitalizar fotos familiares y del archivo de la ciudad.", learn: "Ordenar, describir y citar fuentes.", proof: "Fotos con su descripción y su fuente." },
      { title: "Mapear el barrio", inPerson: "Recorrido a pie: árboles, baldíos, microbasurales y comercios.", learn: "Mapas abiertos y cómo cargar lo que vemos.", proof: "Puntos cargados en el mapa." },
      { title: "Captura 3D y ciudad virtual", inPerson: "Escaneo con el celular de una fachada o un objeto para sumarlo a la Alta Gracia virtual.", learn: "Captura 3D y cómo se arma una escena junto a los agentes.", proof: "Un lugar nuevo en la ciudad virtual." },
    ],
  },
  {
    name: "De lo digital a lo real",
    when: "Agosto 2027 · semanas 9 y 10",
    sessions: [
      { title: "Cuidar la ciudad", inPerson: "Jornada de plantación o de cuidado del agua en el Tajamar.", learn: "Elegir una mejora con datos y hacerle seguimiento.", proof: "La acción registrada con fotos y lugar." },
      { title: "Un servicio para un comercio", inPerson: "Visita a un comercio para armar juntos su lugar en la ciudad virtual.", learn: "Presupuesto, acuerdo y entrega.", proof: "Un comercio que aprueba su entrega." },
      { title: "Festival", inPerson: "Empezamos a preparar una experiencia para el festival de Colectividades.", learn: "Crear algo para el público y probarlo.", proof: "Un primer prototipo probado por gente de afuera." },
      { title: "Muestra y bienvenida", inPerson: "Muestra abierta a la ciudad: cada creador presenta lo que hizo y recibe a una persona de los 20 siguientes.", learn: "Documentar, contar y enseñar.", proof: "Una persona nueva acompañada." },
    ],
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
        Nuestro primer socio es la Asociación Civil AlterMundi. Todavía no tenemos otros fondos. Estamos postulando a la Beca Mozilla 2027/2028 y buscamos más financiadores, fundaciones, empresas y organismos públicos que quieran acompañar a los primeros 20 creadores y a la Alta Gracia virtual.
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
            <a href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-sm bg-[#e9a23b] px-6 font-semibold text-[#2b1d14] transition-colors hover:bg-[#f2b65c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4e6]">
              Recorré el primer prototipo ↗
            </a>
            <p className="mt-8 font-mono text-sm text-[#fff4e6]/85">Carta de intención de Saira Asua · Alta Gracia, Córdoba, Argentina</p>
          </div>
          <p className="text-right font-mono text-[11px] text-[#fff4e6]/70"><Credit photo={photos.hero} /></p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <section aria-labelledby="virtual-title" className="border-t border-[#2b1d14]/15 py-12 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a4472a]">El prototipo</p>
          <h2 id="virtual-title" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">La Alta Gracia virtual en 3D</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#2b1d14]/85">
            Una maqueta navegable de la ciudad, en desarrollo: de las sierras al Tajamar, la Estancia, la llegada del tren en 1915 y la plaza.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#2b1d14]/85">
            El primer prototipo ya está abierto: se recorre desde el navegador, en la compu o el celular, sin registrarse. Tiene museos con datos, la Gruta de Lourdes, la casa de Illia y juegos en sus lugares, como el pulpo de la bateíta.
          </p>
          <a href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-sm bg-[#a4472a] px-6 font-semibold text-[#fff4e6] transition-colors hover:bg-[#8a3a22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a4472a] focus-visible:ring-offset-2">
            Entrar a la Alta Gracia virtual ↗
          </a>
          <PrototypeEmbed src={PROTOTYPE_URL} poster="/altagracia360/recorrido.jpg" />
          <p className="mt-3 text-sm text-[#2b1d14]/75">Arrastrá para mirar, Q para viajar y F para caminar; en el celular, con el dedo. Para verla en grande, usá el botón de arriba.</p>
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

        <Section id="aprender" kicker="Aprender haciendo" title="Un espacio de aprendizaje continuo">
          <p>
            AltaGracIA 360° es también una escuela abierta: aprendemos a usar la IA aplicándola a un proyecto real, la Alta Gracia virtual y las mejoras en la ciudad. No hace falta saber programar ni hablar inglés: se aprende haciendo, en grupo y con el propio Daimon.
          </p>
          <p>
            Lo que casi ningún curso de vibe coding enseña es el centro de esta escuela: cuidar la compu y los espacios comunes, ordenar la información, usar git e issues, trabajar en equipo, publicar una web y entender la infraestructura.
          </p>
          <p>
            El recorrido es una Oca de los Creadores, inspirada en la que armamos para la Escuela de la Creatividad de los peques: cada encuentro es un casillero con un superpoder y una prueba concreta. La Oca avanza con lo que hizo cada persona, no con lo que generó la IA.
          </p>
          <p>
            La formación es intensiva y entra completa en el primer bloque de la beca, de junio a agosto de 2027: los primeros 20 creadores harían los 20 encuentros en diez semanas, dos por semana. Cada encuentro es presencial, de tres horas, y entre uno y otro hay tareas en el territorio y práctica con su Daimon. Después, el resto de la beca es el laboratorio: hacer crecer la Alta Gracia virtual, mejorar la real y que cada creador acompañe a una persona de los 20 siguientes.
</p>
          <div className="space-y-10 pt-2">
            {learningBlocks.map((block, bi) => (
              <div key={block.name}>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#a4472a]">Tramo {bi + 1} · {block.when}</p>
                <h3 className="mt-1 text-lg font-extrabold text-[#2b1d14] sm:text-xl">{block.name}</h3>
                <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                  {block.sessions.map((session, si) => (
                    <li key={session.title} className="rounded-sm border border-[#2b1d14]/10 bg-white/70 p-4 text-[15px] leading-relaxed sm:text-base">
                      <p className="font-extrabold text-[#2b1d14]">
                        <span className="font-mono text-[#a4472a]">{String(bi * 4 + si + 1).padStart(2, "0")}</span> {session.title}
                      </p>
                      <p className="mt-2"><span className="font-semibold text-[#2b1d14]">En persona:</span> {session.inPerson}</p>
                      <p className="mt-1"><span className="font-semibold text-[#2b1d14]">Aprendemos:</span> {session.learn}</p>
                      <p className="mt-1"><span className="font-semibold text-[#2b1d14]">Prueba:</span> {session.proof}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="text-base italic text-[#2b1d14]/70">Es una propuesta inicial: el programa lo terminamos de armar con el grupo.</p>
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
          <p className="text-xl leading-relaxed text-[#2b1d14]">
            Soy Sai. Tengo 32 años, soy mamá y vivo en Alta Gracia. Con mis hijos fui aprendiendo que a la IA se la entiende haciendo y jugando, y eso es lo que quiero compartir con mi ciudad. Trabajo y me formo en AlterMundi.
          </p>
          <p>
            Lo que hago es agarrar una idea dicha al pasar, en un audio o en una charla, y convertirla en algo que funciona: una web, un video, un juego, una ciudad en 3D. No programo a la manera clásica: hablo. Converso con agentes de IA, los dirijo, los corrijo, y entre todos construimos. Empecé hace dos años y hoy trabajo todos los días con agentes que me conocen y me recuerdan.
          </p>
          <p>
            Vengo del barrio, de la educación popular y de la salud comunitaria, y eso se nota en lo que hago: para mí la tecnología no es un producto para consumir, es algo que una comunidad tiene que poder hacer suyo. Hoy coordino proyectos en SAI y entreno modelos en Phideus y PsicopoMPo.
          </p>
          <p className="font-semibold text-[#a4472a]">
            En el fondo, lo que hago es abrir puertas: que alguien sin título ni inglés también pueda crear.
          </p>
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
