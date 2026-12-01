import { Icon, type IconName } from '../components/Icon'
import { impact } from '../content/project'
import { SectionIntro, delay } from '../components/SectionIntro'

export function Impact() {
  return (
    <section id="impact" className="section" aria-labelledby="impact-title">
      <div className="container">
        <SectionIntro id="impact" eyebrow={impact.eyebrow} title={impact.title} lead={impact.body} />

        <ol className="logic">
          {impact.logic.map((l, i) => (
            <li key={l.no} className="logic__row" data-reveal style={delay(i * 100)}>
              <span className="logic__no">{l.no}</span>
              <span className="logic__name">{l.name}</span>
              <span className="logic__verb">{l.verb}</span>
              <span className="logic__text">{l.text}</span>
            </li>
          ))}
        </ol>

        <div data-reveal>
          <table className="compare-table">
            <caption>
              <span className="h3">동선의 변화</span>
            </caption>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">{impact.compare.beforeTitle}</th>
                <th scope="col">{impact.compare.afterTitle}</th>
              </tr>
            </thead>
            <tbody>
              {impact.compare.rows.map((r) => (
                <tr key={r.topic}>
                  <th scope="row">{r.topic}</th>
                  <td className="is-before">{r.before}</td>
                  <td className="is-after">{r.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="impact__grid">
          <div className="impact__effects" data-reveal>
            <h3 className="h4 impact__list-title">기대 효과</h3>
            <ul>
              {impact.effects.map((e) => (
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
              {impact.effectsNote}
            </p>
          </div>
          <div className="impact__verify" data-reveal style={delay(120)}>
            <h3 className="h4 impact__list-title">후속 검증</h3>
            <ol className="verify-list">
              {impact.verify.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ol>
            <p className="small" style={{ marginTop: 20 }}>
              {impact.verifyNote}
            </p>
          </div>
        </div>

        <div className="impact__cta" data-reveal>
          <p className="h3">
            <span className="line">계산 지점을 늘리고,</span>
            <span className="line">구매 동선을 나누고,</span>
            <span className="line" style={{ color: 'var(--accent)' }}>
              보충 작업을 줄입니다.
            </span>
          </p>
          <a className="btn btn--primary" href={impact.cta.href}>
            {impact.cta.label} <span className="arrow">↑</span>
          </a>
        </div>
      </div>
    </section>
  )
}
