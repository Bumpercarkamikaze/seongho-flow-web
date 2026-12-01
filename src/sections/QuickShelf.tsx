import { useState } from 'react'
import { assets, quickShelf } from '../content/project'
import { Figure } from '../components/Figure'
import { SectionIntro, delay } from '../components/SectionIntro'
import { TelescopicDiagram, type TeleMode } from '../diagrams/TelescopicDiagram'

export function QuickShelf() {
  const t = quickShelf.telescopic
  const [mode, setMode] = useState<TeleMode>('base')
  const current = t.modes.find((m) => m.key === mode)!

  return (
    <section id="quickshelf" className="section qs" aria-labelledby="quickshelf-title">
      <div className="container">
        <SectionIntro
          as="h1"
          id="quickshelf"
          no={quickShelf.no}
          eyebrow={quickShelf.eyebrow}
          title={quickShelf.title}
          lead={quickShelf.body}
          aside={<p className="qs__scope">{quickShelf.scope}</p>}
        />

        {/* QS-03 main board */}
        <div className="qs__board" data-reveal>
          <Figure asset={assets.quickshelfDarkBoard} />
        </div>

        {/* 3 structure points */}
        <ol className="qs__structure">
          {quickShelf.structure.map((s, i) => (
            <li key={s.no} className="qs__point" data-reveal style={delay(i * 100)}>
              <span className="qs__point-no">{s.no}</span>
              <h3 className="h4">{s.title}</h3>
              <p className="small">{s.text}</p>
            </li>
          ))}
        </ol>

        {/* QS-01 earlier fixed board */}
        <div className="qs__board" data-reveal>
          <Figure asset={assets.quickshelfBoard} />
        </div>

        {/* telescopic development */}
        <div className="qs__tele">
          <div className="qs__tele-text" data-reveal>
            <p className="eyebrow eyebrow--plain" style={{ color: 'var(--qs)' }}>
              {t.eyebrow}
            </p>
            <h3 className="h3">{t.title}</h3>
            <p className="body">{t.text}</p>
            <dl className="qs__roles">
              {t.roles.map((r) => (
                <div key={r.title}>
                  <dt>{r.title}</dt>
                  <dd>{r.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="qs__tele-fig" data-reveal style={delay(120)}>
            <div className="sim">
              <div className="sim__bar">
                <span className="sim__caption">위에서 본 상자 · 깊이 방향 신축</span>
                <div className="segmented" role="group" aria-label="신축 상태">
                  {t.modes.map((m) => (
                    <button key={m.key} type="button" aria-pressed={mode === m.key} onClick={() => setMode(m.key as TeleMode)}>
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="sim__canvas">
                <TelescopicDiagram mode={mode} />
              </div>
              <div className="sim__result" aria-live="polite" style={{ gridTemplateColumns: 'auto 1fr' }}>
                <span className="qs__packs">
                  <span className="qs__packs-num">{current.packs}</span>
                  <span className="qs__packs-unit">팩</span>
                </span>
                <span className="small" style={{ alignSelf: 'center' }}>
                  {current.desc} · {t.basis}
                </span>
              </div>
            </div>
            <div className="diagram-foot">
              <span className="figure__meta">
                <span className="tag tag--placeholder">임시 도식</span>
                <span className="figure__id">QS-02</span>
              </span>
              <p className="note">{quickShelf.diagramNote}</p>
            </div>
            <ul className="qs__checks" aria-label="검증 과제">
              {t.checks.map((c) => (
                <li key={c} className="tag">
                  검증 · {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* cycle */}
        <div className="qs__cycle">
          <h3 className="h3 qs__cycle-head" data-reveal>
            한 상자가 도는 순서
          </h3>
          <ol className="steps">
            {quickShelf.cycle.map((s, i) => (
              <li key={s.no} className="step" data-reveal style={delay(i * 90)}>
                <span className="step__no">{s.no}</span>
                <span className="step__title">{s.title}</span>
                <span className="step__text">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="qs__bottom">
          <div className="qs__inventory" data-reveal>
            <h3 className="h3">{quickShelf.inventory.title}</h3>
            <p className="body">{quickShelf.inventory.text}</p>
          </div>
          <div className="qs__ph" data-reveal style={delay(120)}>
            <Figure asset={assets.quickshelfTelescopic} />
          </div>
        </div>

        <p className="note section-note">{quickShelf.note}</p>
      </div>
    </section>
  )
}
