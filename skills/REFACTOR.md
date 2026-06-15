# REFACTOR — 모던 전환 로드맵 (한시 문서)

학원 규격 하에 작성된 기존 6개 섹션(GNB, MAIN_IMG, CATEGORY, BANNER_01, BENEFIT, BANNER_02)을 새 기준([CLAUDE.md](../CLAUDE.md))으로 일괄 전환한다. **전 단계 완료 시 이 문서는 폐기하고 교훈만 [CONTEXT.md](CONTEXT.md)로 이관한다.**

각 결정의 근거 해설(사용자 학습용): [REFACTOR_RATIONALE.md](REFACTOR_RATIONALE.md)
등장 개념 입문서(사용자 학습용): [REFACTOR_CONCEPTS.md](REFACTOR_CONCEPTS.md)

진행 방식: **관심사별** — 한 단계 = 한 종류의 변환 = 검증 1회 = 커밋 1개 = 학습 단원 1개.
각 단계는 `제안(패키지 일괄) → 승인 → 적용 → 스크린샷 대조 → 해설 → 커밋` 순서.

**시각 불변 원칙**: R5를 제외한 모든 단계는 **육안·geometry가 동일**해야 한다.
- 픽셀 diff 0 → 명백히 통과.
- diff가 있어도 (1) 요소 위치·크기(getBoundingClientRect)가 동일하고 (2) 차이가 텍스트 글자 외곽선의 **서브픽셀 안티앨리어싱**뿐이면 통과. 레이아웃 모드 변경(flex↔grid 등)이 멀리 있는 텍스트의 AA 결정을 바꾸는 Chrome 렌더링 특성으로, 눈에 안 보인다 (R3에서 관측, [CONTEXT.md](CONTEXT.md)).
- 그 외 diff(위치·크기·색·내용 변화)는 버그.

---

## 단계

### R0. 기준선 확보 — [x]
- [x] git 태그 `pre-modern-refactor`
- [x] 기준 스크린샷: 1440×900 / 1920×1080 / 1280×700 (max-height 767 분기 검증) 풀페이지 → `captures/`
- [x] 콘솔 에러 0 확인

### R1. 토큰화 (CSS 변수) — [x]
- [x] `style.css` 상단 `:root` 도입
- [x] 색 팔레트 (`#231F20` 약 20회 → `--ink` 등), GNB 높이 140/108, 카드 gap 28px, radius 16/8px, 섹션 하단 여백 150px
- [x] `main.js`의 `COMPACT_VIEWPORT_HEIGHT = 768`과 CSS 토큰의 짝 관계를 주석으로 상호 연결
- [x] STYLE.md 색상·토큰 절에 토큰 표 등재

### R2. rem 전환 — [x]
- [x] 타이포 유틸 9종 font-size를 px÷16 등가 환산 (48px → 3rem …)
- [x] TYPOGRAPHY.md 유틸 목록 갱신

### R3. grid 전환 — [x]
- [x] `.benefit_box_wrap` 4열 — `calc((100% - (gap*3))/4)` 제거 → `repeat(4, 1fr)` + `gap`
- [x] `.cate_box_wrap`·`.cate_sub` → **flex 유지 결정**: 고정폭 카드의 중앙 줄바꿈이고 cate_sub는 개수 가변(4~7) — 1D flex가 정답 (STYLE.md 기준 적용). 측정으로 확인 후 grid 미적용.
- [x] flex가 자연스러운 곳(GNB, banner_contents 세로 스택)은 유지
- 검증: geometry 6자리 동일, banner_02 텍스트에 서브픽셀 AA diff만(육안 동일) → 보완된 기준으로 통과

### R4. 셀렉터 현대화 — [x]
- [x] `style.css` banner_contents--* 오버라이드(transition·color·shadow)를 `:is()`로 압축 — 단일 클래스라 특이도 보존
- [x] nesting: chevron 변형(`&--up/--down/--left`)을 base 안으로 — 순서·특이도 보존
- 검증: R4 vs R3 20px(8px 높이 banner 텍스트 AA만), geometry 불변 → 통과

### R5. 시맨틱·접근성·성능 — [x] ★유일한 의도적 변경 단계
- [x] h1: GNB 로고 h1 해제→일반 링크, `<h1 class="sr-only">다이슨 공식 스토어</h1>` 추가, benefit 제목 p→h2 (`.sr-only` 유틸 신설)
- [x] `reset.css` 폼 요소 `outline: none` 제거 — 포커스 표시 복원
- [x] `prefers-reduced-motion: reduce` 무력화 경로 (style.css 하단)
- [x] 폴드 아래 정적 `<img>`(benefit 아이콘 4·제품 카드 사진 3)에 `loading="lazy"` `decoding="async"` — Swiper/배너 이미지는 레이아웃 위험으로 제외
- [x] `alt` 점검: 모든 img alt 보유, 로고 alt `dyson`→`다이슨`. 링크 내 빈 alt(제품·배너 로고)는 데이터 레이어 필요 → 백로그
- [x] a>div.btn / a>p.btn_text 11곳 → 클래스를 `<a>`에 직접
- 검증: R5 vs R4(동일 캡처) 13px(로고 외곽선 AA만, geometry 동일), 의도 변경은 전부 화면 불변. 콘솔 실질 에러 0

### R6. 인라인 스타일 정리 — [x]
- [x] banner_02 슬라이드 4종 인라인 background → 제품별 modifier 클래스(`.banner_02_slide--supersonic/amino/chitosan/omega`)로 CSS 이동. 배경 구조가 슬라이드마다 달라(그래디언트/다중 레이어) 커스텀 프로퍼티보다 클래스 채택
- [x] 경로 보정 `url(images/)` → `url(../images/)` (CSS 기준)
- [x] ASSETS.md 이미지 처리 방식 표 갱신
- 검증: banner_02 영역 3뷰포트 0px(배경 픽셀 완벽), 로고 13px AA만(geometry 불변)

---

## 리그레션 검증

### 스크린샷 대조 (자동화)
헤드리스 Chrome(puppeteer-core) + pixelmatch 하니스를 `/tmp/dyson-shot/`에 구성. 로컬 서버(`python3 -m http.server 8123`) 띄운 뒤:
- 캡처: `node /tmp/dyson-shot/shot.js <단계명>` → 3개 뷰포트 풀페이지 PNG를 `captures/`에 저장 + 콘솔/페이지 에러 출력 (비디오는 0초 프레임 정지로 노이즈 제거)
- 픽셀 비교: `node /tmp/dyson-shot/diff.js <before>.png <after>.png` → 다른 픽셀 수·y범위 출력. **0 px = 통과.**
- 0이 아니면: 해당 y범위를 `node /tmp/dyson-shot/crop.js <file> <y> <h> <out>`로 잘라 육안 확인 + `measure.js`로 geometry 비교 → 위치·크기 동일하고 텍스트 AA 차이뿐이면 통과(위 시각 불변 원칙), 아니면 버그.
- 주의: PNG 바이트 해시는 인코딩 차이로 다를 수 있으니 픽셀 diff로 판정한다 (해시 동일 ≠ 유일 기준).
- 재현성 확인: 의심되면 같은 코드로 두 번 캡처해 diff (0이어야 정상 — 노이즈 배제).

### 인터랙션 체크리스트 (스크린샷이 못 잡는 동작)

| # | 동작 | 확인 |
|---|------|------|
| 1 | 카테고리 탭 전환 — 인디케이터 슬라이드 + 카드 페이드 | [ ] |
| 2 | banner_01 — 5슬롯 자동 전환, 활성 버튼 확장, play/pause 토글, 리셋 깜빡임 없음 | [ ] |
| 3 | banner_02 — Swiper 내비 버튼·페이지네이션·드래그 | [ ] |
| 4 | GNB — 스크롤 시 compact 전환, 뷰포트 높이 768 미만 고정 compact | [ ] |
| 5 | hover 군 — cate_box_main 배경 확대·색 반전, cate_box 제품 부상, chevron 이동, btn 반전 | [ ] |
| 6 | 콘솔 에러 0 | [ ] |

---

## 완료 후

1. 교훈·결정 사항을 CONTEXT.md로 이관
2. STYLE.md 토큰 표·TYPOGRAPHY.md rem 값이 실제 코드와 일치하는지 최종 대조
3. 이 문서 삭제, CLAUDE.md 참조표에서 행 제거
4. 다음 작업: Footer → 반응형 → 추가 페이지 (CLAUDE.md 작업 방식의 게이트 A/B 흐름)
