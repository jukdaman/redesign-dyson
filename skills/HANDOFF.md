# HANDOFF — 다음 세션 인계 (showcase 컴포넌트화 진행 중)

> 한시 문서. showcase 컴포넌트화가 끝나면 교훈만 [CONTEXT.md](CONTEXT.md)/[STRUCTURE.md](STRUCTURE.md)로 옮기고 폐기.

## 큰 그림 — 지금 어디까지 왔나

지침 개편(CLAUDE.md + skills/) 완료 → 모던 리팩토링 R0~R6 완료 → showcase/carousel 개명 완료 →
**carousel 데이터 주도 컴포넌트화 완료** → **showcase 컴포넌트화 진행 중(여기서 중단)**.

커밋은 전부 논리 단위로 끊겨 있고 `origin/claude/figma-to-website-8H7wj` 에 push 됨.
마지막 커밋: `carousel을 데이터 주도 컴포넌트로 전환`.

## showcase 컴포넌트화 — 남은 일 (이게 다음 작업)

목표: carousel 과 동일한 "데이터 + 렌더" 2파일 구조로 통일. 단, **showcase 는 썸네일 무한 슬라이드
알고리즘이 항목 수 3개 고정**이라 carousel 의 `data-slides` 임의 개수 방식과 다르다(아래 주의 참조).

진행 상태:
- [x] `js/showcase.data.js` 작성 완료 (커밋 대상). `SHOWCASE_EVENTS` 배열 — video/thumb/logo/logoAlt/title/desc/date/color/shadow/scrim.
  - 구 구조 대비 개선점: ① `video` 필드를 이벤트에 포함(영상-데이터 커플링 해소) ② `logoAlt` 필드 신설(빈 alt 버그 수정) ③ `thumb` 를 이벤트 안으로(구 `EVENT_THUMBS` 별도 배열 폐기).
- [ ] **`js/showcase.js` 작성** — 아직 없음. `main.js` 의 EVENT_BANNER IIFE(약 270줄)를 그대로 이식하되:
  1. `<video>` 3개와 썸네일 `<img>` 를 `SHOWCASE_EVENTS` 에서 렌더(현재 index.html 에 하드코딩됨)
  2. 초기 `banner_contents` 셸도 데이터에서 렌더
  3. 5슬롯 무한 슬라이드 로직은 **한 글자도 바꾸지 말고** 그대로 이식(델리킷함 — CONTEXT.md 의 깜빡임 방지 메커니즘 참조)
  4. `updateBanner` 에 `logoEl.alt = item.logoAlt` 추가
  5. 모든 DOM 쿼리를 `.showcase` 컨테이너로 스코프
  6. IIFE, `document.querySelector('.showcase')` 있으면 자동 실행
- [ ] **`index.html` 수정** — `<section class="showcase">` 안의 하드코딩 `<video>` 3개 + 초기 `banner_contents` 셸 제거(빈 컨테이너로). `<script src="js/showcase.data.js" defer>` + `<script src="js/showcase.js" defer>` 추가. (carousel.data.js 처럼 main.js 보다 먼저, 렌더 스크립트는 뒤.)
- [ ] **`main.js` 에서 EVENT_BANNER IIFE 제거** — GNB·CATEGORY_SEGMENT IIFE만 남김.
- [ ] **검증** — 픽셀 diff(3뷰포트) + 인터랙션(썸네일 슬라이드 무한 회전, 깜빡임 없음) + 콘솔 에러 0.
- [ ] **커밋** — `feat: showcase를 데이터 주도 컴포넌트로 전환`.

## 주의사항 (반드시 읽을 것)

- **showcase ≠ carousel 구조**: showcase 는 `data-slides` 로 임의 개수를 고르는 방식이 **아니다**. 썸네일 트랙이 5슬롯 + order 회전으로 3개 고정에 맞춰 짜여 있다. 항목 수를 바꾸려면 슬롯/order 로직을 함께 손봐야 한다(showcase.data.js 헤더 주석 참조). 이번 작업은 "데이터를 분리하고 영상/셸을 데이터에서 렌더"까지가 목표이지, carousel 식 가변 개수 일반화가 아니다.
- **5슬롯 슬라이드 로직은 검증된 자산** — 이식 시 동작을 바꾸지 말 것. 깜빡임 방지(`no-icon-trans`/`is-animating` 클래스, 더블 rAF 리셋)는 [CONTEXT.md](CONTEXT.md)에 기록됨.
- **곡선따옴표 버그**: HTML/JS/MD 대량 Write 후 `python3` 로 U+201C/U+201D 검증(명령은 CONTEXT.md). showcase.js/index.html 작성 후 필수.
- **검증 하니스 `/tmp/dyson-shot/` 는 재부팅 시 소실** — 다음 세션에 없으면 재구축 필요(shot.js=헤드리스 크롬 3뷰포트 캡처+스크롤로 lazy 트리거+영상 정지, diff.js=pixelmatch, interact.js=탭/썸네일/Swiper/GNB 자동 인터랙션). puppeteer-core + pixelmatch 사용.
- **시각 불변 기준**: "기하 동일 + 육안 구분 불가"(엄격한 0px 아님). 레이아웃 모드 변경 시 멀리 떨어진 텍스트의 서브픽셀 AA가 달라질 수 있음(R3 발견, CONTEXT.md).

## 미결 백로그 (showcase 와 별개, 잊지 말 것)

- `cate_sub` 의 `createSubCategoryBox` 가 아직 인라인 `style="background-image:url(...)"` 사용 — R6 에서 carousel 인라인은 제거했으나 여기는 남음. `--sub-bg` 커스텀 프로퍼티 주입으로 통일 가능(미적용).
- 빈 alt 백로그: 제품 카드/배너 로고 링크 일부 `alt=""` (CONTEXT.md 백로그 섹션).
- STRUCTURE.md js/ 트리에 showcase.data.js/showcase.js 반영 필요(컴포넌트화 완료 시).
- REFACTOR.md / REFACTOR_RATIONALE.md / REFACTOR_CONCEPTS.md 는 R 단계 완료 후 정리 대상(학습 문서는 보존, REFACTOR.md 는 폐기 예정).
