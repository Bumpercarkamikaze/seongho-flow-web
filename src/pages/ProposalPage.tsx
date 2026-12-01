import { useEffect } from 'react'
import { proposals, type ProposalKey } from '../content/project'
import { Link } from '../router'
import { SpaceFlow } from '../sections/SpaceFlow'
import { PickupWall } from '../sections/PickupWall'
import { QuickShelf } from '../sections/QuickShelf'

const SECTION: Record<ProposalKey, () => React.JSX.Element> = {
  'space-flow': SpaceFlow,
  'pickup-wall': PickupWall,
  quickshelf: QuickShelf,
}

/** 개선안 상세 페이지: 위치 표시 → 기존 섹션 전체 → 이전/다음 개선안 */
export function ProposalPage({ k }: { k: ProposalKey }) {
  const i = proposals.findIndex((p) => p.key === k)
  const p = proposals[i]
  const prev = proposals[i - 1]
  const next = proposals[i + 1]
  const Section = SECTION[k]

  useEffect(() => {
    document.title = `${p.no} ${p.name} — SEONGHO FLOW`
  }, [p])

  return (
    <div className={`page-detail page-detail--${k}`}>
      <nav className="container crumbs" aria-label="개선안 이동">
        <Link to="/#solutions" className="crumbs__back">
          <span aria-hidden="true">←</span> 세 가지 개선안
        </Link>
        <ol className="crumbs__steps">
          {proposals.map((q) => (
            <li key={q.key}>
              <Link to={q.path} className="crumbs__step" aria-current={q.key === k ? 'page' : undefined}>
                <span className="crumbs__no">{q.no}</span> {q.name}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <Section />

      <nav className="container pager" aria-label="이전·다음 개선안">
        {prev ? (
          <Link to={prev.path} className="pager__item pager__item--prev">
            <span className="pager__dir">← 이전 개선안</span>
            <span className="pager__name">
              <span className="pager__no">{prev.no}</span> {prev.name}
            </span>
            <span className="pager__title">{prev.kicker}</span>
          </Link>
        ) : (
          <Link to="/#solutions" className="pager__item pager__item--prev">
            <span className="pager__dir">← 처음으로</span>
            <span className="pager__name">세 가지 개선안</span>
            <span className="pager__title">개요로 돌아가기</span>
          </Link>
        )}
        {next ? (
          <Link to={next.path} className="pager__item pager__item--next">
            <span className="pager__dir">다음 개선안 →</span>
            <span className="pager__name">
              <span className="pager__no">{next.no}</span> {next.name}
            </span>
            <span className="pager__title">{next.kicker}</span>
          </Link>
        ) : (
          <Link to="/#impact" className="pager__item pager__item--next">
            <span className="pager__dir">마무리 →</span>
            <span className="pager__name">세 가지 변화, 하나의 흐름</span>
            <span className="pager__title">기대 효과와 후속 검증</span>
          </Link>
        )}
      </nav>
    </div>
  )
}

export function NotFound() {
  useEffect(() => {
    document.title = '페이지를 찾을 수 없음 — SEONGHO FLOW'
  }, [])
  return (
    <section className="section notfound">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="h2" style={{ margin: '24px 0' }}>
          페이지를 찾을 수 없습니다.
        </h1>
        <Link to="/" className="btn btn--primary">
          처음으로
        </Link>
      </div>
    </section>
  )
}
