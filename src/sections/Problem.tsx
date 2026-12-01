import { assets, problem } from '../content/project'
import { Figure } from '../components/Figure'
import { SectionIntro, delay } from '../components/SectionIntro'
import { ProblemDiagram } from '../diagrams/ProblemDiagram'

export function Problem() {
  return (
    <section id="problem" className="section" aria-labelledby="problem-title">
      <div className="container">
        <SectionIntro
          id="problem"
          eyebrow={problem.eyebrow}
          title={problem.title}
          lead={problem.body}
          aside={<span className="tag tag--placeholder">가설 · 현장 관찰 전</span>}
        />

        <div className="problem__visual" data-reveal>
          <div className="diagram-wrap">
            <ProblemDiagram />
          </div>
          <div className="diagram-foot">
            <div className="legend" aria-hidden="true">
              <span className="legend__item">
                <span className="legend__swatch legend__swatch--accent" /> 결제 중
              </span>
              <span className="legend__item">
                <span className="legend__swatch legend__swatch--problem" /> 대기 · 작업
              </span>
              <span className="legend__item">
                <span className="legend__swatch legend__swatch--ring" /> 겹침 가설 지점
              </span>
              <span className="legend__item">
                <span className="legend__swatch legend__swatch--line" /> 구매 고객 이동
              </span>
            </div>
            <p className="note">{problem.diagramNote}</p>
          </div>
        </div>

        <ol className="points">
          {problem.points.map((p, i) => (
            <li key={p.no} className="point" data-reveal style={delay(i * 100)}>
              <span className="point__no">{p.no}</span>
              <h3 className="h4">{p.title}</h3>
              <p className="body">{p.text}</p>
              <dl className="point__dl">
                <dt className="point__dt">개선 방향</dt>
                <dd className="point__dd">{p.direction}</dd>
                <dt className="point__dt">검증할 지표</dt>
                <dd className="point__dd">{p.metric}</dd>
              </dl>
            </li>
          ))}
        </ol>

        <div className="problem__extra" data-reveal>
          <h3 className="h3">{problem.extra.title}</h3>
          <p className="lead">{problem.extra.text}</p>
        </div>

        <div className="problem__photo" data-reveal>
          <Figure asset={assets.sitePhoto} />
          <p className="note" style={{ marginTop: 16 }}>
            {problem.hypothesisNote}
          </p>
        </div>
      </div>
    </section>
  )
}
