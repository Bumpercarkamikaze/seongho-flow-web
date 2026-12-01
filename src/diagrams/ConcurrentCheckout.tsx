/**
 * 동시 결제 시작 예시 (2 → 5).
 * 조건: 모든 계산 지점이 비어 있고 1대당 1명, 5명이 동시에 도착. 기존 2대 유지 + 3대 신설.
 * 처리량·대기시간 개선율을 뜻하지 않는다.
 */
export type CheckoutState = 'before' | 'after'

const BEFORE: [number, number][] = [
  [82, 162],
  [182, 162],
  [110, 236],
  [160, 236],
  [210, 236],
]
const AFTER: [number, number][] = [
  [82, 162],
  [182, 162],
  [332, 162],
  [432, 162],
  [532, 162],
]

export function ConcurrentCheckout({ state }: { state: CheckoutState }) {
  const pos = state === 'before' ? BEFORE : AFTER
  const isAfter = state === 'after'

  return (
    <svg className="dg" viewBox="0 0 600 280" role="img" aria-labelledby="cc-title cc-desc">
      <title id="cc-title">{isAfter ? '변경 후: 5명 결제 시작' : '변경 전: 2명 결제 시작, 3명 대기'}</title>
      <desc id="cc-desc">
        {isAfter
          ? '기존 계산대 2대와 조리대 자리에 추가한 무인계산대 3대에서 5명이 동시에 결제를 시작한다.'
          : '계산대 2대에서 2명이 결제를 시작하고 3명은 뒤에서 기다린다. 오른쪽 벽면은 점내 조리대가 차지한다.'}
      </desc>

      <line className="wall" x1="20" y1="40" x2="580" y2="40" />

      {/* existing two */}
      <rect className="fixture" x="60" y="48" width="44" height="56" rx="4" />
      <rect className="fixture" x="160" y="48" width="44" height="56" rx="4" />
      <text className="t-sub" x="132" y="132" textAnchor="middle">
        기존 계산대 2
      </text>

      {/* same wall: cooking counter → kiosks */}
      <g className="anim" style={{ opacity: isAfter ? 0 : 1 }}>
        <rect className="fixture" x="300" y="48" width="264" height="56" rx="4" />
        <text className="t-sub" x="432" y="81" textAnchor="middle">
          점내 조리대 (온수기 · 전자레인지)
        </text>
      </g>
      <g className="anim" style={{ opacity: isAfter ? 1 : 0 }}>
        {[310, 410, 510].map((x) => (
          <rect key={x} className="fixture-accent" x={x} y="48" width="44" height="56" rx="4" />
        ))}
        <text className="t-accent" x="432" y="132" textAnchor="middle" style={{ fontSize: 14 }}>
          무인계산대 +3 · 기존 CU 기기
        </text>
      </g>

      {/* waiting label */}
      <g className="anim" style={{ opacity: isAfter ? 0 : 1 }}>
        <text className="t-problem" x="240" y="241">
          대기 3
        </text>
        <line className="flow-problem" x1="92" y1="236" x2="216" y2="236" />
      </g>

      {/* people */}
      {pos.map(([x, y], i) => {
        const paying = isAfter || i < 2
        return (
          <g key={i} className="anim" style={{ transform: `translate(${x}px, ${y}px)` }}>
            <circle r="13" className="anim" style={{ fill: paying ? 'var(--accent)' : 'var(--problem)' }} />
          </g>
        )
      })}
    </svg>
  )
}
