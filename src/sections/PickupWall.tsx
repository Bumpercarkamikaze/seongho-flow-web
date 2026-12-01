import { Icon, type IconName } from '../components/Icon'
import { useRef, useState } from 'react'
import { assets, pickupWall } from '../content/project'
import { Figure } from '../components/Figure'
import { SectionIntro, delay } from '../components/SectionIntro'
import { useInViewOnce } from '../components/useReveal'
import { PickupElevation } from '../diagrams/PickupElevation'
import { PickupFlowPlan, type PickupState } from '../diagrams/PickupFlowPlan'
import { PickupSection } from '../diagrams/PickupSection'

export function PickupWall() {
  const p = pickupWall
  const [state, setState] = useState<PickupState>('before')
  const touched = useRef(false)
  const planRef = useRef<HTMLDivElement>(null)

  // Space Flow 비교와 같은 패턴: 처음 보일 때 한 번 '변경 후'로 전환 (조작하면 자동 전환 안 함)
  useInViewOnce(planRef, () => {
    window.setTimeout(() => {
      if (!touched.current) setState('after')
    }, 1200)
  })
  const pick = (s: PickupState) => {
    touched.current = true
    setState(s)
  }
  const current = state === 'before' ? p.compare.before : p.compare.after
  const hasExteriorRender = Boolean(assets.pickupExterior.src)

  return (
    <section id="pickup-wall" className="section pw" aria-labelledby="pickup-wall-title">
      <div className="container">
        <SectionIntro
          as="h1"
          id="pickup-wall"
          no={p.no}
          eyebrow={`${p.eyebrow} · ${p.subtitle}`}
          title={p.title}
          lead={p.body}
          aside={<span className="tag">서비스 제안</span>}
        />

        {/* role split */}
        <div className="pw__roles" data-reveal>
          <p className="pw__notthis">{p.notThis}</p>
          <ol className="pw__roles-list" aria-label="세 개선안의 역할">
            {p.roles.map((r) => (
              <li key={r.no} className={`pw__role${'current' in r && r.current ? ' is-current' : ''}`}>
                <span className="pw__role-no">{r.no}</span>
                <span className="pw__role-name">{r.name}</span>
                <span className="pw__role-text">{r.text}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* main visual — exterior elevation */}
        <div className="pw__hero" data-reveal>
          {hasExteriorRender ? (
            <Figure asset={assets.pickupExterior} />
          ) : (
            <>
              <div className="diagram-wrap">
                <PickupElevation />
              </div>
              <div className="diagram-foot">
                <span className="figure__meta">
                  <span className="tag tag--placeholder">임시 도식</span>
                  <span className="figure__id">PW-01</span>
                </span>
                <p className="note">{p.elevation.note}</p>
              </div>
            </>
          )}
        </div>

        {/* before / after */}
        <div className="pw__compare">
          <div className="pw__compare-head" data-reveal>
            <h3 className="h3">{p.compare.title}</h3>
            <p className="body">{p.compare.text}</p>
          </div>
          <div ref={planRef} data-reveal style={delay(100)}>
            <div className="sim">
              <div className="sim__bar">
                <span className="sim__caption">같은 평면 · 같은 방문객 가정</span>
                <div className="segmented" role="group" aria-label="수령 동선 비교">
                  <button type="button" aria-pressed={state === 'before'} onClick={() => pick('before')}>
                    변경 전
                  </button>
                  <button type="button" aria-pressed={state === 'after'} onClick={() => pick('after')}>
                    변경 후
                  </button>
                </div>
              </div>
              <div className="sim__canvas">
                <PickupFlowPlan state={state} />
              </div>
              <p className="pw__compare-result" data-state={state} aria-live="polite">
                <span className="sim__result-tag">{current.label}</span>
                <span>{current.summary}</span>
              </p>
            </div>
            <div className="diagram-foot">
              <div className="legend" aria-hidden="true">
                <span className="legend__item">
                  <span className="legend__swatch legend__swatch--general" /> {p.compare.legend.general}
                </span>
                <span className="legend__item">
                  <span className="legend__swatch legend__swatch--accent" /> {p.compare.legend.pickup}
                </span>
                <span className="legend__item">
                  <span className="legend__swatch legend__swatch--rider" /> {p.compare.legend.rider}
                </span>
                <span className="legend__item">
                  <span className="legend__swatch legend__swatch--staff" /> {p.compare.legend.staff}
                </span>
                <span className="legend__item">
                  <span className="legend__swatch legend__swatch--ring" /> {p.compare.legend.overlap}
                </span>
              </div>
              <p className="note">{p.compare.note}</p>
            </div>
          </div>
        </div>

        {/* design detail */}
        <div className="pw__detail-grid">
          <div className="pw__detail-text" data-reveal>
            <p className="eyebrow eyebrow--plain">디자인 시안 · 상세</p>
            <h3 className="h3">{p.detail.title}</h3>
            <p className="body">{p.detail.text}</p>
            <dl className="pw__components">
              {p.detail.components.map((c) => (
                <div key={c.title}>
                  <dt>{c.title}</dt>
                  <dd>{c.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="pw__detail-fig" data-reveal style={delay(120)}>
            <div className="diagram-wrap">
              <PickupSection />
            </div>
            <div className="diagram-foot">
              <span className="figure__meta">
                <span className="tag tag--placeholder">임시 도식</span>
                <span className="figure__id">PW-02</span>
              </span>
              <p className="note">{p.detail.sectionNote}</p>
            </div>
            <dl className="spec-table" aria-label="초기 콘셉트 제안값">
              {p.detail.specs.map((s) => (
                <div key={s.k}>
                  <dt>{s.k}</dt>
                  <dd>{s.v}</dd>
                </div>
              ))}
            </dl>
            <p className="note" style={{ marginTop: 14 }}>
              {p.detail.specNote}
            </p>
          </div>
        </div>

        {/* scenario */}
        <div className="pw__flows">
          <h3 className="h3" data-reveal>
            누가, 어디서, 어떻게 받는가.
          </h3>
          <div className="lanes" data-reveal style={delay(80)}>
            {p.flows.map((f) => (
              <div key={f.key} className={`lane lane--${f.key}`}>
                <div className="lane__who">
                  <span className="lane__name">{f.who}</span>
                  <span className="lane__where">{f.where}</span>
                </div>
                <ol className="lane__steps">
                  {f.steps.map((s) => (
                    <li key={s} className="lane__step">
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="note" data-reveal>
            {p.flowNote}
          </p>
        </div>

        {/* effects & metrics */}
        <div className="impact__grid pw__effects">
          <div className="impact__effects" data-reveal>
            <h3 className="h4 impact__list-title">기대 효과</h3>
            <ul>
              {p.effects.map((e) => (
                <li key={e.title} className="effect">
                  <span className="effect__icon">
                    <Icon name={e.icon as IconName} />
                  </span>
                  <span className="effect__title">{e.title}</span>
                  <span className="small">{e.text}</span>
                </li>
              ))}
            </ul>
            <p className="note" style={{ marginTop: 20 }}>
              {p.effectsCaveat}
            </p>
          </div>
          <div className="impact__verify" data-reveal style={delay(120)}>
            <h3 className="h4 impact__list-title">검증 지표</h3>
            <ol className="verify-list">
              {p.metrics.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ol>
            <p className="small" style={{ marginTop: 20 }}>
              {p.metricsNote}
            </p>
          </div>
        </div>

        {/* real-world evidence */}
        <div className="cases">
          <h3 className="h3 cases__title" data-reveal>
            {p.cases.title}
          </h3>
          {p.cases.groups.map((g) => (
            <div key={g.kind} className="cases__group" data-reveal>
              <p className="cases__kind">{g.kind}</p>
              <ul className="cases__list">
                {g.items.map((c) => (
                  <li key={c.name} className="case">
                    <span className="case__name">
                      {c.name}
                      {c.date && <span className="case__date">{c.date}</span>}
                    </span>
                    <span className="case__fact">{c.fact}</span>
                    <span className="case__links">
                      {c.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-link">
                          {l.label} <span aria-hidden="true">↗</span>
                          <span className="sr-only">(새 창)</span>
                        </a>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="cases__caveat" data-reveal>
            <p className="small">{p.cases.caveat}</p>
            <p className="small">{p.cases.imageNote}</p>
          </div>
        </div>

        {/* conditions */}
        <div className="pw__conditions">
          <h3 className="h3" data-reveal>
            {p.conditions.title}
          </h3>
          <div className="pw__details">
            {p.conditions.items.map((d, i) => (
              <div key={d.title} className="pw__detail" data-reveal style={delay((i % 3) * 80)}>
                <h4 className="h4">{d.title}</h4>
                <p className="small">{d.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pw__app" data-reveal>
          <span className="tag" style={{ alignSelf: 'flex-start' }}>
            Phase 02
          </span>
          <h3 className="h3">{p.app.title}</h3>
          <p className="body">{p.app.text}</p>
        </div>

        <p className="note section-note">{p.note}</p>
      </div>
    </section>
  )
}
