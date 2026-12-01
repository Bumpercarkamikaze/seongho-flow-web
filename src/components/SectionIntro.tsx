import type { CSSProperties, ReactNode } from 'react'

interface Props {
  id: string
  no?: string
  eyebrow: string
  title: string | readonly string[]
  lead?: string
  aside?: ReactNode
}

export const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

export function SectionIntro({ id, no, eyebrow, title, lead, aside }: Props) {
  const lines = typeof title === 'string' ? [title] : title
  return (
    <header className="intro">
      <p className="eyebrow intro__eyebrow" data-reveal>
        {no && <span className="eyebrow__no">{no}</span>}
        {eyebrow}
      </p>
      <h2 className="h2 intro__title" id={`${id}-title`} data-reveal style={delay(80)}>
        {lines.map((l) => (
          <span className="line" key={l}>
            {l}
          </span>
        ))}
      </h2>
      {lead && (
        <p className="lead intro__lead" data-reveal style={delay(160)}>
          {lead}
        </p>
      )}
      {aside && (
        <div className="intro__aside" data-reveal style={delay(220)}>
          {aside}
        </div>
      )}
    </header>
  )
}
