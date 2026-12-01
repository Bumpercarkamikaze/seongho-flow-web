import { assets, hero, proposals, site } from '../content/project'
import { Figure } from '../components/Figure'
import { Link } from '../router'
import { delay } from '../components/SectionIntro'
import { HeroPlan } from '../diagrams/HeroPlan'

export function Hero() {
  // SF-04 조감도가 확보되면 assets.hero.src만 채우면 이미지로 교체된다.
  const hasRender = Boolean(assets.hero.src)

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <p className="hero__org" data-reveal>
          {site.name} &nbsp;/&nbsp; {site.org}
        </p>
        <h1 id="hero-title" className="display hero__title" data-reveal style={delay(80)}>
          {hero.title.map((l) => (
            <span className="line" key={l}>
              {l}
            </span>
          ))}
        </h1>
        <div className="hero__row" data-reveal style={delay(180)}>
          <p className="lead">{hero.body}</p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href={hero.ctaPrimary.href}>
              {hero.ctaPrimary.label} <span className="arrow">↓</span>
            </a>
            <a className="text-link" href={hero.ctaSecondary.href}>
              {hero.ctaSecondary.label}
            </a>
          </div>
        </div>

        <div className="hero__visual" data-reveal style={delay(300)}>
          {hasRender ? (
            <Figure asset={assets.hero} priority />
          ) : (
            <>
              <HeroPlan />
              <ul className="hero__legend">
                {hero.legend.map((item, i) => (
                  <li key={item.no}>
                    <Link to={proposals[i].path} className="hero__legend-item">
                      <span className="hero__legend-no" style={item.no === '03' ? { color: 'var(--qs)' } : undefined}>
                        {item.no}
                      </span>
                      <span className="hero__legend-name">
                        {item.name} <span className="hero__legend-arrow" aria-hidden="true">→</span>
                      </span>
                      <span className="hero__legend-text">{item.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="note hero__footnote">{hero.diagramNote}</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
