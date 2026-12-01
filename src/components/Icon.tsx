/** 기대 효과용 라인 아이콘 (24×24, stroke = currentColor). 장식이므로 스크린리더에서 숨긴다. */
export type IconName = 'clock' | 'split' | 'layers' | 'users' | 'handoff'

const PATHS: Record<IconName, string[]> = {
  // 대기 시간
  clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 7v5l3 2'],
  // 동선 분리
  split: ['M4 20V14a4 4 0 0 1 4-4h0', 'M20 20V14a4 4 0 0 0-4-4h0', 'M12 10V3', 'M8.5 6.5 12 3l3.5 3.5'],
  // 진열 · 적재
  layers: ['M12 3 3 8l9 5 9-5-9-5Z', 'M3 12.5 12 17.5 21 12.5', 'M3 16.5 12 21.5 21 16.5'],
  // 점내 인원
  users: ['M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z', 'M2.5 20a6.5 6.5 0 0 1 13 0', 'M16 4.3a3.5 3.5 0 0 1 0 6.4', 'M18 14.5a6.5 6.5 0 0 1 3.5 5.5'],
  // 상품 전달
  handoff: ['M3 8h11v9H3z', 'M14 11h4l3 3v3h-7', 'M7 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z', 'M17 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z'],
}

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
