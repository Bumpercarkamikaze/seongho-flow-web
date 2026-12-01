/**
 * SEONGHO FLOW — 사이트 콘텐츠 단일 소스
 *
 * 모든 섹션 카피, 설계 가정 표기, 이미지 메타데이터를 여기서 관리한다.
 * 카피 원문 기준: docs/WEBSITE_SPEC.md §2, docs/PROJECT_BRIEF.md
 *
 * 이미지 교체 방법
 *   1. 파일을 public/assets/ 에 넣는다 (영문 소문자 + 하이픈 권장).
 *   2. 아래 `assets`에서 해당 ID의 `src`를 '/assets/파일명'으로 바꾸고
 *      width/height(원본 픽셀), alt, caption, status를 갱신한다.
 *   3. src가 null이거나 파일을 불러오지 못하면 자동으로 '시안 준비 중' 영역이 표시된다.
 */

export type AssetStatus = 'concept' | 'verified' | 'placeholder'

export interface ImageAsset {
  /** docs/ASSETS.md의 에셋 ID */
  id: string
  /** public/ 기준 경로. 아직 없으면 null → 플레이스홀더 표시 */
  src: string | null
  width?: number
  height?: number
  alt: string
  caption: string
  status: AssetStatus
  /** 이미지 아래에 붙는 짧은 상태 문구 (비축척, 개념 시안 등) */
  note?: string
  credit?: string
  /** 플레이스홀더일 때 보여줄 제작 요구사항 요약 */
  requirement?: string
}

export const statusLabel: Record<AssetStatus, string> = {
  concept: '개념 시안',
  verified: '검증 자료',
  placeholder: '시안 준비 중',
}

/* ------------------------------------------------------------------ */
/* 이미지 / 시안                                                          */
/* ------------------------------------------------------------------ */

export const assets = {
  /** SF-04 — 히어로 개념 조감도 (미확보: 코드로 그린 개념 도식이 대신 표시됨) */
  hero: {
    id: 'SF-04',
    src: null,
    width: 1920,
    height: 1080,
    alt: '성호관 편의점과 인접 라운지의 개선안 개념 조감도',
    caption: '개선 공간 개념 조감도',
    status: 'placeholder',
    requirement: '16:9 내외, 실제 성호관 자료에 근거한 개념 조감도. 기존 CU 계산대 확인 전에는 기호 도식으로 표현.',
  },
  /** SF-01 — 계산대 증설 전후 배치도 보드 */
  checkoutBoard: {
    id: 'SF-01',
    src: '/assets/checkout-redesign.webp',
    width: 1800,
    height: 1273,
    alt: '변경 전후 배치도 보드. 변경 전에는 점내 벽면을 조리대와 계산이 나눠 쓰고 3명이 계산을 기다린다. 변경 후에는 조리대를 매장 밖으로 옮기고 같은 벽면에 무인계산대 3대를 두어 5명이 동시에 결제를 시작한다.',
    caption: '조리대 자리에 무인계산대 3대 — 변경 전후 배치와 같은 벽면의 용도 변화',
    status: 'concept',
    note: '원본 스케치 기반 배치 예시 · 비축척 · 계산대 아이콘은 실제 제품 렌더가 아님',
  },
  /** SF-02 — 라운지 조리대 동선 보드 */
  loungeBoard: {
    id: 'SF-02',
    src: '/assets/lounge_cooking_plan.webp',
    width: 1800,
    height: 1273,
    alt: '라운지 조리대 배치안. 결제 후 매장 출입구를 나와 공용 통행로를 건너 라운지 조리대에서 준비, 조리, 수령한 뒤 좌석으로 이동하는 동선과 통행자와의 교차 지점을 표시한 도면.',
    caption: '편의점에서 결제하고, 라운지에서 조리하다 — 조리대 사용 순서와 공용 통로 교차 검토',
    status: 'concept',
    note: '원본 스케치 기반 · 비축척 · 실제 조리대 위치와 통로 폭은 현장 실측 후 확정',
  },
  /** QS-01 — QuickShelf 고정형 초기 시안 보드 */
  quickshelfBoard: {
    id: 'QS-01',
    src: '/assets/QuickShelf-Design-Board.webp',
    width: 1800,
    height: 1273,
    alt: 'QuickShelf 제품 상세 시안 보드. 배송 중 상자 적재, 냉장 진열대 레일에 끼운 진열 상태, 상자와 레일 받침 분해도, 모서리 결합부·U자형 전면·서랍형 받침의 구조 상세와 상자가 도는 순서.',
    caption: 'QuickShelf 고정형 초기 시안 — 배송 중 적재, 매장 진열, 상자와 레일 받침',
    status: 'concept',
    note: '고정형 초기 콘셉트 · 앞뒤 신축 구조는 이 보드에 포함되지 않음',
  },
  /** QS-03 — QuickShelf 다크 테마 시안 보드 (팀 제작, 2026-12-01) */
  quickshelfDarkBoard: {
    id: 'QS-03',
    src: '/assets/quickshelf-dark-board.webp',
    width: 1536,
    height: 1024,
    alt: 'QuickShelf 다크 테마 시안 보드. 유제품 냉장 진열대에 끼운 상자, 모서리 적재 기둥·U자형 전면·하단 금속 슬라이드 레일 구조 상세, 다단 적재와 단면 구조, 물류센터 적재부터 매장 배송·트레이 교체·진열·회수까지 다섯 단계 운영 시나리오와 기대 효과.',
    caption: 'QuickShelf — 배송부터 진열까지, 유제품은 한 번에',
    status: 'concept',
    note: '팀 제작 시안 · 매장 적용 가정 이미지 · 보드 속 치수(W320·D560·H120 mm)와 효과 수치는 현장 검증 전 시안 표기',
  },
  /** PH-01 — 현장 사진 (미확보) */
  sitePhoto: {
    id: 'PH-01',
    src: null,
    width: 1600,
    height: 1000,
    alt: '성호관 CU 편의점 현장 사진',
    caption: '현장 전경 · 점내 조리대 · 계산대',
    status: 'placeholder',
    requirement: '성호관 실제 사진, 촬영일 기록, 식별 가능한 얼굴·민감정보 비식별 처리.',
  },
  /** PW-01 — 픽업월 외관 콘셉트 (미확보) */
  pickupExterior: {
    id: 'PW-01',
    src: null,
    width: 1600,
    height: 1000,
    alt: '편의점 외관 한쪽 벽에 매립된 Pickup Wall 외관 콘셉트',
    caption: 'Pickup Wall 외관 콘셉트',
    status: 'placeholder',
    requirement: '라운지에서 본 편의점 벽면에 매립된 모습. 전면 도어와 QR 인증부가 보이도록. 독립형 택배함처럼 보이지 않게. src를 채우면 섹션의 코드 입면도 대신 표시된다.',
  },
  /** QS-02 — QuickShelf 앞뒤 텔레스코픽 상세 보드 (미확보) */
  quickshelfTelescopic: {
    id: 'QS-02',
    src: null,
    width: 1600,
    height: 1000,
    alt: 'QuickShelf 앞뒤 텔레스코픽 신축형 상세 보드',
    caption: '앞뒤 텔레스코픽 신축형 상세 보드',
    status: 'placeholder',
    requirement: '같은 시점의 기본형 / 앞 확장 / 뒤 확장 비교, 슬라이딩 겹침부와 잠금턱 확대.',
  },
} satisfies Record<string, ImageAsset>

/* ------------------------------------------------------------------ */
/* 전역                                                                */
/* ------------------------------------------------------------------ */

export const site = {
  name: 'SEONGHO FLOW',
  org: 'DESIGN & SOCIETY · AJOU UNIVERSITY',
  /** 팀명·팀원은 확정 자료가 들어온 후 표기 (null이면 숨김) */
  team: null as null | { name: string; members: string[] },
}

/** 헤더 메뉴. href가 '/#…'이면 홈의 섹션, 그 외는 상세 페이지 */
export const nav = [
  { id: 'problem', href: '/#problem', label: '문제', en: 'Problem' },
  { id: 'space-flow', href: '/space-flow', label: '공간 개선', en: '01 Space Flow' },
  { id: 'pickup-wall', href: '/pickup-wall', label: '픽업', en: '02 Pickup Wall' },
  { id: 'quickshelf', href: '/quickshelf', label: '진열', en: '03 QuickShelf' },
  { id: 'impact', href: '/#impact', label: '기대 효과', en: 'Impact' },
] as const

/* ------------------------------------------------------------------ */
/* 개선안 목록 — 홈 개요(Solutions)와 상세 페이지가 함께 사용                */
/* 순서: 01 조리대 외부 배치(Space Flow) → 02 Pickup Wall → 03 QuickShelf  */
/* ------------------------------------------------------------------ */

export type ProposalKey = 'space-flow' | 'pickup-wall' | 'quickshelf'

export const proposals: {
  key: ProposalKey
  path: string
  no: string
  name: string
  kicker: string
  title: string[]
  summary: string
  points: string[]
  pointsNote?: string
}[] = [
  {
    key: 'space-flow',
    path: '/space-flow',
    no: '01',
    name: 'Space Flow',
    kicker: '조리대 외부 배치 · 무인계산대 증설',
    title: ['조리대를 옮기고,', '계산 지점을 늘리다.'],
    summary: '점내 온수기와 전자레인지를 라운지 쪽으로 옮기고, 비워진 벽면에 이미 CU에서 쓰는 무인계산대를 추가합니다.',
    points: ['동시에 결제를 시작할 수 있는 인원 2명 → 5명', '새 계산대 개발이 아닌 기존 CU 무인계산대 활용', '결제 후 라운지 쪽 조리대에서 준비 · 조리 · 수령'],
    pointsNote: '2 → 5는 기존 2대 + 3대 추가, 모든 지점이 비어 있고 1대당 1명일 때의 배치 가정',
  },
  {
    key: 'pickup-wall',
    path: '/pickup-wall',
    no: '02',
    name: 'Pickup Wall',
    kicker: '라운지 쪽 벽 · 양방향 픽업',
    title: ['매장 밖에서 받으면,', '매장 안은 덜 붐빈다.'],
    summary: '편의점과 라운지 사이 벽에 양방향 보관함을 둡니다. 미리 주문한 고객과 배달기사는 매장에 들어오지 않고 라운지 쪽에서 상품을 받습니다.',
    points: ['직원은 매장 안에서 넣고, 고객은 라운지에서 꺼낸다', '12칸 · 상온 6 / 냉장 6 (초기 콘셉트 제안값)', '택배함이 아닌 수령 동선의 분리'],
  },
  {
    key: 'quickshelf',
    path: '/quickshelf',
    no: '03',
    name: 'QuickShelf',
    kicker: '유제품 물류 · 진열 통합',
    title: ['배송 상자가 그대로', '진열 서랍이 된다.'],
    summary: '유제품을 배송 용기에 정렬해 운송하고, 냉장 진열대의 레일에 용기째 끼워 교체합니다. 낱개로 옮겨 담는 보충 작업을 줄입니다.',
    points: ['네 모서리 적재 지지 · 상품명을 드러내는 낮은 앞턱', '하단 금속 레일 · 앞뒤 텔레스코픽 발전안', '음료가 아닌 유제품 냉장 진열대용'],
  },
]

export const solutions = {
  eyebrow: 'Solutions',
  title: ['세 가지 개선안.'],
  lead: '계산 지점을 늘리고, 수령 동선을 분리하고, 진열 작업을 줄입니다. 각 개선안의 설계와 검증 계획은 상세 페이지에서 볼 수 있습니다.',
  cta: '자세히 보기',
}

/* ------------------------------------------------------------------ */
/* S00 Hero                                                            */
/* ------------------------------------------------------------------ */

export const hero = {
  title: ['편의점의 흐름을', '다시 설계하다.'],
  body: '성호관 편의점의 계산, 구매, 진열 동선을 재구성해 더 쾌적한 공간을 제안합니다.',
  ctaPrimary: { label: '개선안 살펴보기', href: '#solutions' },
  ctaSecondary: { label: '문제부터 보기', href: '#problem' },
  legend: [
    { no: '01', name: 'Space Flow', text: '조리대를 라운지 쪽으로 옮기고, 그 자리에 기존 CU 무인계산대를 증설' },
    { no: '02', name: 'Pickup Wall', text: '편의점과 라운지 사이 벽에서 사전 주문 상품을 매장 밖 수령' },
    { no: '03', name: 'QuickShelf', text: '배송 상자를 그대로 유제품 냉장 진열 서랍으로 · 위치 예시' },
  ],
  diagramNote: '개념 도식 · 비축척 · 계산대 대수·조리대 위치·냉장 진열대 위치는 현장 실측 후 확정',
}

/* ------------------------------------------------------------------ */
/* S01 Problem                                                         */
/* ------------------------------------------------------------------ */

export const problem = {
  eyebrow: 'Problem',
  title: '혼잡은 어디서 시작되는가?',
  body: '계산을 기다리는 사람, 음식을 준비하는 사람, 상품을 고르는 사람이 같은 공간을 사용합니다. 진열 작업이 더해지면 통행이 어려워질 수 있습니다.',
  hypothesisNote: '아래 내용은 이전 논의와 스케치에서 도출한 가설입니다. 실제 혼잡 시간대·원인·인원은 현장 관찰 후 수정합니다.',
  points: [
    {
      no: '01',
      title: '계산 대기',
      text: '계산 대기열이 상품 탐색과 통행 공간까지 이어질 수 있습니다.',
      direction: '결제를 시작할 수 있는 지점을 늘린다.',
      metric: '대기시간 · 줄 길이 · 분당 처리 건수',
    },
    {
      no: '02',
      title: '구매·조리 동선 중첩',
      text: '조리 이용자가 점내 공간을 점유하고, 구매 동선과 교차합니다.',
      direction: '결제 후 라운지 쪽으로 조리 동선을 옮긴다.',
      metric: '점내 체류시간 · 교차 횟수 · 공용 통로 점유',
    },
    {
      no: '03',
      title: '진열 작업과 통행의 충돌',
      text: '납품 유제품을 낱개로 진열하는 작업이 고객 동선과 겹칠 수 있습니다.',
      direction: '배송 용기를 냉장 진열 서랍으로 재사용한다.',
      metric: '보충 작업시간 · 통로 점유시간 · 폐기·파손·재고 오류',
    },
  ],
  extra: {
    title: '받기만 하면 되는 사람도',
    text: '미리 주문한 고객과 배달기사도 같은 출입구로 들어와 계산대 주변에서 기다립니다. 이 수령 동선을 매장 밖으로 분리하는 것이 두 번째 개선안의 출발점입니다.',
  },
  diagramNote: '가설 도식 · 현장 관찰 전 · 비축척',
}

/* ------------------------------------------------------------------ */
/* S02 Space Flow                                                      */
/* ------------------------------------------------------------------ */

export const spaceFlow = {
  eyebrow: 'Space Flow',
  no: '01',
  title: ['조리대를 옮기고,', '계산 지점을 늘리다.'],
  body: '점내 온수기와 전자레인지를 라운지 쪽으로 이전합니다. 확보된 자리에 기존 CU 무인계산대를 추가 배치해 더 많은 학생이 동시에 결제를 시작할 수 있도록 합니다.',
  statement: {
    lead: '새로운 계산대를 개발하는 것이 아닙니다.',
    rest: '이미 CU에서 사용하는 무인계산대를 활용합니다.',
    detail: '외형, 기능, 결제 시스템을 그대로 사용합니다. 새 하드웨어, 새 결제 화면, 새로운 결제 기술을 설계하지 않습니다. 실제 모델과 규격은 현장 사진과 실측으로 확인하며, 그 전까지는 도면 기호로 표시합니다.',
  },
  compare: {
    before: 2,
    after: 5,
    label: '동시에 결제를 시작할 수 있는 인원 · 배치 가정',
    conditions: [
      '기존 계산대 2대 유지 + 무인계산대 3대 신설',
      '모든 계산 지점이 비어 있음',
      '1대당 1명이 사용',
      '5명이 동시에 계산하러 온 경우',
    ],
    disclaimer: '결제 소요시간 감소율이나 실제 처리량 증가율이 아닙니다.',
    beforeResult: { started: '2명 결제 시작', waiting: '3명은 대기' },
    afterResult: { started: '5명 결제 시작', waiting: '대기 없이 시작' },
  },
  wall: {
    title: '같은 벽면, 다른 용도.',
    text: '온수기와 전자레인지를 옮긴 자리에 결제 단말을 배치합니다. 조리대 이전은 수단이고, 목적은 계산 지점의 확보입니다.',
  },
  lounge: {
    eyebrow: '조리대 이전',
    title: '편의점에서 결제하고, 라운지에서 조리하다.',
    text: '음식을 데우며 기다리는 자리를 계산 동선에서 분리합니다. 조리대는 결제를 마친 뒤 매장 밖에서 사용하는 순서로 배치합니다.',
    steps: [
      { no: '1', title: '결제', text: '매장 안에서 결제를 마친다.' },
      { no: '2', title: '준비', text: '출구 쪽 받침면에서 포장을 연다.' },
      { no: '3', title: '조리', text: '온수기·전자레인지를 나란히 둔다.' },
      { no: '4', title: '수령', text: '좌석 쪽 받침면에서 뚜껑을 닫는다.' },
      { no: '5', title: '취식', text: '라운지 좌석으로 이동한다.' },
    ],
  },
  review: {
    title: '설치 전에 확인할 것',
    caution: '혼잡을 공용 복도로 옮기는 안이 되어서는 안 됩니다.',
    items: [
      '기존 조리대 길이와 무인계산대 규격',
      '결제 대기 및 휠체어 접근 공간',
      '공용 통행 · 피난 동선',
      '벽면 구조 · 전원 · 통신 · 급배수',
      '온수 안전 · 쓰레기 배출 · 청소',
      '점주 · 학교 협의',
    ],
  },
  note: '설계 예시 · 실제 설치 대수 및 배치는 현장 실측 후 확정',
}

/* ------------------------------------------------------------------ */
/* S03 Pickup Wall                                                     */
/* ------------------------------------------------------------------ */

/*
 * 출처: docs/pickupwall/01_PickupWall_Research.md (팀 참고자료 패키지, 2026-12-01)
 * 기존 PROJECT_BRIEF §2-02보다 최신 자료이므로 모듈 구성·제안 치수·이용자(배달기사)는 이 자료를 따른다.
 */
export const pickupWall = {
  eyebrow: 'Pickup Wall',
  no: '02',
  subtitle: '벽체 일체형 무인 픽업 시스템',
  title: ['매장 밖에서 받으면,', '매장 안은 덜 붐빈다.'],
  body: '편의점과 학생 라운지 사이 벽의 일부를 양방향 보관함으로 바꿉니다. 미리 주문·결제한 고객과 배달기사는 매장에 들어오지 않고 라운지 쪽에서 상품을 받습니다. 일반 구매 고객과 수령 고객의 동선을 나누는 서비스 디자인입니다.',
  /** 위치 — 사용자 확정 (2026-12-01): 원본 배치도 기준 라운지 쪽 벽 */
  location: '원본 배치도 기준, 기존 계산대와 맞닿은 라운지 쪽 벽',
  notThis: '택배함 설치나 무인 편의점 제안이 아닙니다.',

  /** 다른 두 개선안과의 역할 구분 */
  roles: [
    { no: '01', name: 'Space Flow', text: '점내 결제 처리 능력을 늘린다' },
    { no: '02', name: 'Pickup Wall', text: '점내로 들어오는 수령 수요를 줄인다', current: true },
    { no: '03', name: 'QuickShelf', text: '진열·재고 작업을 줄인다' },
  ],

  /** 메인 비주얼 — 라운지에서 본 벽면 (PW-01 확보 전 코드 도식) */
  elevation: {
    labels: {
      ambient: '상온 6칸',
      chilled: '냉장 6칸',
      led: '상태 LED',
      auth: 'QR · 일회용 PIN 인증',
      front: '전면 도어 · 고객용',
      gap: '좌석과 이격',
      zone: '라운지 쪽 픽업존',
      seats: '라운지 좌석',
    },
    note: '라운지에서 본 개념 입면 · 실측 없음 · 비축척 · 벽 마감과 좌석은 예시',
  },

  /** 혼잡 전후 비교 — 같은 평면, 같은 방문객 가정 */
  compare: {
    title: '같은 매장, 다른 수령 동선.',
    text: '같은 평면과 같은 방문객 수를 가정하고, 사전 주문 고객과 배달기사가 어디서 상품을 받는지만 바꿔 비교합니다.',
    before: {
      label: '변경 전',
      summary: '일반 고객, 사전 주문 고객, 배달기사가 같은 출입구와 계산대 주변을 함께 사용합니다.',
    },
    after: {
      label: '변경 후',
      summary: '일반 고객만 점내 구매 동선을 이용합니다. 사전 주문 고객과 배달기사는 매장 출입구 대신 라운지 쪽 픽업존에서 수령하고, 직원은 계산대 옆 작업대에서 보관함 뒷면으로 상품을 넣습니다.',
    },
    legend: {
      general: '일반 구매 고객',
      pickup: '사전 주문 고객',
      rider: '배달기사',
      staff: '직원 투입 동선',
      overlap: '결제·수령 업무 중첩',
    },
    note: '개념 평면 · 비축척 · 원본 배치도의 라운지–편의점 배치를 따름 · 인원은 설명을 위한 예시',
  },

  /** 디자인 시안 (상세) */
  detail: {
    title: '안에서 넣고, 밖에서 꺼낸다.',
    text: '하나의 보관함에 직원용 후면 도어와 고객용 전면 도어를 둡니다. 두 문은 동시에 열리지 않습니다.',
    components: [
      { title: '후면 도어', text: '매장 안 포장 작업대 쪽. 직원이 상품을 넣는다.' },
      { title: '전면 도어', text: '매장 밖 픽업존 쪽. 인증한 고객·배달기사만 열린다.' },
      { title: '인터록', text: '양쪽 문이 동시에 열리지 않도록 잠근다.' },
      { title: '상태 LED', text: '해당 주문의 칸에만 불이 들어온다.' },
      { title: 'QR · 일회용 PIN', text: '외부 인증부에서 주문을 확인한다.' },
      { title: '센서 · 잠금', text: '전자 잠금, 도어 센서, 냉장 온도 센서, 직원용 수동 회수.' },
    ],
    specs: [
      { k: '구성', v: '12칸 · 상온 6 / 냉장 6' },
      { k: '크기', v: '약 W 1,500 × H 1,900 × D 550–700 mm' },
      { k: '냉동', v: '확장 옵션' },
      { k: '위치', v: '라운지 쪽 벽 · 기존 계산대·포장 작업대와 인접 · 비구조 벽체 여부 확인 필요, 내력벽 철거 전제 없음' },
    ],
    specNote: '초기 콘셉트 제안값입니다. 실제 치수와 모듈 구성은 현장 실측, 상품 크기, 냉장 장치·통풍 공간, 수요에 따라 다시 설계합니다.',
    sectionNote: '개념 단면 · 비축척 · 칸 수·치수는 실측 후 확정',
  },

  /** 사용 흐름 (운영 시나리오) */
  flows: [
    {
      key: 'pickup',
      who: '사전 주문 고객 · 배달기사',
      where: '라운지 쪽',
      steps: ['기존 앱에서 주문·결제', '준비 완료 알림 수신', '라운지 쪽 픽업존에서 QR·PIN 인증', '지정 칸 LED 점등 · 문 열림', '수령 후 문 닫기 · 완료'],
    },
    {
      key: 'staff',
      who: '직원',
      where: '매장 안',
      steps: ['주문 확인', '상품 선별·포장', '후면 도어로 지정 칸에 투입', '준비 완료 처리'],
    },
    {
      key: 'general',
      who: '일반 구매 고객',
      where: '매장 안',
      steps: ['출입구로 입장', '상품 탐색', '계산대·무인계산대에서 결제'],
    },
  ],
  flowNote: '사전 주문 고객은 매장 입장과 별도의 계산 없이 수령을 마칩니다. 기존 편의점 앱(예: 포켓CU) 연동은 개념 제안이며, 공식 연동이나 제휴가 확인된 것은 아닙니다.',

  /** 기대 효과 & 검증 지표 */
  effects: [
    { icon: 'users', title: '점내 체류 인원 감소', text: '수령만 하려는 방문객이 매장 안으로 들어오지 않습니다.' },
    { icon: 'clock', title: '계산대 주변 수령 대기 감소', text: '계산대에서 주문 상품을 찾아 건네는 일이 줄어듭니다.' },
    { icon: 'split', title: '출입구 동선 교차 감소', text: '구매 고객과 수령 고객이 같은 출입구에서 엇갈리는 일이 줄어듭니다.' },
    { icon: 'handoff', title: '직원의 대면 전달 부담 완화', text: '준비한 상품을 보관함에 넣으면 전달이 끝납니다.' },
  ],
  effectsCaveat: '모두 실측 결과가 아닌 기대 효과입니다. 픽업으로 전환한 기존 방문객만큼만 입장 수요가 줄고, 신규 주문이나 직원의 피킹·포장 업무 증가로 효과가 상쇄될 수 있습니다.',
  metrics: [
    '피크타임 평균·최대 점내 체류 인원',
    '계산대 평균 대기시간 · 계산대 접근 건수',
    '외부 대기열 길이',
    '픽업 완료 시간 · 직원 주문 준비 시간',
    '보관함 점유율',
  ],
  metricsNote: '전후 비교 시 방문 수요, 시간대, 인원 조건을 같게 하거나 차이를 기록합니다.',

  /** 실현 근거 — 성격이 다른 근거를 섞지 않는다 */
  cases: {
    title: '비슷한 설비, 비슷한 시도.',
    groups: [
      {
        kind: '상용 설비',
        items: [
          {
            name: 'Hatco Flav-R 2-Go Built-In Outdoor Locker System',
            date: '2025-04-14',
            fact: '외벽 매립형. 내부 투입·외부 수령, 7칸 또는 11칸, 상온 및 선택형 온장.',
            links: [
              { label: '제품', href: 'https://www.hatcocorp.com/en/equipment/food-holding-serving-equipment/order-pick-up-stations-food-lockers/flav-r-2-go-built-in-outdoor-locker-system-f2gbob-f2gbof' },
              { label: '발표', href: 'https://www.hatcocorp.com/en/news/press-releases/detail/flav-r-2-go-built-in-outdoor-locker-system' },
            ],
          },
          {
            name: 'Hatco · Minnow Pass-Through Pickup Pod',
            date: '2023-11-01',
            fact: '후면 투입. 고객과 배달기사가 QR 또는 SMS 링크로 수령.',
            links: [
              { label: '제품', href: 'https://www.hatcocorp.com/en/equipment/food-holding-serving-equipment/order-pick-up-stations-food-lockers/minnow-pass-through-pickup-pod-mpp-pt' },
              { label: '발표', href: 'https://www.hatcocorp.com/en/news/press-releases/detail/pass-through-pickup-pod' },
            ],
          },
          {
            name: 'JORDÃO Click & Collect',
            date: '',
            fact: '상온·냉장·냉동·온장 모델, 후면 투입형, 앱 연동 옵션.',
            links: [
              { label: '제품', href: 'https://jordao.jordao.com/en/catalog/click-and-collect-food-parcel-lockers-innovcool-supermarket-fish-seafood' },
              { label: '소개', href: 'https://mkt.jordao.com/click-and-collect-automated-lockers/' },
            ],
          },
        ],
      },
      {
        kind: '편의점 도입 · 시험 운영',
        items: [
          {
            name: '일본 세븐일레븐',
            date: '2020-03-04',
            fact: '도쿄 2개 점포에 이토요카도 온라인 주문용 상온·냉장·냉동 수령함을 시험 설치.',
            links: [{ label: '공식 발표', href: 'https://www.sej.co.jp/company/news_release/news/2020/20200304.html' }],
          },
          {
            name: '일본 패밀리마트 × Amazon Hub Locker',
            date: '2019-09-18',
            fact: '택배 수령함 도입. 계산대 대기와 전달 업무 감소를 도입 목적으로 명시.',
            links: [{ label: '공식 발표', href: 'https://www.family.co.jp/company/news_releases/2019/20190918_02.html' }],
          },
        ],
      },
      {
        kind: '국내 주문 서비스',
        items: [
          {
            name: 'BGF리테일 포켓CU 편PICK',
            date: '',
            fact: '앱 주문·결제, 지정 시간 픽업 등 기존 주문 기능.',
            links: [{ label: '이용약관', href: 'https://cu.bgfretail.com/policy/policy/pc/appUseTerms' }],
          },
        ],
      },
    ],
    caveat: '상용 설비가 있다는 것과 편의점에 설치된 실적은 서로 다른 근거입니다. Hatco·JORDÃO 제품이 국내 CU에 설치되었다는 뜻이 아닙니다. 세븐일레븐 사례는 자사 상품이 아닌 이토요카도 온라인 슈퍼 주문의 시험 운영이고, 패밀리마트 사례는 택배 수령함으로 이 제안과 같은 양방향 외벽 매립 구조로 확인된 것은 아닙니다. 제조사 설명과 도입 목적은 독립적으로 측정한 혼잡 개선 효과가 아니며, 과거 사례의 현재 운영 여부는 확인하지 않았습니다.',
    imageNote: '제3자 제품 사진은 게시 권한이 확인되지 않아 싣지 않았습니다. 모든 그림은 팀이 그린 개념도이며, 실물은 각 출처 링크에서 확인할 수 있습니다.',
  },

  /** 실현 조건 · 제약 */
  conditions: {
    title: '혼잡을 밖으로 옮기지 않으려면',
    items: [
      { title: '벽체 · 라운지 동선', text: '라운지 쪽 벽의 구조(비구조 벽체 여부)와 시공 가능성, 학교 시설 승인. 픽업 대기가 라운지 좌석, 피난 동선, 라운지 조리대 이용 동선과 겹치지 않도록 배치.' },
      { title: '냉장 관리', text: '주문별 보관시간과 온도 이상 감시. 냉장은 표시 보관조건에 맞는 도시락·유제품·샌드위치 등으로 한정.' },
      { title: '직원 업무', text: '피킹·포장 부담이 계산 업무와 충돌하지 않도록 주문 준비량과 픽업 가능 시간을 조절.' },
      { title: '미수령 · 점유', text: '미수령 시 회수와 품질 점검 절차. 보관함이 오래 점유되지 않도록 관리.' },
      { title: '환경 · 장애', text: '라운지 환경에 맞는 방수·결로 대책, 휠체어 사용자도 닿는 조작부 높이, 전력·통신 장애 시 수동 복구.' },
      { title: '취급 품목', text: '주류·담배는 초기 취급 대상에서 제외.' },
    ],
  },

  app: {
    title: '픽업 앱 프로토타입은 별도 제작 예정',
    text: '주문·결제·인증 화면은 이번 웹사이트에 포함하지 않습니다. 다음 단계에서 독립된 앱 목업으로 제작해 시연합니다.',
  },
  note: '서비스 제안 · 실제 운영 중인 CU 서비스가 아님 · 앱·POS 연동은 개념 제안',
}

/* ------------------------------------------------------------------ */
/* S04 QuickShelf                                                      */
/* ------------------------------------------------------------------ */

export const quickShelf = {
  eyebrow: 'QuickShelf',
  no: '03',
  title: ['배송 상자가 그대로', '진열 서랍이 된다.'],
  body: '유제품을 배송 용기에 정렬해 운송하고, 냉장 진열대의 레일에 용기를 끼워 교체합니다. 개별 상품을 반복해 옮기는 작업을 줄이는 방식입니다.',
  scope: '음료 냉장고가 아닌, 유제품 냉장 진열대를 위한 시스템입니다.',
  structure: [
    {
      no: '01',
      title: '네 모서리 적재 지지',
      text: '기둥 머리가 윗상자 밑면의 홈에 들어가 하중을 받습니다. 팩 꼭대기에는 여유를 둡니다.',
    },
    {
      no: '02',
      title: '상품명을 드러내는 낮은 앞턱',
      text: '고객 방향의 U자형 앞턱을 낮춰 상품명과 포장을 보여주면서, 앞쪽 상품 이탈을 막습니다.',
    },
    {
      no: '03',
      title: '서랍형 레일과 앞뒤 길이 조절',
      text: '하단 금속 레일과 받침은 매장에 두고 상자만 교체·회수합니다. 발전안은 앞뒤 길이를 조절하는 다단 텔레스코픽 구조입니다.',
    },
  ],
  telescopic: {
    eyebrow: '발전안 · 앞뒤 신축형',
    title: '높이가 아니라, 깊이가 늘어납니다.',
    text: '상자의 앞뒤 방향으로 길이를 조절하는 텔레스코픽 구조입니다. 2열을 유지한 채 깊이를 늘려 구성을 바꿉니다.',
    modes: [
      { key: 'base', label: '기본형', packs: 8, depth: 4, desc: '2열 × 깊이 4' },
      { key: 'rear10', label: '뒤 확장', packs: 10, depth: 5, desc: '2열 × 깊이 5' },
      { key: 'rear12', label: '뒤 확장 +', packs: 12, depth: 6, desc: '2열 × 깊이 6' },
      { key: 'front', label: '앞 확장', packs: 8, depth: 4, desc: '기존 재고 자리 + 8팩' },
    ],
    roles: [
      { title: '앞쪽 확장', text: '기존 재고를 함께 진열하는 자리 (후보안)' },
      { title: '뒤쪽 확장', text: '배송량 조절에 활용 (후보안)' },
    ],
    basis: '200mL 사각팩 2열 기준의 설계 예시입니다. 정확한 길이·하중·잠금 방식은 검증 예정입니다.',
    checks: ['확장 상태의 하중과 잠금', '바닥 겹침부의 안정성', '냉장고 깊이 및 기둥·레일 간섭', '상품을 넣은 상태에서의 작동'],
  },
  cycle: [
    { no: '01', title: '물류센터 포장', text: '같은 규격의 유제품을 상품명이 앞을 향하도록 담는다.' },
    { no: '02', title: '냉장 배송', text: '네 모서리를 맞춰 쌓아 냉장 상태로 운송한다.' },
    { no: '03', title: '매장 교체', text: '재고와 소비기한을 확인한 뒤 레일의 빈 상자를 교체한다.' },
    { no: '04', title: '회수 · 세척', text: '빈 상자는 다음 배송 때 회수해 세척·건조 후 다시 쓴다.' },
  ],
  inventory: {
    title: '기존 우유가 남았을 때',
    text: '기존 상품의 소비기한이 더 빠르면 먼저 판매하고 새 상자는 냉장 대기합니다. 단순히 상자만 바꾸면 해결된다고 가정하지 않습니다.',
  },
  note: '구조 검토용 콘셉트 · 신축형 시제품 검증 전',
  diagramNote: '설명 도식 · 공학 검증 전 · 치수·하중 미정',
}

/* ------------------------------------------------------------------ */
/* S05 Impact                                                          */
/* ------------------------------------------------------------------ */

export const impact = {
  eyebrow: 'Impact',
  title: ['세 가지 변화,', '하나의 흐름.'],
  body: '계산 지점을 늘리고, 구매 동선을 분리하며, 상품 보충 작업을 간소화합니다.',
  logic: [
    { no: '01', name: 'Space Flow', verb: '공급을 늘린다', text: '계산 처리 지점을 늘려 동시에 결제를 시작할 수 있게 합니다.' },
    { no: '02', name: 'Pickup Wall', verb: '수요를 나눈다', text: '사전 주문 고객과 배달기사의 수령을 매장 밖으로 분리합니다.' },
    { no: '03', name: 'QuickShelf', verb: '충돌을 줄인다', text: '직원 보충 작업과 고객 통행이 겹치는 시간을 줄입니다.' },
  ],
  compare: {
    beforeTitle: '기존 동선',
    afterTitle: '개선 동선',
    rows: [
      { topic: '계산', before: '적은 계산 지점에 대기열이 몰림', after: '결제 지점 확대 · 배치 예시 2 → 5' },
      { topic: '조리', before: '점내에서 구매 동선과 교차', after: '결제 후 라운지 쪽에서 조리' },
      { topic: '수령', before: '사전 주문 고객·배달기사도 입장해 계산대 주변 대기', after: '라운지 쪽 Pickup Wall에서 매장 밖 수령' },
      { topic: '진열', before: '낱개 보충 작업이 통로 점유', after: '상자 단위 서랍 교체' },
    ],
  },
  effects: [
    { icon: 'clock', title: '대기열 완화 가능성', text: '동시에 결제를 시작할 수 있는 지점이 늘어납니다.' },
    { icon: 'split', title: '점내 유입 분산', text: '사전 주문 고객과 배달기사는 매장에 들어오지 않고 수령할 수 있습니다.' },
    { icon: 'layers', title: '진열 작업 효율 개선', text: '낱개 보충 대신 상자 단위 교체로 작업을 단순화합니다.' },
  ],
  effectsNote: '아직 운영하지 않은 개선안입니다. 수치 대신 기대 효과와 검증 계획으로 표시합니다.',
  verify: [
    '최대 줄 길이',
    '평균 결제 시작 대기시간',
    '픽업 준비 · 수령 시간',
    '유제품 진열 작업시간',
    '공용 통로 안전',
  ],
  verifyNote: '점심시간 등 실제 혼잡 시간대를 팀이 정하고, 개선 전 상태를 먼저 관찰합니다. 비교 조건(시간대·인원·구매 품목)을 함께 기록합니다.',
  cta: { label: '프로젝트 처음으로', href: '#top' },
}

/* ------------------------------------------------------------------ */
/* S06 Footer                                                          */
/* ------------------------------------------------------------------ */

export const footer = {
  project: '아주대학교 디자인과 사회 · 성호관 편의점 혼잡 개선 프로젝트',
  disclaimer: '본 웹사이트는 CU 매장 적용을 가정한 대학 수업의 디자인 제안이며, CU(BGF리테일) 및 아주대학교의 공식 서비스나 협업 프로젝트가 아닙니다.',
  colorNote: '사이트 색상은 야간 매장 간판의 인상을 참고한 것으로, CU 공식 CI가 아닙니다.',
  sources: '배치도와 제품 보드는 팀이 제작한 개념 시안입니다. 현장 사진 및 외부 자료의 출처·사용 권한은 확인 후 기재합니다.',
  version: 'Phase 01 · 웹사이트 초안 v0.1',
}
