/**
 * Pickup Wall 혼잡 전후 비교 — 같은 평면, 같은 방문객 가정.
 * 변경 전: 일반 고객 + 사전 주문 고객 + 배달기사가 같은 출입구·계산대 주변 사용.
 * 변경 후: 일반 고객만 점내 / 사전 주문 고객·배달기사는 외부 픽업존 / 직원은 내부에서 후면 투입.
 * 개념 평면 · 비축척 · 설치 위치 미정 · 인원은 설명용 예시.
 */
export type PickupState = 'before' | 'after'

const PICKUP_BEFORE: [number, number][] = [
  [326, 276],
  [366, 276],
]
const PICKUP_AFTER: [number, number][] = [
  [682, 421],
  [722, 421],
]
const RIDER_BEFORE: [number, number] = [412, 300]
const RIDER_AFTER: [number, number] = [762, 421]

export function PickupFlowPlan({ state }: { state: PickupState }) {
  const after = state === 'after'
  const pickup = after ? PICKUP_AFTER : PICKUP_BEFORE
  const rider = after ? RIDER_AFTER : RIDER_BEFORE

  return (
    <svg className="dg" viewBox="0 0 1000 580" role="img" aria-labelledby="pw-plan-title pw-plan-desc">
      <title id="pw-plan-title">{after ? '변경 후: 수령 동선이 매장 밖으로 분리됨' : '변경 전: 모든 방문객이 같은 출입구와 계산대 주변 사용'}</title>
      <desc id="pw-plan-desc">
        {after
          ? '일반 고객은 출입구로 들어와 상품을 고르고 계산대에서 결제한다. 사전 주문 고객과 배달기사는 매장에 들어오지 않고 출입구와 떨어진 외벽의 외부 픽업존에서 수령한다. 직원은 매장 안 포장 작업대에서 보관함 뒷면으로 상품을 넣는다. 보행로는 비워 둔다.'
          : '일반 고객, 사전 주문 고객, 배달기사가 모두 같은 출입구로 들어와 계산대 주변에 모인다. 계산대에서는 결제와 주문 상품 전달 업무가 겹친다.'}
      </desc>
      <defs>
        <marker id="pw-plan-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--ink)" />
        </marker>
      </defs>

      {/* interior */}
      <rect className="floor" x="40" y="40" width="920" height="340" />
      <path className="wall" d="M400 380 H40 V40 H960 V380 H500" />
      <text className="t-room" x="64" y="84">
        매장 안
      </text>

      {/* pickup wall unit on the exterior wall (after only highlighted) */}
      <rect
        className="anim"
        x="640"
        y="372"
        width="160"
        height="16"
        rx="2"
        style={{
          fill: after ? 'var(--accent-soft)' : 'var(--bg-raise)',
          stroke: after ? 'var(--accent)' : 'var(--line-strong)',
          strokeWidth: 1.75,
          strokeDasharray: after ? 'none' : '5 5',
        }}
      />
      <text className="t-sub" x="450" y="404" textAnchor="middle">
        출입구
      </text>

      {/* shelves */}
      <rect className="fixture" x="120" y="110" width="420" height="14" rx="2" />
      <rect className="fixture" x="120" y="176" width="420" height="14" rx="2" />
      <rect className="fixture" x="620" y="110" width="280" height="14" rx="2" />
      <rect className="fixture" x="620" y="176" width="280" height="14" rx="2" />

      {/* counter & packing table */}
      <rect className="fixture" x="140" y="304" width="200" height="24" rx="3" />
      <text className="t-sub" x="240" y="354" textAnchor="middle">
        계산대
      </text>
      <rect className="fixture" x="650" y="300" width="140" height="22" rx="3" />
      <text className="t-sub" x="720" y="290" textAnchor="middle">
        포장 작업대
      </text>
      <rect x="616" y="303" width="16" height="16" rx="3" fill="var(--ink)" />

      {/* staff insertion (after) */}
      <g className="anim" style={{ opacity: after ? 1 : 0 }}>
        <line x1="760" y1="326" x2="760" y2="366" stroke="var(--ink)" strokeWidth="2" strokeDasharray="4 4" markerEnd="url(#pw-plan-arrow)" />
        <text className="t-strong" x="772" y="352" style={{ fontSize: 13 }}>
          후면 투입
        </text>
      </g>

      {/* outside */}
      <text className="t-sub" x="64" y="432">
        매장 밖
      </text>
      <rect x="40" y="480" width="920" height="70" fill="rgba(232,240,236,0.03)" />
      <line className="flow-muted" x1="60" y1="515" x2="940" y2="515" />
      <text className="t-sub" x="60" y="540">
        보행로 · 비워 둠
      </text>

      {/* external pickup zone (after) */}
      <g className="anim" style={{ opacity: after ? 1 : 0 }}>
        <rect x="652" y="396" width="136" height="50" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="5 5" />
        <text className="t-accent" x="804" y="426" style={{ fontSize: 14 }}>
          외부 픽업존
        </text>
        <text className="t-sub" x="575" y="470" textAnchor="middle">
          출입구와 이격
        </text>
      </g>

      {/* overlap ring (before) */}
      <g className="anim" style={{ opacity: after ? 0 : 1 }}>
        <circle className="ring-problem" cx="330" cy="292" r="112" strokeDasharray="6 6" />
        <text className="t-problem" x="330" y="166" textAnchor="middle" style={{ fontSize: 14 }}>
          결제·수령 업무 중첩
        </text>
      </g>

      {/* general customers path (both) */}
      <path className="flow-muted" d="M450 560 L450 380 C450 330 430 250 400 220" />

      {/* pickup path */}
      <g className="anim" style={{ opacity: after ? 0 : 1 }}>
        <path className="flow" d="M486 560 L486 380 C486 330 440 300 392 292" style={{ stroke: 'var(--accent)' }} />
      </g>
      <g className="anim" style={{ opacity: after ? 1 : 0 }}>
        <path className="flow" d="M940 560 C900 520 840 470 790 440" />
      </g>

      {/* general customers */}
      {[
        [200, 280],
        [240, 280],
        [280, 280],
        [300, 150],
        [470, 150],
        [760, 150],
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
