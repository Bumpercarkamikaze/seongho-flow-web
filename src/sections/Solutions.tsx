import { assets, proposals, solutions, type ProposalKey } from '../content/project'
import { Link } from '../router'
import { SectionIntro } from '../components/SectionIntro'
import { PickupElevation } from '../diagrams/PickupElevation'

/** 홈 개요의 대표 시각 — 각 상세 페이지의 핵심 시안을 재사용한다 */
function Visual({ k }: { k: ProposalKey }) {
  if (k === 'pickup-wall') {
    return (
      <div className="sol__diagram">
        <PickupElevation />
      </div>
    )
  }
  const a = k === 'space-flow' ? assets.checkoutBoard : assets.quickshelfDarkBoard
  return <img src={a.src!} alt="" width={a.width} height={a.height} loading="lazy" decoding="async" />
}

export function Solutions() {
  return (
    <section id="solutions" className="section" aria-labelledby="solutions-title">
      <div className="container">
        <SectionIntro id="solutions" eyebrow={solutions.eyebrow} title={solutions.title} lead={solutions.lead} />

        <ol className="sol">
          {proposals.map((p, i) => (
            <li key={p.key} className={`sol__item sol__item--${p.key}${i % 2 ? ' sol__item--flip' : ''}`} data-reveal>
              <Link to={p.path} className="sol__visual" tabIndex={-1} aria-hidden="true">
                <Visual k={p.key} />
              </Link>
              <div className="sol__text">
                <p className="sol__kicker">
                  <span className="sol__no">{p.no}</span>
                  <span>{p.name}</span>
                  <span className="sol__sub">{p.kicker}</span>
                </p>
                <h3 className="h3 sol__title">
                  {p.title.map((l) => (
                    <span className="line" key={l}>
                      {l}
                    </span>
                  ))}
                </h3>
                <p className="body">{p.summary}</p>
                <ul className="sol__points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {p.pointsNote && <p className="note">{p.pointsNote}</p>}
                <Link to={p.path} className="btn btn--primary sol__cta">
                  {p.no} {p.name} {solutions.cta} <span className="arrow sol__arrow">→</span>
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
