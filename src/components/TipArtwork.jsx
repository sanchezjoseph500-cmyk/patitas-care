import {
  HeartPulseIcon,
  PawIcon,
  SparklesIcon,
  StethoscopeIcon,
  SyringeIcon,
} from './icons'

const artworkIcons = {
  stethoscope: StethoscopeIcon,
  syringe: SyringeIcon,
  'heart-pulse': HeartPulseIcon,
  sparkles: SparklesIcon,
}

export default function TipArtwork({ icon = 'paw' }) {
  const Icon = artworkIcons[icon] ?? PawIcon

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-teal-50 via-canvas to-accent/10"
    >
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="330" cy="58" r="92" className="fill-primary/[0.07]" />
        <circle cx="65" cy="260" r="105" className="fill-accent/[0.09]" />
        <path
          d="M-20 230c70-46 130-32 190 6s120 39 250-24"
          fill="none"
          strokeWidth="1.5"
          className="stroke-primary/15"
        />
        <path
          d="M-20 250c70-46 130-32 190 6s120 39 250-24"
          fill="none"
          strokeWidth="1.5"
          className="stroke-primary/10"
        />
        <g className="fill-primary/[0.06]">
          <ellipse cx="72" cy="74" rx="11" ry="14" />
          <ellipse cx="92" cy="64" rx="10" ry="13" />
          <ellipse cx="112" cy="72" rx="10" ry="13" />
          <path d="M92 82c-15 0-26 11-26 24 0 8 6 13 14 13 4 0 8-2 12-2s8 2 12 2c8 0 14-5 14-13 0-13-11-24-26-24Z" />
        </g>
      </svg>

      <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-primary/15 bg-surface/90 text-primary shadow-sm sm:h-24 sm:w-24">
        <Icon className="h-9 w-9 sm:h-10 sm:w-10" />
      </span>

      <PawIcon className="absolute bottom-5 right-5 h-8 w-8 rotate-12 text-primary/20" />
    </div>
  )
}
