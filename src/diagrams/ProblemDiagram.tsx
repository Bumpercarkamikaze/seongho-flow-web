/**
 * 문제 가설 도식 — 점내에서 계산 대기 · 조리 · 진열 작업이 겹치는 지점.
 * 현장 관찰 전 가설이며 비축척. 인원·위치는 설명용이다.
 */
function Num({ x, y, n }: { x: number; y: number; n: string }) {
  return (
    <g className="badge badge--problem" transform={`translate(${x} ${y})`}>
      <circle r="14" />
      <text textAnchor="middle" dy="4.5">
        {n}
      </text>
    </g>
  )
}

export function ProblemDiagram() {
  return (
    <svg className="dg" viewBox="0 0 1000 500" role="img" aria-labelledby="problem-dg-title problem-dg-desc">
      <title id="problem-dg-title">점내 동선 중첩 가설 도식</title>
      <desc id="problem-dg-desc">
        편의점 안에서 1) 계산 대기열이 진열대 통로까지 이어지고, 2) 점내 조리대 앞 대기자가 구매 동선과 교차하며, 3)
        유제품 진열 작업이 통로를 점유하는 가설을 표시한 도식. 현장 관찰 전, 비축척.
      </desc>

      <rect className="floor" x="40" y="40" width="920" height="400" />
      <path className="wall" d="M600 440 H40 V40 H960 V440 H700" />
      <text className="t-room" x="64" y="86">
        편의점
      </text>
      <text className="t-sub" x="650" y="470" textAnchor="middle">
        출입구
      </text>

      {/* counters */}
      <rect className="fixture" x="64" y="150" width="40" height="52" rx="3" />
      <rect className="fixture" x="64" y="226" width="40" height="52" rx="3" />
      <text className="t-sub" x="64" y="304">
        계산대
      </text>
      <circle className="dot-accent" cx="126" cy="176" r="8" />
      <circle className="dot-accent" cx="126" cy="252" r="8" />

      {/* aisles */}
      <rect className="fixture" x="400" y="150" width="300" height="18" rx="2" />
      <rect className="fixture" x="400" y="290" width="300" height="18" rx="2" />
      <text className="t-sub" x="550" y="330" textAnchor="middle">
        진열대
      </text>

      {/* 1 checkout queue */}
      <line className="flow-problem" x1="150" y1="214" x2="470" y2="214" />
      {[170, 220, 270, 320, 370, 420, 470].map((x) => (
        <circle key={x} className="dot-problem" cx={x} cy="214" r="8" />
      ))}
      <text className="t-problem" x="170" y="190">
        계산 대기
      </text>
      <circle className="ring-problem" cx="450" cy="214" r="38" />
      <Num x={488} y={178} n="1" />

      {/* 3 restocking */}
      <rect className="fixture" x="400" y="46" width="300" height="20" rx="2" />
      <text className="t-sub" x="400" y="96">
        유제품 냉장 진열대
      </text>
      <rect className="fixture-problem" x="560" y="98" width="56" height="28" rx="3" />
      <rect x="626" y="104" width="16" height="16" rx="3" fill="var(--problem)" />
      <text className="t-problem" x="656" y="118">
        진열 작업
      </text>
      <circle className="ring-problem" cx="600" cy="124" r="40" />
      <Num x={566} y={78} n="3" />

      {/* 2 cooking */}
      <rect className="fixture" x="900" y="110" width="40" height="210" rx="3" />
      <text className="t-sub" x="920" y="96" textAnchor="middle">
        점내 조리대
      </text>
      {[
        [862, 150],
        [850, 196],
        [866, 242],
        [846, 288],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 8} y={y - 8} width="16" height="16" rx="3" fill="var(--problem)" opacity="0.85" />
      ))}
      <text className="t-problem" x="820" y="350" textAnchor="middle">
        조리 대기
      </text>
      <circle className="ring-problem" cx="790" cy="270" r="40" />
      <Num x={826} y={228} n="2" />

      {/* customer paths */}
      <path className="flow-muted" d="M650 480 L650 400 C650 340 720 300 776 278" />
      <path className="flow-muted" d="M650 400 C620 330 560 236 492 220" />
      <path className="flow-muted" d="M650 400 C640 300 620 200 610 150" />
    </svg>
  )
}
