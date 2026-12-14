import Badge from './Badge'
import Card from './Card'
import { CheckIcon, PawIcon } from './icons'

export default function TeamCard({ member }) {
  return (
    <Card
      as="article"
      className="relative flex h-full flex-col overflow-hidden p-6 transition duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md"
    >
      <PawIcon
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rotate-12 text-primary/[0.04]"
      />

      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-primary/15 bg-primary/10 font-display text-xl font-extrabold text-primary"
        >
          {member.initials}
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold text-ink">{member.name}</h3>
          <p className="mt-2">
            <Badge tone="accent">{member.specialty}</Badge>
          </p>
        </div>
      </div>

      <p className="mt-5 flex-1 text-sm leading-6 text-muted">{member.description}</p>

      {Array.isArray(member.focus) && (
        <ul className="mt-5 space-y-2 border-t border-line pt-4">
          {member.focus.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs leading-5 text-muted">
              <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-xs font-medium text-primary">{member.experience}</p>
    </Card>
  )
}
