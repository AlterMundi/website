"use client"

import { useState } from "react"

export function PrototypeEmbed({ src, poster }: { src: string; poster: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-sm bg-black shadow-lg">
      {open ? (
        <iframe
          src={src}
          title="Alta Gracia virtual · primer prototipo"
          allow="fullscreen; autoplay; xr-spatial-tracking; gyroscope; accelerometer"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group absolute inset-0 size-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#e9a23b]"
          aria-label="Cargar el primer prototipo de la Alta Gracia virtual en esta página"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" className="absolute inset-0 size-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
          <span className="relative inline-flex min-h-12 items-center rounded-sm bg-[#e9a23b] px-6 font-semibold text-[#2b1d14] shadow-md">
            ▶ Recorrer la ciudad acá
          </span>
        </button>
      )}
    </div>
  )
}
