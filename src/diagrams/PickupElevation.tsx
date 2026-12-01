/**
 * Pickup Wall 개념 입면 — 라운지에서 바라본 편의점 벽면. PW-01(외관 콘셉트) 확보 전 대체 시각.
 * 위치: 기존 계산대와 맞닿은 라운지 쪽 벽 (사용자 확정 2026-12-01).
 * 12칸(상온 6 / 냉장 6) 보관함, 폭·높이 비율은 제안값(약 W1500 × H1900 mm)을 따른다.
 * 벽 마감과 라운지 좌석은 예시. 브랜드 로고·색 미사용. 비축척 개념도.
 */
import { pickupWall } from '../content/project'

const UX = 600 // unit left
const UY = 176 // unit top
const UW = 240 // ≈ 1,500 mm
const UH = 304 // ≈ 1,900 mm
const GROUND = 480
const CELL_W = 60
const CELL_H = 64
const CELLS_X = UX + 8
const CELLS_Y = UY + 10
const LIT = { row: 0, col: 2 }

function Chair({ x, flip = false }: { x: number; flip?: boolean }) {
  const d = flip ? -1 : 1
  return (
    <g stroke="var(--faint)" strokeWidth="2" fill="none" strokeLinecap="round">
      <line x1={x} y1={GROUND - 70} x2={x} y2={GROUND} />
      <line x1={x} y1={GROUND - 70} x2={x + 34 * d} y2={GROUND - 70} />
      <line x1={x + 34 * d} y1={GROUND - 70} x2={x + 34 * d} y2={GROUND} />
      <line x1={x} y1={GROUND - 70} x2={x} y2={GROUND - 130} />
    </g>
  )
}

export function PickupElevation() {
  const L = pickupWall.elevation.labels
  const ledX = CELLS_X + LIT.col * CELL_W + CELL_W - 10
  const ledY = CELLS_Y + LIT.row * CELL_H + 10

  return (
    <svg className="dg" viewBox="0 0 1200 540" role="img" aria-labelledby="pw-elev-title pw-elev-desc">
      <title id="pw-elev-title">라운지에서 본 Pickup Wall 개념도</title>
      <desc id="pw-elev-desc">
        학생 라운지에서 바라본 편의점 벽면. 벽에 12칸 보관함이 매립되어 있다. 위쪽 두 줄 6칸은 상온, 아래 두 줄 6칸은
        냉장이다. 보관함 오른쪽에 안내 화면과 QR 스캐너가 있고, 주문한 칸에만 상태 LED가 켜진다. 보관함 앞은 라운지 쪽
        픽업존이고, 왼쪽의 라운지 좌석과는 떨어져 있다. 비축척 개념도.
      </desc>
      <defs>
        <filter id="pw-led-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* store wall seen from the lounge */}
      <rect x="40" y="60" width="920" height={GROUND - 60} fill="var(--bg-raise)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <text className="t-strong" x="64" y="98" style={{ fontSize: 15 }}>
        편의점 벽면 · 라운지 쪽
      </text>
      <text className="t-sub" x="64" y="120">
        벽 뒤는 매장 안 계산대·포장 작업대
      </text>

      {/* lounge furniture (example) */}
      <rect x="150" y={GROUND - 92} width="200" height="10" rx="2" fill="var(--faint)" />
      <line x1="250" y1={GROUND - 82} x2="250" y2={GROUND} stroke="var(--faint)" strokeWidth="2" />
      <Chair x={110} />
      <Chair x={390} flip />

      {/* width dimension */}
      <line x1={UX} y1="150" x2={UX + UW} y2="150" stroke="var(--faint)" strokeWidth="1" />
      <line x1={UX} y1="144" x2={UX} y2="156" stroke="var(--faint)" strokeWidth="1" />
      <line x1={UX + UW} y1="144" x2={UX + UW} y2="156" stroke="var(--faint)" strokeWidth="1" />
      <text className="t-sub" x={UX + UW / 2} y="140" textAnchor="middle">
        약 1,500 mm · 제안값
      </text>

      {/* unit */}
      <rect x={UX} y={UY} width={UW} height={UH} rx="3" fill="var(--bg-raise-2)" stroke="var(--ink-2)" strokeWidth="2" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => {
          const x = CELLS_X + c * CELL_W
          const y = CELLS_Y + r * CELL_H
          const cold = r >= 2
          const lit = r === LIT.row && c === LIT.col
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={x + 2}
                y={y + 2}
                width={CELL_W - 4}
                height={CELL_H - 4}
                rx="2"
                fill={cold ? 'var(--cold-soft)' : 'var(--bg-raise)'}
                stroke={lit ? 'var(--accent)' : cold ? 'var(--cold)' : 'var(--line-strong)'}
                strokeWidth={lit ? 2 : 1.25}
              />
              <rect x={x + 8} y={y + CELL_H / 2 - 2} width="4" height="10" rx="2" fill="var(--faint)" />
              <circle cx={x + CELL_W - 10} cy={y + 10} r="3" fill={lit ? 'var(--accent)' : 'var(--faint)'} opacity={lit ? 1 : 0.6} />
            </g>
          )
        }),
      )}
      <circle cx={ledX} cy={ledY} r="7" fill="var(--accent)" filter="url(#pw-led-glow)" opacity="0.9" />

      {/* auth panel */}
      <rect x={UX + 194} y={UY + 54} width="38" height="62" rx="3" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1={UX + 200} y1={UY + 70} x2={UX + 226} y2={UY + 70} stroke="var(--accent)" strokeWidth="1.5" opacity="0.7" />
      <line x1={UX + 200} y1={UY + 80} x2={UX + 220} y2={UY + 80} stroke="var(--accent)" strokeWidth="1.5" opacity="0.5" />
      <rect x={UX + 200} y={UY + 126} width="26" height="26" rx="2" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
      <rect x={UX + 205} y={UY + 131} width="7" height="7" fill="var(--ink-2)" />
      <rect x={UX + 214} y={UY + 140} width="7" height="7" fill="var(--ink-2)" />

      {/* left labels: zones */}
      <text className="t-strong" x={UX - 12} y={CELLS_Y + CELL_H + 4} textAnchor="end" style={{ fontSize: 14 }}>
        {L.ambient}
      </text>
      <text x={UX - 12} y={CELLS_Y + 3 * CELL_H + 4} textAnchor="end" style={{ fontSize: 14, fill: 'var(--cold)', fontWeight: 650 }}>
        {L.chilled}
      </text>

      {/* right callouts */}
      {[
        { y: ledY, from: ledX + 8, text: L.led, accent: true },
        { y: UY + 139, from: UX + 226, text: L.auth },
        { y: CELLS_Y + 3 * CELL_H, from: UX + UW, text: L.front },
      ].map((c) => (
        <g key={c.text}>
          <line x1={c.from} y1={c.y} x2="976" y2={c.y} stroke="var(--signal)" strokeWidth="1.25" />
          <circle cx={c.from} cy={c.y} r="3" fill="var(--signal)" />
          <text className={c.accent ? 't-accent' : 't-strong'} x="984" y={c.y + 5} style={{ fontSize: 14 }}>
            {c.text}
          </text>
        </g>
      ))}

      {/* floor */}
      <line x1="20" y1={GROUND} x2="1180" y2={GROUND} stroke="var(--ink-2)" strokeWidth="2" />

      {/* gap & zone */}
      <line x1="430" y1="500" x2={UX - 10} y2="500" stroke="var(--faint)" strokeWidth="1" />
      <line x1="430" y1="494" x2="430" y2="506" stroke="var(--faint)" strokeWidth="1" />
      <line x1={UX - 10} y1="494" x2={UX - 10} y2="506" stroke="var(--faint)" strokeWidth="1" />
      <text className="t-sub" x={(430 + UX - 10) / 2} y="526" textAnchor="middle">
        {L.gap}
      </text>
      <text className="t-sub" x="250" y="526" textAnchor="middle">
        {L.seats}
      </text>
      <rect x={UX - 10} y="490" width={UW + 20} height="16" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="5 5" />
      <text className="t-accent" x={UX + UW / 2} y="530" textAnchor="middle" style={{ fontSize: 13 }}>
        {L.zone}
      </text>
    </svg>
  )
}
