import type { CSSProperties, ReactNode } from 'react'

interface Props {
  id: string
  no?: string
  eyebrow: string
  title: string | readonly string[]
  lead?: string
  aside?: ReactNode
  /** 상세 페이지에서는 h1, 홈 섹션에서는 h2 */
  as?: 'h1' | 'h2'
}

export const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

export function SectionIntro({ id, no, eyebrow, title, lead, aside, as: Heading = 'h2' }: Props) {
  const lines = typeof title === 'string' ? [title] : title
  return (
    <header className="intro">
      <p className="eyebrow intro__eyebrow" data-reveal>
        {no && <span className="eyebrow__no">{no}</span>}
        {eyebrow}
      </p>
      <Heading className="h2 intro__title" id={`${id}-title`} data-reveal style={delay(80)}>
        {lines.map((l) => (
          <span className="line" key={l}>
            {l}
          </span>
        ))}
      </Heading>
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
