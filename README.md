# SEONGHO FLOW — 프로젝트 소개 웹사이트 (Phase 01)

아주대학교 디자인과 사회 팀 프로젝트. 성호관 CU 편의점 혼잡 개선안(Space Flow · Pickup Wall · QuickShelf)을 소개하는 발표용 단일 페이지.
학생 디자인 제안이며 CU 및 아주대학교의 공식 서비스가 아니다.

- React 19 + Vite + TypeScript, 일반 CSS (Tailwind·Motion 미사용)
- 서버·DB·회원가입·결제·픽업 앱 없음. 정적 빌드(`dist/`)만 생성
- 폰트: Pretendard Variable (npm 패키지로 자체 호스팅, 온라인 폰트 의존 없음)
- 다크 테마

## 실행

```powershell
npm install
```

```powershell
npm run dev
```

```powershell
npm run build
```

```powershell
npm run preview
```

- `dev` → http://localhost:5173
- `build` → 타입 검사 후 `dist/` 생성
- `preview` → 빌드 결과를 로컬에서 확인 (발표 당일 네트워크 장애 대비용으로도 사용)

## 배포 (Cloudflare Pages)

- 사이트: https://seongho-flow-web.pages.dev
- 저장소: https://github.com/Bumpercarkamikaze/seongho-flow-web
- 방식: **`main`에 push하면 자동 배포** — GitHub Actions(`.github/workflows/deploy.yml`)가 `npm ci` → `npm run build` → `wrangler pages deploy`를 실행한다. 약 30초.
- 진행 상황: 저장소의 **Actions** 탭 (https://github.com/Bumpercarkamikaze/seongho-flow-web/actions). 실패하면 GitHub가 메일로 알려준다.
- 수동 재배포: Actions 탭 → Deploy to Cloudflare Pages → **Run workflow**.
- 필요한 저장소 Secrets: `CLOUDFLARE_API_TOKEN` (Cloudflare Pages: Edit 권한 토큰), `CLOUDFLARE_ACCOUNT_ID`. 토큰을 재발급하면 `gh secret set CLOUDFLARE_API_TOKEN --repo Bumpercarkamikaze/seongho-flow-web`로 다시 등록한다.

로컬에서 바로 올려야 할 때 (Cloudflare 로그인 필요: `npx wrangler login`):

```powershell
npm run build
```

```powershell
npx wrangler pages deploy dist --project-name seongho-flow-web --branch main
```

`--branch main`이 production 주소에 반영된다. 다른 브랜치 이름을 주면 미리보기 주소만 생긴다.

참고: 이 프로젝트는 직접 업로드(Direct Upload)로 만들어져 Cloudflare 대시보드의 Git 연결로는 바꿀 수 없다. 그래서 GitHub Actions로 자동 배포한다. wrangler 4.x는 Pages 프로젝트 생성 시 Workers로 위임하려다 실패할 수 있어 생성 1회에만 `--force`를 썼다. 배포 명령에는 붙이지 않는다.

## 폴더 구조

```text
docs/                     기획 문서 (원본, 수정하지 않음)
references/               원본 PDF·미리보기 — 빌드에 포함되지 않음
public/assets/            웹에 게시하는 이미지 (검토된 것만)
src/
  content/project.ts      ★ 모든 카피 · 가정 표기 · 이미지 메타데이터 · 개선안 목록(proposals)
  router.tsx              의존성 없는 최소 라우터 (History API) + Link
  pages/                  Home(홈), ProposalPage(개선안 상세 + 이전/다음), NotFound
  sections/               Hero, Problem, Solutions(개요), Impact · SpaceFlow, PickupWall, QuickShelf(상세)
  diagrams/               코드로 그린 개념 도식 (SVG)
  components/             Header, Footer, Figure(+플레이스홀더), Lightbox, SectionIntro
  styles/tokens.css       ★ 색상 · 서체 · 간격 토큰
  styles/global.css       레이아웃 · 컴포넌트 스타일
HANDOFF.md                구현 범위 · 가정 · 미확보 에셋 · 검증 결과
```

## 페이지 구성

| 주소 | 내용 |
|---|---|
| `/` | 첫 화면 → 문제 → 세 가지 개선안 개요(`#solutions`, 각 상세로 링크) → 기대 효과(`#impact`) |
| `/space-flow` | 01 조리대 외부 배치 · 무인계산대 증설 상세 |
| `/pickup-wall` | 02 Pickup Wall 상세 |
| `/quickshelf` | 03 QuickShelf 상세 |

상세 페이지 하단에 이전/다음 개선안 링크가 있어 01 → 02 → 03 순서로 발표할 수 있다.
Cloudflare Pages는 최상위 `404.html`이 없으면 모든 경로에 `index.html`을 돌려주므로(SPA 모드) 상세 주소로 바로 접속하거나 새로고침해도 동작한다. **`public/404.html`을 추가하지 말 것.**

## 콘텐츠 수정하기

문구는 전부 `src/content/project.ts`에 있다. 섹션 컴포넌트를 열지 않고 이 파일만 고치면 된다.

| 바꾸고 싶은 것 | 위치 |
|---|---|
| 섹션 제목·본문 | `hero`, `problem`, `spaceFlow`, `pickupWall`, `quickShelf`, `impact` |
| 2 → 5 비교 숫자와 조건 | `spaceFlow.compare` |
| 픽업 고객/직원 흐름 | `pickupWall.customerFlow`, `pickupWall.staffFlow` |
| QuickShelf 8/10/12팩 예시 | `quickShelf.telescopic.modes` |
| 헤더 메뉴 | `nav` |
| 홈 개요의 개선안 요약 · 순서 | `proposals`, `solutions` |
| 팀명·팀원 (확정 후) | `site.team` — `null`이면 표시되지 않음 |
| 푸터 고지 문구 | `footer` |

## 이미지 교체하기

이미지는 `assets` 객체에서 ID(ASSETS.md와 동일)로 관리한다. 각 항목의 `status`는 `concept` / `verified` / `placeholder` 중 하나이며, 캡션 옆 태그로 그대로 표시된다.

1. 파일을 `public/assets/`에 넣는다 (영문 소문자·하이픈, WebP 권장, 가로 1800–2400px).
2. `src/content/project.ts`의 해당 항목에서 `src`, `width`, `height`(원본 픽셀), `alt`, `caption`, `status`, `note`를 갱신한다.
3. 저장하면 끝. `src: null`이거나 파일을 못 불러오면 자동으로 "시안 준비 중" 영역이 표시된다 (깨진 이미지 없음).

| ID | 현재 상태 | 표시 위치 | 교체 시 효과 |
|---|---|---|---|
| SF-04 | 미확보 → 코드 도식(`HeroPlan`) 대체 | Hero | `src`를 채우면 도식 대신 조감도 이미지 표시 |
| SF-01 | 확보 (`checkout-redesign.webp`) | Space Flow | — |
| SF-02 | 확보 (`lounge_cooking_plan.webp`) | Space Flow | — |
| QS-01 | 확보 (`QuickShelf-Design-Board.webp`) | QuickShelf | — |
| PH-01 | 미확보 | Problem 하단 | 현장 사진 표시 |
| PW-01 | 미확보 | Pickup Wall 하단 | 외관 콘셉트 표시 |
| QS-02 | 미확보 | QuickShelf 하단 | 텔레스코픽 상세 보드 표시 |
| PW-02 | 미확보 → 코드 도식(`PickupSection`) | Pickup Wall | 확보 시 섹션에서 도식을 `<Figure>`로 교체 |

코드 도식(`src/diagrams/*`)은 모두 "개념 도식 · 비축척" 또는 "임시 도식" 표기가 붙어 있다. 실제 시안이 들어와도 표기 원칙(비축척·검증 전)은 유지한다.

## 색상 토큰

`src/styles/tokens.css`. DESIGN_BRIEF의 라이트 토큰을 다크 캔버스용으로 명도만 조정했다.

| 토큰 | 값 | 의미 |
|---|---|---|
| `--bg` | `#0a0d0c` | 캔버스 |
| `--ink` / `--muted` | `#eef2ef` / `#8f9d97` | 본문 / 보조 |
| `--accent` | `#4cc3a6` | 개선안·핵심 (원본 `#006E62` 계열) |
| `--problem` | `#e8886b` | 문제·대기 동선 (원본 `#A54D38` 계열) — 항상 라벨·선 형태와 함께 |
| `--qs` | `#a99cff` | QuickShelf 보드의 보라색 구조 포인트 |
