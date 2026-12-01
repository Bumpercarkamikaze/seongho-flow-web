/**
 * Pickup Wall 양방향 개념 단면 — PW-02 시안 확보 전 임시 도식.
 * 직원: 점내 후면에서 보관칸에 투입 / 고객: 점외 전면에서 인증 후 수령.
 * 보관칸 개수·치수·벽 개조 여부·위치 미확정.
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

export function PickupSection() {
  return (
    <svg className="dg" viewBox="0 0 1000 470" role="img" aria-labelledby="pw-title pw-desc">
      <title id="pw-title">픽업월 양방향 개념 단면</title>
      <desc id="pw-desc">
        왼쪽은 점내 직원 영역, 가운데는 편의점 벽면의 보관칸, 오른쪽은 점외 고객 수령 영역. 직원은 작업대에서 준비한
        상품을 보관칸 뒤쪽 문으로 넣고, 고객은 벽 바깥에서 QR 또는 주문번호로 인증한 뒤 앞쪽 문을 열어 상품을 꺼낸다.
        고객은 매장 출입구를 거치지 않는다.
      </desc>
      <defs>
        <marker id="pw-arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--ink-2)" />
        </marker>
        <marker id="pw-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* zones */}
      <rect className="floor" x="40" y="70" width="420" height="330" />
      <text className="t-strong" x="60" y="52" style={{ fontSize: 16 }}>
        점내 · 직원 영역
      </text>
      <text className="t-accent" x="940" y="52" textAnchor="end" style={{ fontSize: 16 }}>
        점외 · 고객 수령 영역
      </text>

      {/* ground */}
      <line className="wall-soft" x1="40" y1="400" x2="960" y2="400" />

      {/* wall body */}
      <rect x="460" y="70" width="80" height="330" fill="var(--bg-raise-2)" stroke="var(--ink-2)" strokeWidth="2" />
      {/* compartments */}
      {[110, 190, 270].map((y, i) => (
        <g key={y}>
          <rect
            x="468"
            y={y}
            width="64"
            height="66"
            rx="2"
            className={i === 1 ? 'fixture-accent' : 'fixture'}
          />
          {/* rear door (inside) */}
          <line x1="468" y1={y + 6} x2="468" y2={y + 60} stroke="var(--ink-2)" strokeWidth="4" />
          {/* front door (outside) */}
          <line x1="532" y1={y + 6} x2="532" y2={y + 60} stroke="var(--accent)" strokeWidth="4" />
        </g>
      ))}
      <rect x="484" y="214" width="32" height="26" rx="3" fill="var(--accent)" />
      <text className="t-sub" x="500" y="96" textAnchor="middle">
        보관칸
      </text>
      <text className="t-sub" x="500" y="428" textAnchor="middle">
        편의점 벽면
      </text>

      {/* staff side */}
      <rect className="fixture" x="100" y="300" width="160" height="12" rx="2" />
      <line x1="110" y1="312" x2="110" y2="400" stroke="var(--line-strong)" strokeWidth="2" />
      <line x1="250" y1="312" x2="250" y2="400" stroke="var(--line-strong)" strokeWidth="2" />
      <rect x="150" y="272" width="40" height="28" rx="3" fill="none" stroke="var(--accent)" strokeWidth="1.75" />
      <text className="t-sub" x="180" y="428" textAnchor="middle">
        주문 준비 작업대
      </text>
      <Person x={330} tone="ink" />
      <text className="t-sub" x="330" y="428" textAnchor="middle">
        직원
      </text>
      <path d="M356 226 L456 226" stroke="var(--ink-2)" strokeWidth="2" fill="none" markerEnd="url(#pw-arrow-ink)" />
      <text className="t-strong" x="404" y="208" textAnchor="middle" style={{ fontSize: 14 }}>
        후면 투입
      </text>

      {/* customer side */}
      <rect x="544" y="292" width="14" height="30" rx="2" fill="var(--accent)" opacity="0.75" />
      <text className="t-sub" x="570" y="312">
        인증 · QR 또는 주문번호
      </text>
      <path d="M544 226 L690 226" stroke="var(--accent)" strokeWidth="2" fill="none" markerEnd="url(#pw-arrow-accent)" />
      <text className="t-accent" x="616" y="208" textAnchor="middle" style={{ fontSize: 14 }}>
        전면 수령
      </text>
      <Person x={720} tone="accent" />
      <text className="t-sub" x="720" y="428" textAnchor="middle">
        사전 주문 고객
      </text>
      <path className="flow" d="M960 382 L770 382" />
      <text className="t-accent" x="960" y="452" textAnchor="end" style={{ fontSize: 13 }}>
        매장 출입구를 거치지 않음
      </text>
    </svg>
  )
}
