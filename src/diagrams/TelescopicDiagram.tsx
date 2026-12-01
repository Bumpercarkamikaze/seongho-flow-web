/**
 * QuickShelf 앞뒤 텔레스코픽 설명 도식 (평면, 위에서 본 모습).
 * 기존 보드의 네 모서리 기둥 · 낮은 U자 앞턱 · 하단 금속 레일을 유지한 채
 * 깊이 방향(앞뒤)으로만 길이가 늘어나는 원리를 보여준다.
 * QS-02 보드 확보 전 임시 도식. 치수·하중·잠금 방식은 검증 전이다.
 */
export type TeleMode = 'base' | 'rear10' | 'rear12' | 'front'

const X0 = 200 // base front edge
const Y0 = 90
const H = 144
const SLOT = 70
const BASE_LEN = 300

const PACK_W = 56
const PACK_H = 54
const ROWS = [Y0 + 14, Y0 + H - 14 - PACK_H]

function Post({ x, y }: { x: number; y: number }) {
  return <rect x={x} y={y} width="18" height="18" rx="3" fill="var(--qs)" />
}

function Pack({ x, y, ghost = false }: { x: number; y: number; ghost?: boolean }) {
  return ghost ? (
    <rect x={x} y={y} width={PACK_W} height={PACK_H} rx="3" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" strokeDasharray="4 4" />
  ) : (
    <g>
      <rect x={x} y={y} width={PACK_W} height={PACK_H} rx="3" fill="#dfe6e2" />
      <rect x={x} y={y + PACK_H - 14} width={PACK_W} height="14" rx="3" fill="#7d9cc7" opacity="0.85" />
    </g>
  )
}

export function TelescopicDiagram({ mode }: { mode: TeleMode }) {
  const k = mode === 'rear10' ? 1 : mode === 'rear12' ? 2 : 0
  const front = mode === 'front'
  const depth = 4 + k
  const rearShift = k * SLOT
  const frontShift = front ? -SLOT : 0

  const slots = [0, 1, 2, 3, 4, 5]

  return (
    <svg className="dg" viewBox="0 0 760 310" role="img" aria-labelledby="tele-title tele-desc">
      <title id="tele-title">
        {front ? '앞 확장: 기존 재고 자리 + 8팩' : `${depth * 2}팩 구성 — 2열 × 깊이 ${depth}`}
      </title>
      <desc id="tele-desc">
        위에서 본 QuickShelf 상자. 왼쪽이 고객 방향의 낮은 U자 앞턱, 오른쪽이 냉장고 안쪽이다. 상자 높이가 아니라 앞뒤
        깊이 방향으로 내부 슬라이드가 빠져나와 길이가 늘어난다. 네 모서리 기둥과 하단 금속 레일은 유지된다.
      </desc>

      {/* direction labels */}
      <text className="t-sub" x="40" y="58">
        ← 앞 · 고객 방향
      </text>
      <text className="t-sub" x="720" y="58" textAnchor="end">
        뒤 · 냉장고 안쪽 →
      </text>

      {/* rails (fixed in store) */}
      <line x1="110" y1={Y0 - 12} x2="720" y2={Y0 - 12} stroke="var(--muted)" strokeWidth="3" strokeLinecap="round" />
      <line x1="110" y1={Y0 + H + 12} x2="720" y2={Y0 + H + 12} stroke="var(--muted)" strokeWidth="3" strokeLinecap="round" />
      <text className="t-sub" x="720" y={Y0 + H + 42} textAnchor="end">
        하단 금속 레일 · 매장 유지
      </text>

      {/* sliders (under base) */}
      <g className="anim" style={{ transform: `translateX(${rearShift}px)` }}>
        <rect x={X0 + 90} y={Y0 + 4} width="210" height={H - 8} rx="3" fill="rgba(192, 132, 252, 0.26)" stroke="var(--qs)" strokeWidth="1.5" />
      </g>
      <g className="anim" style={{ transform: `translateX(${frontShift}px)` }}>
        <rect x={X0} y={Y0 + 4} width="150" height={H - 8} rx="3" fill="rgba(192, 132, 252, 0.26)" stroke="var(--qs)" strokeWidth="1.5" />
      </g>

      {/* base body */}
      <rect x={X0} y={Y0} width={BASE_LEN} height={H} rx="4" fill="var(--bg-raise-2)" stroke="var(--line-strong)" strokeWidth="1.5" />

      {/* nested overlap edges (hidden lines) */}
      <g className="anim" style={{ transform: `translateX(${rearShift}px)`, opacity: k > 0 ? 1 : 0 }}>
        <line x1={X0 + 90} y1={Y0 + 4} x2={X0 + 90} y2={Y0 + H - 4} stroke="var(--qs)" strokeWidth="1.5" strokeDasharray="4 4" />
      </g>
      <g className="anim" style={{ transform: `translateX(${frontShift}px)`, opacity: front ? 1 : 0 }}>
        <line x1={X0 + 150} y1={Y0 + 4} x2={X0 + 150} y2={Y0 + H - 4} stroke="var(--qs)" strokeWidth="1.5" strokeDasharray="4 4" />
      </g>

      {/* packs */}
      {slots.map((i) =>
        ROWS.map((y) => (
          <g key={`${i}-${y}`} className="anim" style={{ opacity: i < depth ? 1 : 0 }}>
            <Pack x={X0 + 10 + i * SLOT + 7} y={y} />
          </g>
        )),
      )}
      {ROWS.map((y) => (
        <g key={`f-${y}`} className="anim" style={{ opacity: front ? 1 : 0 }}>
          <Pack x={X0 - SLOT + 10 + 7} y={y} ghost />
        </g>
      ))}

      {/* front posts + U-front lip */}
      <g className="anim" style={{ transform: `translateX(${frontShift}px)` }}>
        <rect x={X0 - 3} y={Y0 + 22} width="6" height={H - 44} rx="3" fill="var(--qs)" opacity="0.55" />
        <Post x={X0 - 4} y={Y0 - 4} />
        <Post x={X0 - 4} y={Y0 + H - 14} />
      </g>
      {/* rear posts */}
      <g className="anim" style={{ transform: `translateX(${rearShift}px)` }}>
        <Post x={X0 + BASE_LEN - 14} y={Y0 - 4} />
        <Post x={X0 + BASE_LEN - 14} y={Y0 + H - 14} />
      </g>

      {/* annotations */}
      <g className="anim" style={{ opacity: k > 0 ? 1 : 0 }}>
        <text className="t-qs" x={X0 + BASE_LEN} y={Y0 - 28} textAnchor="middle" style={{ fontSize: 13 }}>
          겹침부 · 잠금턱 (검증 예정)
        </text>
      </g>
      <g className="anim" style={{ opacity: front ? 1 : 0 }}>
        <text className="t-qs" x={X0 - 35} y={Y0 + H + 42} textAnchor="middle" style={{ fontSize: 13 }}>
          기존 재고 자리
        </text>
      </g>
      <g className="anim" style={{ opacity: front ? 0 : 1 }}>
        <text className="t-sub" x={X0} y={Y0 + H + 42}>
          낮은 U자 앞턱
        </text>
      </g>
    </svg>
  )
}
