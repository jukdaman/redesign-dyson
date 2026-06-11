# LEARNED — 학습 루프 대장

이 프로젝트에서 도입된 기술·API·패턴의 이력. **여기 없는 것을 쓰려면 CLAUDE.md 학습 루프(제안→승인→적용+해설)를 거친다.** 등재된 기술은 재제안 없이 자유 사용.

상태: `승인` (자유 사용) / `보류` (거절됨 — 사유 확인 후 재제안 금지)

---

## 등재 목록

| 기술 | 상태 | 일자 | 요지 | 적용 예시 |
|------|------|------|------|----------|
| `::before`/`::after` 가상요소 | 승인 | 2026-06-11 (선등재) | 장식 요소는 마크업 대신 가상요소로 | `css/index.css` cate_box_main 그래디언트, banner_01 play/pause 아이콘 |
| `inset` | 승인 | 2026-06-11 (선등재) | `top/right/bottom/left: 0` 4줄을 한 줄로 | `css/style.css` overlay_click |
| mask + `currentColor` | 승인 | 2026-06-11 (선등재) | 단색 아이콘 SVG 1개를 부모 텍스트 색으로 자동 착색 — 색상별 파일 분기 불필요 | `css/style.css` chevron |
| `backdrop-filter` | 승인 | 2026-06-11 (선등재) | 요소 뒤 배경에 blur 등 필터 | `css/index.css` banner_01_segment_btn |
| `object-fit` | 승인 | 2026-06-11 (선등재) | img/video를 박스에 crop/contain 맞춤 | `css/index.css` main_img video, banner_01_video |
| `calc()` | 승인 | 2026-06-11 (선등재) | 단위 혼합 계산 | `css/index.css` 다수 |
| double rAF 리셋 패턴 | 승인 | 2026-06-11 (선등재) | transition 끊고 상태 리셋 후 2중 requestAnimationFrame으로 복구 — 깜빡임 방지 | `js/main.js` banner_01 slide(), [CONTEXT.md](CONTEXT.md) |

---

## 운용 규칙

- 새 기술 적용이 끝나면 즉시 이 표에 추가한다 (커밋에 포함).
- "기술"의 단위는 사용자가 개념을 새로 배워야 하는 단위다 — 속성 하나일 수도(`aspect-ratio`), 패턴일 수도(grid 기반 카드 레이아웃) 있다.
- 보류 항목을 다시 제안하려면 상황이 달라졌다는 근거가 필요하다.
