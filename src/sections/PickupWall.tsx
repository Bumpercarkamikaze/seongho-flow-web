import { assets, pickupWall } from '../content/project'
import { Figure } from '../components/Figure'
import { SectionIntro, delay } from '../components/SectionIntro'
import { PickupSection } from '../diagrams/PickupSection'

export function PickupWall() {
  return (
    <section id="pickup-wall" className="section" aria-labelledby="pickup-wall-title">
      <div className="container">
        <SectionIntro
          id="pickup-wall"
          no={pickupWall.no}
          eyebrow={pickupWall.eyebrow}
          title={pickupWall.title}
          lead={pickupWall.body}
          aside={<span className="tag">서비스 제안</span>}
        />

        <div className="pw__diagram" data-reveal>
          <p className="h3 pw__statement">{pickupWall.sectionStatement}</p>
          <div className="diagram-wrap">
            <PickupSection />
          </div>
          <div className="diagram-foot">
            <span className="figure__meta">
              <span className="tag tag--placeholder">임시 도식</span>
              <span className="figure__id">PW-02</span>
            </span>
            <p className="note">{pickupWall.diagramNote}</p>
          </div>
        </div>

        <div className="lanes" data-reveal>
          <div className="lane lane--customer">
            <div className="lane__who">
              <span className="lane__name">고객</span>
              <span className="lane__where">점외 · 전면</span>
            </div>
            <ol className="lane__steps">
              {pickupWall.customerFlow.map((s) => (
                <li key={s} className="lane__step">
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="lane lane--staff">
            <div className="lane__who">
              <span className="lane__name">직원</span>
              <span className="lane__where">점내 · 후면</span>
            </div>
            <ol className="lane__steps">
              {pickupWall.staffFlow.map((s) => (
                <li key={s} className="lane__step">
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="pw__details">
          {pickupWall.details.map((d, i) => (
            <div key={d.title} className="pw__detail" data-reveal style={delay(i * 80)}>
              <h3 className="h4">{d.title}</h3>
              <p className="small">{d.text}</p>
            </div>
          ))}
        </div>

        <div className="pw__bottom">
          <div className="pw__app" data-reveal>
            <span className="tag" style={{ alignSelf: 'flex-start' }}>
              Phase 02
            </span>
            <h3 className="h3">{pickupWall.app.title}</h3>
            <p className="body">{pickupWall.app.text}</p>
          </div>
          <div className="pw__ext" data-reveal style={delay(120)}>
            <Figure asset={assets.pickupExterior} />
          </div>
        </div>

        <p className="note section-note">{pickupWall.note}</p>
      </div>
    </section>
  )
}
