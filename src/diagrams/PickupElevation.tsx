/**
 * Pickup Wall 외벽 정면 개념 입면 — PW-01(외관 콘셉트) 확보 전 대체 시각.
 * 출입구 인근 비구조 외벽에 매립된 12칸(상온 6 / 냉장 6) 보관함.
 * 보관함 폭·높이 비율은 제안값(약 W1500 × H1900 mm)을 따르고, 매장 외관·간판은 예시다.
 * 특정 브랜드 로고·색을 쓰지 않는다. 비축척 개념도.
 */
import { pickupWall } from '../content/project'

const UX = 660 // unit left
const UY = 176 // unit top
const UW = 240 // ≈ 1,500 mm
const UH = 304 // ≈ 1,900 mm
const GROUND = 480
const CELL_W = 60
const CELL_H = 64
const CELLS_X = UX + 8
const CELLS_Y = UY + 10
const LIT = { row: 0, col: 2 }

export function PickupElevation() {
  const L = pickupWall.elevation.labels
  const ledX = CELLS_X + LIT.col * CELL_W + CELL_W - 10
  const ledY = CELLS_Y + LIT.row * CELL_H + 10

  return (
    <svg className="dg" viewBox="0 0 1200 540" role="img" aria-labelledby="pw-elev-title pw-elev-desc">
      <title id="pw-elev-title">Pickup Wall 외벽 정면 개념도</title>
      <desc id="pw-elev-desc">
        편의점 외관. 왼쪽은 유리창, 가운데는 출입구, 오른쪽 외벽에 출입구와 떨어뜨려 12칸 보관함을 매립했다. 위쪽 두 줄
        6칸은 상온, 아래 두 줄 6칸은 냉장이다. 보관함 오른쪽에 안내 화면과 QR 스캐너가 있고, 주문한 칸에만 상태 LED가
        켜진다. 위에는 차양, 앞에는 외부 픽업존이 있다. 비축척 개념도.
      </desc>
      <defs>
        <filter id="pw-led-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* facade */}
      <rect x="40" y="60" width="920" height={GROUND - 60} fill="var(--bg-raise)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <rect x="40" y="60" width="920" height="52" fill="var(--bg-raise-2)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <text className="t-sub" x="500" y="92" textAnchor="middle">
        매장 간판 · 예시
      </text>

      {/* glass windows */}
      <rect x="60" y="130" width="320" height={GROUND - 130} fill="rgba(140,196,236,0.05)" stroke="var(--line-strong)" strokeWidth="1.5" />
      {[166, 272].map((x) => (
        <line key={x} x1={x} y1="130" x2={x} y2={GROUND} stroke="var(--line-strong)" strokeWidth="1.5" />
      ))}
      {[260, 340, 420].map((y) => (
        <line key={y} x1="70" y1={y} x2="370" y2={y} stroke="var(--line)" strokeWidth="1.5" />
      ))}
      <text className="t-sub" x="220" y="160" textAnchor="middle">
        유리창
      </text>

      {/* entrance */}
      <rect x="400" y="140" width="70" height={GROUND - 140} fill="rgba(140,196,236,0.07)" stroke="var(--ink-2)" strokeWidth="1.5" />
      <rect x="470" y="140" width="70" height={GROUND - 140} fill="rgba(140,196,236,0.07)" stroke="var(--ink-2)" strokeWidth="1.5" />
      <rect x="460" y="300" width="4" height="40" rx="2" fill="var(--ink-2)" />
      <rect x="476" y="300" width="4" height="40" rx="2" fill="var(--ink-2)" />

      {/* canopy */}
      <rect x={UX - 20} y={UY - 18} width={UW + 40} height="8" rx="2" fill="var(--ink-2)" opacity="0.6" />

      {/* width dimension */}
      <line x1={UX} y1="138" x2={UX + UW} y2="138" stroke="var(--faint)" strokeWidth="1" />
      <line x1={UX} y1="132" x2={UX} y2="144" stroke="var(--faint)" strokeWidth="1" />
      <line x1={UX + UW} y1="132" x2={UX + UW} y2="144" stroke="var(--faint)" strokeWidth="1" />
      <text className="t-sub" x={UX + UW / 2} y="130" textAnchor="middle">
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
        { y: UY - 14, from: UX + UW + 20, text: L.canopy },
        { y: ledY, from: ledX + 8, text: L.led, accent: true },
        { y: UY + 139, from: UX + 226, text: L.auth },
        { y: CELLS_Y + 3 * CELL_H, from: UX + UW, text: '전면 도어 · 고객용' },
      ].map((c) => (
        <g key={c.text}>
          <line x1={c.from} y1={c.y} x2="976" y2={c.y} stroke="var(--faint)" strokeWidth="1" />
          <circle cx={c.from} cy={c.y} r="2.5" fill="var(--faint)" />
          <text className={c.accent ? 't-accent' : 't-strong'} x="984" y={c.y + 5} style={{ fontSize: 14 }}>
            {c.text}
          </text>
        </g>
      ))}

      {/* ground */}
      <line x1="20" y1={GROUND} x2="1180" y2={GROUND} stroke="var(--ink-2)" strokeWidth="2" />

      {/* gap & zone */}
      <line x1="540" y1="500" x2={UX} y2="500" stroke="var(--faint)" strokeWidth="1" />
      <line x1="540" y1="494" x2="540" y2="506" stroke="var(--faint)" strokeWidth="1" />
      <line x1={UX} y1="494" x2={UX} y2="506" stroke="var(--faint)" strokeWidth="1" />
      <text className="t-sub" x="600" y="526" textAnchor="middle">
        {L.gap}
      </text>
      <text className="t-sub" x="470" y="526" textAnchor="middle">
        출입구
      </text>
      <rect x={UX - 10} y="490" width={UW + 20} height="16" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="5 5" />
      <text className="t-accent" x={UX + UW / 2} y="530" textAnchor="middle" style={{ fontSize: 13 }}>
        {L.zone}
      </text>
    </svg>
  )
}
