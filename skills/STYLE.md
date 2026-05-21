# STYLE — HTML + CSS 컨벤션

HTML 또는 CSS 코드를 쓸 때마다 적용. 폰트/타이포 유틸은 [TYPOGRAPHY.md](TYPOGRAPHY.md), 파일 분기는 [STRUCTURE.md](STRUCTURE.md), 에셋 네이밍은 [ASSETS.md](ASSETS.md) 참고.

---

## 공통
- 들여쓰기 **스페이스 4칸** (HTML/CSS 모두)
- 문서의 현재 상태에서 지침에 없거나 기존 지침과 충돌하는 규칙이 보일 경우, 해당 구조를 지침에 반영할지 여부를 사용자에게 확인.

---

## HTML

- 속성 순서: `href`/`src` → `class` → `alt`/`type`/`role`/`aria-*` → `data-*` → `style`
- 시맨틱 태그 적극: `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`
- 외부 스크립트: `defer` (단, jQuery·owl-carousel은 의존 순서상 `<head>` 동기 로드 유지)
- 섹션 주석 (전부 대문자, 등호로 감쌈):
  ```html
  <!-- ========== GNB ========== -->
  <!-- ========== MAIN_IMG ========== -->
  ```
- 깊은 중첩 닫는 태그에 식별 주석:
  ```html
  </ul><!-- gnb_menu -->
  </nav><!-- gnb_nav -->
  </div><!-- sticky -->
  ```

---

## CSS 포매팅

의미적으로 묶이는 짧은 속성들은 **한 줄로**:
```css
.benefit_box_title_wrap { display: flex; flex-wrap: wrap; gap: 8px; }
.benefit_box_title_wrap img { width: 30px; height: 30px; }
.cate_box_img { transition: .3s; }
```

한 줄이 시각적으로 무거워지면 한 속성 한 줄로 분리:
```css
.banner_title_wrap {
    display: flex; flex-direction: column; gap: 12px;
}

.gnb {
    display: flex; flex-wrap: wrap; flex-direction: column; justify-content: center; align-items: center;
    position: fixed; top: 0; z-index: 999;
    width: 100%;
    background-color: #111; color: #fff;
}
```

---

## CSS 네이밍

| 종류      | 규칙                  | 예시 |
|-----------|-----------------------|------|
| 블록/요소 | `snake_case`          | `gnb`, `gnb_menu`, `cate_box_product`, `sticky_title_wrap` |
| 상태      | `is-` 접두 + 하이픈   | `is-active`, `is-fading`, `is-fading-in`, `is-paused`, `is-animating` |
| 변형      | BEM `--` 접미         | `gnb--compact`, `cate_box_main--vacuum`, `banner_contents--light`, `banner_vid--scrim-dark` |

- ID 셀렉터 지양 — 스타일은 클래스로.
- 기존 네이밍의 직관성 or 일관성이 부족할 경우, 사용자에게 더 좋은 이름을 제안 가능.

---

## 색상

- HEX 우선, 투명도/그래디언트는 `rgba()`
- CSS Variables 도입 금지
- 현재 팔레트:
  - 검정/딥: `#111`, `#231F20`, `#333`
  - 그레이: `#555`, `#616161`, `#aaa`, `#b7b7b7`, `#cdcdcd`, `#f0f0f0`
  - 배경: `#F5F4F7`, `#fff`
  - 강조(예): `#FFCBC5`, `#FFF2F5`, `#663728`
  - rgba 오버레이/그라디언트는 사용처에 인라인 — `rgba(0,0,0,0.5)`, `rgba(255,255,255,0.4)` 등

---

## 단위

- 기본 `px` (`14px`, `120px`, letter-spacing `-0.5px` / `-1px`)
- 뷰포트 의존만 `vw` / `vh`
- 동적 계산 `calc()` OK — 예: `calc(100vh - 140px - 80px)`, `calc((100% - (28px * 3)) / 4)`
- `rem`, `em` 금지

---

## 레이아웃

- `display: flex` **만** 사용 (grid 금지)
- `gap`, `justify-content`, `align-items`, `flex-direction`, `flex-wrap` 자유
- `flex: 1`, `flex-basis`, `flex-grow`, `flex-shrink` OK
- 컨테이너 표준: `.container { width: 100%; max-width: 1440px; margin: 0 auto; padding: 0 20px; }`

---

## 속성 선언 순서

1. display / flex 계열 (`flex-direction`, `justify-content`, `align-items`, `gap`)
2. position / inset / top·right·bottom·left / z-index
3. width / height / min-* / margin / padding
4. border / border-radius
5. background / color
6. font-* / line-height / letter-spacing / text-align / text-decoration / white-space
7. box-shadow / text-shadow / filter / opacity
8. transition / transform / animation
9. cursor / overflow / 기타

---

## CSS 주석

```css
/* ========== MAIN_IMG ========== */   /* 섹션: 대문자 + 등호 */
/* video */                            /* 서브섹션: 소문자 평문 */
/* sticky */
/* FONT */                             /* 영역 라벨 */
```

---

## CSS 파일 역할

| 파일                | 역할 |
|---------------------|------|
| `reset.css`         | 손대지 않음 |
| `style.css`         | 공통 (`@font-face`, 타이포 유틸, 버튼·`btn`, GNB, `.container`, `.chevron`, 공용 컴포넌트) |
| `{page}.css`        | 페이지 전용 섹션 스타일 |
| `responsive*.css`   | 모든 반응형. 베이스 CSS에 미디어쿼리 섞지 말 것 |
