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
- 외부 스크립트: `defer` (Swiper 등 라이브러리 포함 — 의존 라이브러리는 사용처 스크립트보다 먼저 `<script>` 배치)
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
- 빈 줄 규칙 — 깊이가 아닌 **요소의 시각적 무게** 기준:
  - 섹션 간: 빈 줄 4개
  - 섹션 내 큰 블록 간 (upper/lower, 주요 div 등): 빈 줄 2개
  - 블록 내 형제 요소 간: 빈 줄 1개
  - 의미적으로 강하게 묶인 짝 (nav 버튼들, title+category 등): 빈 줄 없음

---

## CSS 포매팅

한 줄 규칙에서 중괄호 앞뒤에 **공백 1칸**:
```css
.cate_box_img { transition: .3s; }
.gnb_nav ul li a:hover { background: #333; }
```

속성이 여럿이면 **같은 선언 그룹(아래 속성 선언 순서 기준)끼리 한 줄**로 묶는다. 그룹 안에서도 더 세밀하게 짝을 나눌 수 있으면 나눠도 된다(예: 크기는 크기끼리, 간격은 간격끼리). 줄이 시각적으로 아래 주석 길이에 근접하면 그룹을 다음 줄로 분리한다:
```css
/* aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa */
```

예시 — 크기+간격이 짧으면 한 줄:
```css
.benefit_box_title_wrap img { width: 30px; height: 30px; }
.benefit_box_title_wrap { display: flex; flex-wrap: wrap; gap: 8px; }
```

예시 — 속성이 많아 전체적으로 무거워지면 그룹별로 줄 분리:
```css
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

### 클래스명 최소화 원칙

고유 클래스명은 **CSS나 JS에서 직접 참조할 이유가 있을 때만** 붙인다. 다음 기준으로 판단한다:

**붙여야 하는 경우**
- 해당 요소에 고유한 스타일이 있거나, 앞으로 생길 가능성이 높을 때
- JS에서 `querySelector`로 직접 접근할 때
- 부모-자식 선택자로 표현하면 선택자가 지나치게 길어지거나 깨지기 쉬울 때

**붙이지 않아도 되는 경우**
- 부모 클래스 + 유틸 클래스 조합(`benefit_box .contents_article_small`)으로 충분히 특정 가능할 때
- 형제 간 구분이 필요하면 `:first-child`, `:last-child`, `> .유틸클래스` 등으로 대체 가능할 때
- 클래스명이 유틸 클래스(`.contents_article_medium`, `.contents_title_xsmall` 등)와 동일한 역할을 중복 설명할 뿐일 때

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
- `flex: 1`, `flex-grow`, `flex-shrink`, `flex-basis` 자제 (CLAUDE.md 「자제」 우선) — 크기가 부모/형제에 암묵적으로 의존. 신규 작업은 `%`·자연 크기를 우선 검토하고, 이미 쓰인 곳은 그대로 유지 가능
- 컨테이너 표준: `.container { width: 100%; max-width: 1440px; margin: 0 auto; padding: 0 20px; }`

---

## 속성 선언 순서

1. display / flex 계열 (`flex-direction`, `justify-content`, `align-items`, `gap`)
2. position / inset / top·right·bottom·left / z-index
3. width / height / min-* / margin / padding
4. border / border-radius / box-sizing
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

---

## chevron

방향 화살표 공용 컴포넌트. `style.css`에 base + modifier 정의, SVG는 `images/icon_chevron_{up|down|left|right}.svg` 4개.

### 동작 방식

- `<span class="chevron"></span>` 단독 사용 (자식 없음)
- 색상은 mask + `background-color: currentColor` → 부모 텍스트 색상을 자동 상속. SVG 파일 색상 분기 불필요 (`_black`/`_white` 안 만듦)
- 크기는 사용처에서 `width`/`height`로 지정. SVG viewBox가 13×13 정사각형이라 사용처도 **정사각형 박스**가 시각 비율상 자연스러움

### 방향 modifier

| 클래스             | 의미        |
|--------------------|-------------|
| `.chevron`         | base, right |
| `.chevron--up`     | up          |
| `.chevron--down`   | down        |
| `.chevron--left`   | left        |

회전(`transform: rotate`)이나 반전(`transform: scaleX(-1)`)으로 방향 만들지 않는다 — transform은 사용처의 hover 등에서 자유롭게 쓸 수 있어야 한다.

### SVG 작성 규칙

chevron뿐 아니라 mask로 색을 입히는 모든 아이콘 SVG에 적용:

- viewBox는 **정사각형** (회전·반전 modifier 추가 가능성 + 사용처 자유도)
- 선 모양은 `<path>` + `stroke` + `stroke-linecap="round"` + `stroke-linejoin="round"` — fill 다각형으로 외곽을 그리지 않는다 (좌표 폭증)
- `fill="none"`, `stroke="black"` 고정. 실제 색은 CSS `currentColor`가 입힘
- 회전된 방향 만들 때 `<g transform="rotate(...)">` 래퍼보다 path 좌표를 직접 회전한 값으로 쓰는 게 깔끔 (꼭짓점 3개뿐)

### 사용처 패턴

```html
<a href="#" class="contents_title_xsmall">더 알아보기<span class="chevron"></span></a>
```

```css
.benefit_box_article_wrap .contents_title_xsmall .chevron { width: 10px; height: 10px; }
.benefit_box_article_wrap .contents_title_xsmall:hover .chevron { transform: translateX(4px); }
```
