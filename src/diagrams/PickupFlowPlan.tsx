/**
 * Pickup Wall 혼잡 전후 비교 — 같은 평면, 같은 방문객 가정.
 * 평면 위상은 원본 배치도(SF-01·SF-02)를 따른다: 라운지(좌) · 편의점(우) · 공용 통로(하) · 출입구는 통로 쪽.
 * Pickup Wall 위치: 기존 계산대와 맞닿은 라운지 쪽 벽 (사용자 확정 2026-12-01).
 * 변경 전: 일반 고객 + 사전 주문 고객 + 배달기사가 같은 출입구·계산대 주변 사용.
 * 변경 후: 일반 고객만 점내 / 사전 주문 고객·배달기사는 라운지 쪽 픽업존 / 직원은 작업대에서 후면 투입.
 * 비축척 · 인원은 설명용 예시.
 */
export type PickupState = 'before' | 'after'

const PICKUP_BEFORE: [number, number][] = [
  [600, 340],
  [640, 340],
]
const PICKUP_AFTER: [number, number][] = [
  [334, 134],
  [334, 170],
]
const RIDER_BEFORE: [number, number] = [682, 340]
const RIDER_AFTER: [number, number] = [334, 206]

export function PickupFlowPlan({ state }: { state: PickupState }) {
  const after = state === 'after'
  const pickup = after ? PICKUP_AFTER : PICKUP_BEFORE
  const rider = after ? RIDER_AFTER : RIDER_BEFORE

  return (
    <svg className="dg" viewBox="0 0 1000 580" role="img" aria-labelledby="pw-plan-title pw-plan-desc">
      <title id="pw-plan-title">{after ? '변경 후: 수령 동선이 라운지 쪽으로 분리됨' : '변경 전: 모든 방문객이 같은 출입구와 계산대 주변 사용'}</title>
      <desc id="pw-plan-desc">
        {after
          ? '왼쪽은 라운지, 오른쪽은 편의점, 아래는 공용 통로. 일반 고객은 통로 쪽 출입구로 들어와 상품을 고르고 계산대에서 결제한다. 사전 주문 고객과 배달기사는 매장에 들어오지 않고 라운지로 가서 편의점과 라운지 사이 벽의 보관함에서 수령한다. 직원은 계산대 옆 포장 작업대에서 보관함 뒷면으로 상품을 넣는다.'
          : '왼쪽은 라운지, 오른쪽은 편의점, 아래는 공용 통로. 일반 고객, 사전 주문 고객, 배달기사가 모두 통로 쪽 출입구로 들어와 계산대 주변에 모인다. 계산대에서는 결제와 주문 상품 전달 업무가 겹친다.'}
      </desc>
      <defs>
        <marker id="pw-plan-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--ink)" />
        </marker>
      </defs>

      {/* floors */}
      <rect className="floor" x="40" y="40" width="340" height="380" />
      <rect className="floor" x="380" y="40" width="580" height="380" />
      <rect x="40" y="440" width="920" height="110" fill="rgba(232,240,236,0.03)" />

      {/* walls */}
      <path className="wall" d="M120 420 H40 V40 H380" />
      <path className="wall" d="M300 420 H380" />
      <path className="wall" d="M380 40 H960 V420 H800 M700 420 H380 V40" />

      {/* labels */}
      <text className="t-room" x="64" y="84">
        라운지
      </text>
      <text className="t-sub" x="64" y="106">
        매장 밖 · 취식 좌석
      </text>
      <text className="t-room" x="560" y="84">
        편의점
      </text>
      <text className="t-sub" x="750" y="444" textAnchor="middle">
        출입구
      </text>
      <text className="t-sub" x="440" y="536">
        공용 통로
      </text>
      <line className="flow-muted" x1="60" y1="500" x2="940" y2="500" />

      {/* lounge seats */}
      {[
        [100, 160],
        [180, 160],
        [100, 250],
        [180, 250],
        [100, 340],
        [180, 340],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} className="seat" cx={x} cy={y} r="18" />
      ))}

      {/* pickup wall on the shared wall */}
      <rect
        className="anim"
        x="372"
        y="110"
        width="16"
        height="120"
        rx="2"
        style={{
          fill: after ? 'var(--accent-soft)' : 'var(--bg-raise)',
          stroke: after ? 'var(--accent)' : 'var(--line-strong)',
          strokeWidth: 1.75,
          strokeDasharray: after ? 'none' : '5 5',
        }}
      />

      {/* packing table, counter, staff */}
      <rect className="fixture" x="404" y="110" width="26" height="120" rx="3" />
      <text className="t-sub" x="442" y="226" style={{ fontSize: 13 }}>
        포장 작업대
      </text>
      <rect x="446" y="132" width="16" height="16" rx="3" fill="var(--ink)" />
      <rect className="fixture" x="404" y="270" width="26" height="120" rx="3" />
      <text className="t-sub" x="442" y="392" style={{ fontSize: 13 }}>
        계산대
      </text>

      {/* staff insertion (after) */}
      <g className="anim" style={{ opacity: after ? 1 : 0 }}>
        <line x1="440" y1="170" x2="394" y2="170" stroke="var(--ink)" strokeWidth="2" strokeDasharray="4 4" markerEnd="url(#pw-plan-arrow)" />
        <text className="t-strong" x="472" y="176" style={{ fontSize: 13 }}>
          후면 투입
        </text>
      </g>

      {/* shelves */}
      {[130, 200, 270].map((y) => (
        <rect key={y} className="fixture" x="560" y={y} width="360" height="14" rx="2" />
      ))}

      {/* pickup zone (after) */}
      <g className="anim" style={{ opacity: after ? 1 : 0 }}>
        <rect x="306" y="110" width="58" height="120" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="5 5" />
        <text className="t-accent" x="335" y="256" textAnchor="middle" style={{ fontSize: 13 }}>
          픽업존
        </text>
      </g>

      {/* overlap ring (before) */}
      <g className="anim" style={{ opacity: after ? 0 : 1 }}>
        <circle className="ring-problem" cx="560" cy="340" r="104" strokeDasharray="6 6" />
        <text className="t-problem" x="560" y="232" textAnchor="middle" style={{ fontSize: 14 }}>
          결제·수령 업무 중첩
        </text>
      </g>

      {/* general customers path (both) */}
      <path className="flow-muted" d="M740 560 L740 420 C740 380 760 330 800 300" />

      {/* pickup path */}
      <g className="anim" style={{ opacity: after ? 0 : 1 }}>
        <path className="flow" d="M770 560 L770 420 C770 380 740 350 700 342" />
      </g>
      <g className="anim" style={{ opacity: after ? 1 : 0 }}>
        <path className="flow" d="M210 560 L210 420 C210 330 260 260 304 220" />
      </g>

      {/* general customers */}
      {[
        [470, 340],
        [510, 340],
        [550, 340],
        [640, 170],
        [800, 240],
        [880, 170],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="var(--ink-2)" opacity="0.85" />
      ))}

      {/* pickup customers */}
      {pickup.map(([x, y], i) => (
        <g key={i} className="anim" style={{ transform: `translate(${x}px, ${y}px)` }}>
          <circle r="10" fill="var(--accent)" />
        </g>
      ))}
      {/* rider */}
      <g className="anim" style={{ transform: `translate(${rider[0]}px, ${rider[1]}px)` }}>
        <rect x="-10" y="-10" width="20" height="20" rx="4" fill="var(--accent)" />
        <rect x="-5" y="-5" width="10" height="10" rx="1" fill="var(--bg)" />
      </g>
    </svg>
  )
}
