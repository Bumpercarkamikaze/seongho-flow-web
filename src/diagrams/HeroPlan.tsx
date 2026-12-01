/**
 * 히어로 개념 도식 — SF-04(조감도) 확보 전 대체 시각.
 * 배치는 SF-01/SF-02 보드의 위상(라운지 좌측 · 편의점 우측 · 하단 공용 통로)을 따른다.
 * 비축척. Pickup Wall은 라운지 쪽 벽(사용자 확정), 냉장 진열대 위치는 예시다.
 */
function Badge({ x, y, n, tone = 'accent' }: { x: number; y: number; n: string; tone?: 'accent' | 'qs' | 'ink' }) {
  return (
    <g className={`badge${tone === 'qs' ? ' badge--qs' : ''}`} transform={`translate(${x} ${y})`}>
      <circle r="14" style={tone === 'ink' ? { stroke: 'var(--ink-2)' } : undefined} />
      <text textAnchor="middle" dy="4.5" style={tone === 'ink' ? { fill: 'var(--ink-2)' } : undefined}>
        {n}
      </text>
    </g>
  )
}

export function HeroPlan() {
  return (
    <svg className="dg" viewBox="0 0 1200 520" role="img" aria-labelledby="hero-plan-title hero-plan-desc">
      <title id="hero-plan-title">성호관 편의점과 라운지 개선안 개념 도식</title>
      <desc id="hero-plan-desc">
        왼쪽은 라운지, 오른쪽은 편의점, 아래는 공용 통로. 편의점 오른쪽 벽면의 조리대 자리에 기존 CU 무인계산대 3대를
        추가하고, 조리대는 매장 밖 라운지 쪽으로 옮긴다. 결제 후 학생은 출입구를 나와 조리대를 거쳐 라운지 좌석으로
        이동한다. Pickup Wall은 기존 계산대와 맞닿은 라운지 쪽 벽에 있어, 사전 주문 고객은 라운지에서 수령한다. 유제품
        냉장 진열대의 위치는 예시이다. 비축척.
      </desc>

      {/* floors */}
      <rect className="floor" x="40" y="40" width="480" height="290" />
      <rect className="floor" x="520" y="40" width="640" height="290" />

      {/* walls */}
      <path className="wall" d="M200 330 H40 V40 H520 V330 H420" />
      <path className="wall" d="M520 40 H1160 V330 H900 M820 330 H520" />
      <line className="wall-soft" x1="40" y1="490" x2="1160" y2="490" />

      {/* lounge */}
      <text className="t-room" x="72" y="88">
        라운지
      </text>
      <text className="t-sub" x="72" y="112">
        취식 좌석
      </text>
      {[130, 230, 330].map((x) =>
        [180, 262].map((y) => <circle key={`${x}-${y}`} className="seat" cx={x} cy={y} r="20" />),
      )}

      {/* 02 pickup wall — lounge-side wall next to the existing counters (confirmed) */}
      <rect x="448" y="134" width="64" height="120" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="5 5" />
      <line x1="520" y1="134" x2="520" y2="254" stroke="var(--ink)" strokeWidth="7" />
      <Badge x={480} y={112} n="02" tone="ink" />
      <text className="t-strong" x="480" y="282" textAnchor="middle" style={{ fontSize: 13 }}>
        Pickup Wall
      </text>
      <text className="t-sub" x="480" y="300" textAnchor="middle">
        라운지 쪽 수령
      </text>

      {/* store */}
      <text className="t-room" x="552" y="88">
        편의점
      </text>
      <rect className="fixture" x="556" y="140" width="34" height="44" rx="3" />
      <rect className="fixture" x="556" y="204" width="34" height="44" rx="3" />
      <text className="t-sub" x="604" y="196">
        기존 계산대
      </text>
      <text className="t-sub" x="604" y="214">
        유지
      </text>

      {/* shelves (generic) */}
      <rect className="fixture" x="720" y="148" width="220" height="14" rx="2" />
      <rect className="fixture" x="720" y="214" width="220" height="14" rx="2" />

      {/* 03 dairy fridge (example position) */}
      <rect className="fixture-qs" x="720" y="46" width="220" height="20" rx="2" />
      <Badge x={700} y={56} n="03" tone="qs" />
      <text className="t-qs" x="830" y="94" textAnchor="middle" style={{ fontSize: 13 }}>
        유제품 냉장 진열대 · 위치 예시
      </text>

      {/* 01 new kiosks on the former cooking wall */}
      {[112, 174, 236].map((y) => (
        <rect key={y} className="fixture-accent" x="1112" y={y} width="34" height="44" rx="3" />
      ))}
      {[134, 196, 258].map((y) => (
        <circle key={y} className="dot-accent" cx="1090" cy={y} r="7" />
      ))}
      <Badge x={1129} y={84} n="01" />
      <text className="t-accent" x="1106" y="89" textAnchor="end" style={{ fontSize: 14 }}>
        기존 CU 무인계산대 +3
      </text>

      {/* entrance */}
      <text className="t-sub" x="846" y="354" textAnchor="end">
        출입구
      </text>

      {/* relocated cooking counter */}
      <rect className="fixture-accent" x="560" y="440" width="220" height="24" rx="3" />
      <text className="t-accent" x="670" y="430" textAnchor="middle" style={{ fontSize: 14 }}>
        이전한 조리대
      </text>

      {/* corridor */}
      <text className="t-sub" x="60" y="420">
        공용 통로
      </text>

      {/* flows */}
      <path className="flow-muted" d="M860 480 L860 380 C860 300 960 200 1078 196" />
      <path
        className="flow"
        d="M1078 216 C980 250 890 290 875 330 L868 372 C860 404 820 412 760 412 L560 412 C470 412 300 400 250 300"
      />
    </svg>
  )
}
