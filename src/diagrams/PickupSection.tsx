/**
 * Pickup Wall 양방향 개념 단면 — PW-02 시안 확보 전 임시 도식.
 * 한 열을 자른 단면: 위 두 칸 상온, 아래 두 칸 냉장.
 * 직원: 매장 안 후면 도어로 투입 / 고객·배달기사: 매장 밖 전면에서 QR·PIN 인증 후 수령.
 * 두 문은 인터록으로 동시에 열리지 않는다. 칸 수·치수·위치 미확정, 비축척.
 */
function Person({ x, tone }: { x: number; tone: 'ink' | 'accent' }) {
  const fill = tone === 'accent' ? 'var(--accent)' : 'var(--ink-2)'
  return (
    <g>
      <circle cx={x} cy="236" r="17" fill={fill} />
      <rect x={x - 19} y="260" width="38" height="96" rx="18" fill={fill} opacity="0.9" />
      <rect x={x - 13} y="352" width="10" height="48" rx="4" fill={fill} opacity="0.9" />
      <rect x={x + 3} y="352" width="10" height="48" rx="4" fill={fill} opacity="0.9" />
    </g>
  )
}

const WALL_X = 460
const WALL_W = 80
const CELL_Y = [96, 162, 228, 294]
const CELL_H = 60
const LIT_ROW = 1

export function PickupSection() {
  const litMid = CELL_Y[LIT_ROW] + CELL_H / 2

  return (
    <svg className="dg" viewBox="0 0 1000 480" role="img" aria-labelledby="pw-sec-title pw-sec-desc">
      <title id="pw-sec-title">Pickup Wall 양방향 개념 단면</title>
      <desc id="pw-sec-desc">
        왼쪽은 매장 안 직원 영역, 가운데는 외벽에 매립한 보관함 한 열의 단면, 오른쪽은 매장 밖 고객 수령 영역. 위 두 칸은
        상온, 아래 두 칸은 냉장이다. 직원은 포장 작업대에서 준비한 상품을 뒤쪽 문으로 넣고, 고객이나 배달기사는 벽 바깥
        인증부에서 QR 또는 일회용 PIN으로 인증하면 해당 칸의 LED가 켜지고 앞쪽 문이 열린다. 두 문은 동시에 열리지 않는다.
      </desc>
      <defs>
        <marker id="pw-arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--ink-2)" />
        </marker>
        <marker id="pw-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" />
        </marker>
        <filter id="pw-sec-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>

      {/* zones */}
      <rect className="floor" x="40" y="60" width={WALL_X - 40} height="340" />
      <text className="t-strong" x="60" y="44" style={{ fontSize: 16 }}>
        매장 안 · 직원 영역
      </text>
      <text className="t-accent" x="940" y="44" textAnchor="end" style={{ fontSize: 16 }}>
        매장 밖 · 외부 픽업존
      </text>

      {/* ground */}
      <line className="wall-soft" x1="40" y1="400" x2="960" y2="400" />

      {/* canopy (outside) */}
      <rect x={WALL_X + WALL_W} y="66" width="90" height="7" rx="2" fill="var(--ink-2)" opacity="0.6" />

      {/* wall body */}
      <rect x={WALL_X} y="60" width={WALL_W} height="340" fill="var(--bg-raise-2)" stroke="var(--ink-2)" strokeWidth="2" />

      {/* cells */}
      {CELL_Y.map((y, i) => {
        const cold = i >= 2
        const lit = i === LIT_ROW
        return (
          <g key={y}>
            <rect
              x={WALL_X + 8}
              y={y}
              width={WALL_W - 16}
              height={CELL_H}
              rx="2"
              fill={cold ? 'var(--cold-soft)' : 'var(--bg-raise)'}
              stroke={lit ? 'var(--accent)' : cold ? 'var(--cold)' : 'var(--line-strong)'}
              strokeWidth={lit ? 2 : 1.25}
            />
            {/* rear door (inside) */}
            <line x1={WALL_X + 8} y1={y + 6} x2={WALL_X + 8} y2={y + CELL_H - 6} stroke="var(--ink-2)" strokeWidth="4" />
            {/* front door (outside) */}
            <line x1={WALL_X + WALL_W - 8} y1={y + 6} x2={WALL_X + WALL_W - 8} y2={y + CELL_H - 6} stroke="var(--accent)" strokeWidth="4" />
          </g>
        )
      })}
      <rect x={WALL_X + 24} y={litMid - 12} width="32" height="26" rx="3" fill="var(--accent)" />
      {/* status LED on the outer face */}
      <circle cx={WALL_X + WALL_W + 6} cy={CELL_Y[LIT_ROW] + 10} r="6" fill="var(--accent)" filter="url(#pw-sec-glow)" />
      <circle cx={WALL_X + WALL_W + 6} cy={CELL_Y[LIT_ROW] + 10} r="3.5" fill="var(--accent)" />

      {/* zone labels (inside side) */}
      <text className="t-strong" x={WALL_X - 10} y={CELL_Y[0] + 36} textAnchor="end" style={{ fontSize: 13 }}>
        상온
      </text>
      <text x={WALL_X - 10} y={CELL_Y[3] + 36} textAnchor="end" style={{ fontSize: 13, fill: 'var(--cold)', fontWeight: 650 }}>
        냉장
      </text>

      {/* auth unit (outside face) */}
      <rect x={WALL_X + WALL_W + 2} y="300" width="16" height="44" rx="2" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />

      {/* outside callouts */}
      <text className="t-accent" x="568" y={CELL_Y[LIT_ROW] + 4} style={{ fontSize: 13 }}>
        상태 LED · 주문 칸만 점등
      </text>
      <text className="t-sub" x="568" y="326">
        QR · 일회용 PIN 인증부
      </text>
      <text className="t-sub" x="644" y="80">
        차양
      </text>

      {/* staff side */}
      <rect className="fixture" x="100" y="300" width="160" height="12" rx="2" />
      <line x1="110" y1="312" x2="110" y2="400" stroke="var(--line-strong)" strokeWidth="2" />
      <line x1="250" y1="312" x2="250" y2="400" stroke="var(--line-strong)" strokeWidth="2" />
      <rect x="150" y="272" width="40" height="28" rx="3" fill="none" stroke="var(--accent)" strokeWidth="1.75" />
      <text className="t-sub" x="180" y="428" textAnchor="middle">
        포장 작업대
      </text>
      <Person x={330} tone="ink" />
      <text className="t-sub" x="330" y="428" textAnchor="middle">
        직원
      </text>
      <path d={`M356 ${litMid} L${WALL_X - 4} ${litMid}`} stroke="var(--ink-2)" strokeWidth="2" fill="none" markerEnd="url(#pw-arrow-ink)" />
      <text className="t-strong" x="404" y={litMid - 16} textAnchor="middle" style={{ fontSize: 14 }}>
        후면 투입
      </text>

      {/* customer side */}
      <path d={`M${WALL_X + WALL_W + 4} ${litMid} L690 ${litMid}`} stroke="var(--accent)" strokeWidth="2" fill="none" markerEnd="url(#pw-arrow-accent)" />
      <text className="t-accent" x="640" y={litMid + 26} textAnchor="middle" style={{ fontSize: 14 }}>
        전면 수령
      </text>
      <Person x={720} tone="accent" />
      <text className="t-sub" x="720" y="428" textAnchor="middle">
        사전 주문 고객 · 배달기사
      </text>

      {/* interlock + wall label */}
      <text className="t-strong" x="500" y="428" textAnchor="middle" style={{ fontSize: 13 }}>
        외벽 매립 보관함
      </text>
      <text className="t-sub" x="500" y="452" textAnchor="middle">
        인터록 · 두 문은 동시에 열리지 않음
      </text>
      <text className="t-accent" x="960" y="452" textAnchor="end" style={{ fontSize: 13 }}>
        매장 출입구를 거치지 않음
      </text>
    </svg>
  )
}
