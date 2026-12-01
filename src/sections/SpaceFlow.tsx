import { useRef, useState } from 'react'
import { assets, spaceFlow } from '../content/project'
import { Figure } from '../components/Figure'
import { SectionIntro, delay } from '../components/SectionIntro'
import { useInViewOnce } from '../components/useReveal'
import { ConcurrentCheckout, type CheckoutState } from '../diagrams/ConcurrentCheckout'

export function SpaceFlow() {
  const c = spaceFlow.compare
  const [state, setState] = useState<CheckoutState>('before')
  const touched = useRef(false)
  const simRef = useRef<HTMLDivElement>(null)

  // 처음 화면에 들어오면 한 번 '변경 후'로 전환해 인과관계를 보여준다. (사용자가 조작하면 자동 전환 안 함)
  useInViewOnce(simRef, () => {
    window.setTimeout(() => {
      if (!touched.current) setState('after')
    }, 1100)
  })

  const pick = (s: CheckoutState) => {
    touched.current = true
    setState(s)
  }

  const result = state === 'before' ? c.beforeResult : c.afterResult

  return (
    <section id="space-flow" className="section" aria-labelledby="space-flow-title">
      <div className="container">
        <SectionIntro
          as="h1"
          id="space-flow"
          no={spaceFlow.no}
          eyebrow={spaceFlow.eyebrow}
          title={spaceFlow.title}
          lead={spaceFlow.body}
          aside={<span className="tag tag--concept">대표 개선안</span>}
        />

        {/* 2 → 5 */}
        <div className="sf__compare">
          <div className="sf__numbers" data-reveal>
            <p className="bignum" aria-label={`${c.before}명에서 ${c.after}명으로`}>
              <span className="bignum__from">
                {c.before}
                <span className="bignum__unit">명</span>
              </span>
              <span className="bignum__arrow" aria-hidden="true">
                →
              </span>
              <span className="bignum__to">
                {c.after}
                <span className="bignum__unit">명</span>
              </span>
            </p>
            <p className="sf__label">{c.label}</p>
            <div className="conditions">
              <p className="conditions__title">배치 가정 · 조건</p>
              <ul>
                {c.conditions.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="conditions__disclaimer">{c.disclaimer}</p>
            </div>
          </div>

          <div className="sf__sim" ref={simRef} data-reveal style={delay(150)}>
            <div className="sim">
              <div className="sim__bar">
                <span className="sim__caption">학생 5명이 동시에 계산하러 온다면</span>
                <div className="segmented" role="group" aria-label="배치 비교">
                  <button type="button" aria-pressed={state === 'before'} onClick={() => pick('before')}>
                    변경 전
                  </button>
                  <button type="button" aria-pressed={state === 'after'} onClick={() => pick('after')}>
                    변경 후
                  </button>
                </div>
              </div>
              <div className="sim__canvas">
                <ConcurrentCheckout state={state} />
              </div>
              <p className="sim__result" data-state={state} aria-live="polite">
                <span className="sim__result-tag">{state === 'before' ? '변경 전' : '변경 후'}</span>
                <span>{result.started}</span>
                <span className="sim__result-wait">{result.waiting}</span>
              </p>
            </div>
          </div>
        </div>

        {/* 핵심 문구 */}
        <div className="sf__statement-block">
          <p className="statement" data-reveal>
            <span className="line">{spaceFlow.statement.lead}</span>
            <span className="line statement__rest">{spaceFlow.statement.rest}</span>
          </p>
          <div className="sf__statement-detail" data-reveal style={delay(120)}>
            <p className="body">{spaceFlow.statement.detail}</p>
          </div>
        </div>

        {/* SF-01 board */}
        <div className="sf__board">
          <div className="sf__board-head" data-reveal>
            <h3 className="h3">{spaceFlow.wall.title}</h3>
            <p className="body">{spaceFlow.wall.text}</p>
          </div>
          <div data-reveal style={delay(100)}>
            <Figure asset={assets.checkoutBoard} />
          </div>
        </div>

        {/* SF-02 lounge */}
        <div className="sf__lounge">
          <div className="sf__lounge-text" data-reveal>
            <p className="eyebrow eyebrow--plain">{spaceFlow.lounge.eyebrow}</p>
            <h3 className="h3">{spaceFlow.lounge.title}</h3>
            <p className="body">{spaceFlow.lounge.text}</p>
            <ol className="steps steps--col" aria-label="조리대 사용 순서">
              {spaceFlow.lounge.steps.map((s) => (
                <li key={s.no} className="step">
                  <span className="step__no">{s.no}</span>
                  <span className="step__title">{s.title}</span>
                  <span className="step__text">{s.text}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="sf__lounge-fig" data-reveal style={delay(120)}>
            <Figure asset={assets.loungeBoard} />
          </div>
        </div>

        {/* review */}
        <div className="review" data-reveal>
          <div className="review__head">
            <h3 className="h4">{spaceFlow.review.title}</h3>
            <p className="small">{spaceFlow.review.caution}</p>
          </div>
          <ul className="review__list">
            {spaceFlow.review.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <p className="note section-note">{spaceFlow.note}</p>
      </div>
    </section>
  )
}
