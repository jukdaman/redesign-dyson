# LEARNED — 학습 루프 대장

이 프로젝트에서 도입된 기술·API·패턴의 이력. **여기 없는 것을 쓰려면 CLAUDE.md 학습 루프(제안→승인→적용+해설)를 거친다.** 등재된 기술은 재제안 없이 자유 사용.

상태: `승인` (자유 사용) / `보류` (거절됨 — 사유 확인 후 재제안 금지)

---

## 등재 목록

| 기술 | 상태 | 일자 | 요지 | 적용 예시 |
|------|------|------|------|----------|
| `::before`/`::after` 가상요소 | 승인 | 2026-06-11 (선등재) | 장식 요소는 마크업 대신 가상요소로 | `css/index.css` cate_box_main 그래디언트, showcase play/pause 아이콘 |
| `inset` | 승인 | 2026-06-11 (선등재) | `top/right/bottom/left: 0` 4줄을 한 줄로 | `css/style.css` overlay_click |
| mask + `currentColor` | 승인 | 2026-06-11 (선등재) | 단색 아이콘 SVG 1개를 부모 텍스트 색으로 자동 착색 — 색상별 파일 분기 불필요 | `css/style.css` chevron |
| `backdrop-filter` | 승인 | 2026-06-11 (선등재) | 요소 뒤 배경에 blur 등 필터 | `css/index.css` showcase_segment_btn |
| `object-fit` | 승인 | 2026-06-11 (선등재) | img/video를 박스에 crop/contain 맞춤 | `css/index.css` main_img video, showcase_video |
| `calc()` | 승인 | 2026-06-11 (선등재) | 단위 혼합 계산 | `css/index.css` 다수 |
| double rAF 리셋 패턴 | 승인 | 2026-06-11 (선등재) | transition 끊고 상태 리셋 후 2중 requestAnimationFrame으로 복구 — 깜빡임 방지 | `js/showcase.js` slide(), [CONTEXT.md](CONTEXT.md) |
| CSS 커스텀 프로퍼티(`:root` 변수) | 승인 | 2026-06-15 (R1) | 반복 토큰(색·간격·높이)을 `:root`에 모아 재사용 | `css/style.css` :root (`--ink`, `--gap-card`, `--gnb-h` 등) |
| `rem` 단위 | 승인 | 2026-06-15 (R2) | font-size 기본 단위 — 사용자 폰트 배율 존중 | `css/style.css` 타이포 유틸 9종 |
| CSS Grid (`repeat()`·`1fr`·`gap`) | 승인 | 2026-06-15 (R3) | 2차원·균등분할 레이아웃 (1차원·가변은 flex 유지) | `css/index.css` benefit_box_wrap 4열 |
| `:is()` | 승인 | 2026-06-15 (R4) | 반복 셀렉터 그룹 압축 (특이도는 인자 중 최댓값 — 주의) | `css/style.css` banner_contents--* 오버라이드 |
| CSS 네스팅 (`&`) | 승인 | 2026-06-15 (R4) | 자식·변형 셀렉터 중첩 — 신규 코드부터 점진 | `css/style.css` chevron `&--up/--down/--left` |
| `.sr-only` 패턴 | 승인 | 2026-06-15 (R5) | 시각적으로 숨기되 스크린리더엔 노출 | `css/style.css` `.sr-only`, index.html h1 |
| `prefers-reduced-motion` | 승인 | 2026-06-15 (R5) | 모션 최소화 선호 사용자 존중 | `css/style.css` 하단 미디어쿼리 |
| `loading="lazy"` + `decoding="async"` | 승인 | 2026-06-15 (R5) | 폴드 아래 정적 이미지 지연 로드·비동기 디코드 | index.html benefit 아이콘·제품 카드 |
| 데이터 주도 컴포넌트 (`data-slides` + IIFE 렌더) | 승인 | 2026-06-16 | 슬라이드를 `{comp}.data.js`에 이름표로 정의, HTML은 이름·순서만 선언, `{comp}.js`가 렌더 | `js/carousel.*`, `js/showcase.*`, [STRUCTURE.md](STRUCTURE.md) |

---

## 운용 규칙

- 새 기술 적용이 끝나면 즉시 이 표에 추가한다 (커밋에 포함).
- "기술"의 단위는 사용자가 개념을 새로 배워야 하는 단위다 — 속성 하나일 수도(`aspect-ratio`), 패턴일 수도(grid 기반 카드 레이아웃) 있다.
- 보류 항목을 다시 제안하려면 상황이 달라졌다는 근거가 필요하다.
