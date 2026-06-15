# STYLE — HTML + CSS 컨벤션

HTML 또는 CSS 코드를 쓸 때마다 적용. 공용 컴포넌트는 [COMPONENTS.md](COMPONENTS.md), 폰트/타이포 유틸은 [TYPOGRAPHY.md](TYPOGRAPHY.md), 파일 분기는 [STRUCTURE.md](STRUCTURE.md), 에셋 네이밍은 [ASSETS.md](ASSETS.md) 참고.

---

## 공통

- 들여쓰기 **스페이스 4칸** (HTML/CSS 모두)
- 문서의 현재 상태에서 지침에 없거나 기존 지침과 충돌하는 규칙이 보일 경우, 해당 구조를 지침에 반영할지 여부를 사용자에게 확인.

---

## HTML

- 속성 순서: `href`/`src` → `class` → `alt`/`type`/`role`/`aria-*` → `data-*` → `style`
- 시맨틱 태그 적극: `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`. 네이티브 요소로 의미가 표현되면 div+JS보다 우선 (`<details>`, `<dialog>`, `<button>` 등)
- 클릭 영역 전체가 링크면 `<a>`가 블록을 감싼다 — `<a href="#"><div class="btn">` 같은 a>div 중첩은 만들지 않는다 (`.btn`을 `<a>`에 직접)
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

### 헤딩

- **h1은 페이지당 정확히 1개.** 시각 디자인에 큰 제목이 없으면 `sr-only` 패턴으로 화면에서 숨기고 스크린리더·SEO에만 노출:
  ```css
  .sr-only {
      position: absolute;
      width: 1px; height: 1px; margin: -1px; padding: 0;
      border: 0;
      clip-path: inset(50%);
      overflow: hidden; white-space: nowrap;
  }
  ```
- h2 이하는 계층을 건너뛰지 않는다 (h2 다음 h4 금지). 섹션 제목은 보통 h2.

### 이미지·미디어

- 의미 있는 이미지는 `<img>` + 구체적 `alt`. 장식 이미지는 CSS background 또는 `alt=""`+`aria-hidden="true"`
- 폴드 아래 `<img>`는 `loading="lazy"` `decoding="async"` 기본
- 자동재생 비디오: `muted` `playsinline` 필수, `preload`는 뷰포트 진입 시점 기준으로 판단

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

### nesting · :is()

- **CSS nesting은 신규 코드부터 사용 가능.** 기존 코드는 해당 구역을 손볼 때 점진 전환 (일괄 재포맷 금지 — diff 폭발).
- 중첩 깊이는 **2단까지** — 더 깊으면 셀렉터를 끊거나 클래스를 부여한다.
- 같은 스타일을 받는 셀렉터 나열이 3개 이상이면 `:is()`로 압축을 검토한다.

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

## 색상·토큰

- **반복되는 값은 CSS 변수 토큰 우선** — 색, 공통 간격, radius, GNB 높이 등. 1회성 값만 직접 표기.
- 토큰은 `style.css` 상단 `:root`에 모은다. 네이밍은 `--{역할}` (예: `--ink`, `--gap-card`, `--gnb-height`).
- 투명도가 필요한 1회성 오버레이/그라디언트는 `rgba()` 인라인 허용.
### 현재 토큰 (`style.css` :root)

| 토큰 | 값 | 용도 |
|------|-----|------|
| `--ink` | #231F20 | 다이슨 기본 잉크색 (본문·강조 텍스트, 어두운 배경) |
| `--black` | #111 | 검정 (GNB·버튼 배경) |
| `--gray-text` | #555 | 보조 설명 텍스트 |
| `--gnb-h` | 140px | 일반 GNB 높이 (main_img 여백·영상 높이 계산) |
| `--gnb-h-compact` | 108px | 낮은 뷰포트 compact GNB 높이 |
| `--gap-card` | 28px | 카드 그리드 간격 |
| `--section-gap` | 150px | 섹션 하단 여백 |

새 반복 값이 생기면 여기와 `:root`에 함께 추가한다. (radius·나머지 그레이 등은 해당 컴포넌트를 손볼 때 토큰화 검토 — 1회성 값은 직접 표기 유지.)

---

## 단위

- **font-size는 `rem` 기본** (16px = 1rem) — 사용자 브라우저 폰트 배율 존중
- `em`은 font-size 연동 목적(letter-spacing, line-height 등)에 한정
- 레이아웃 치수(width, padding, border 등)는 `px` 기본
- 뷰포트 의존은 `vw`/`vh` (모바일 대응 시 `dvh` 검토 — 제안 게이트)
- 동적 계산 `calc()`, 범위 제한 `clamp()`/`min()`/`max()` 자유

---

## 레이아웃

- **grid와 flex를 용도로 구분한다**:
  - **grid** — 2차원 배치, 균등 N열 분할, 칸 크기를 부모가 결정하는 구조 (`repeat()`, `minmax()`, `gap`)
  - **flex** — 1차원 정렬, 콘텐츠 크기 기반 배치, 가로/세로 축 정렬
- 균등 분할에 `calc((100% - gap*n) / m)` 같은 계산식을 쓰지 않는다 — grid `repeat()`가 대체
- `flex: 1` 등 flex 계산 속성 자유. 단 크기 의도가 읽히도록 (남는 공간 채우기 = `flex: 1`)
- 컨테이너 표준: `.container { width: 100%; max-width: 1440px; margin: 0 auto; padding: 0 20px; }`
- 박스 비율 고정은 `aspect-ratio` 우선 (height 매직넘버 지양)

---

## 속성 선언 순서

1. display / grid·flex 계열 (`grid-template-*`, `flex-direction`, `justify-content`, `align-items`, `gap`)
2. position / inset / top·right·bottom·left / z-index
3. width / height / aspect-ratio / min-* / margin / padding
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
| `reset.css`         | 최소 리셋 — 수정은 승인된 변경만 (포커스 정책 등) |
| `style.css`         | 공통 (`:root` 토큰, `@font-face`, 타이포 유틸, 공용 컴포넌트, GNB, `.container`) |
| `{page}.css`        | 페이지 전용 섹션 스타일 |
| `responsive*.css`   | 모든 반응형. 베이스 CSS에 미디어쿼리 섞지 말 것 |

---

## 모션·접근성

- transition/animation을 쓰는 페이지는 `prefers-reduced-motion: reduce` 미디어쿼리로 무력화 경로를 둔다 (공통은 `responsive.css`가 아닌 `style.css` 하단 — 반응형이 아니라 접근성 설정이므로)
- 포커스 가능한 요소의 포커스 표시(outline)를 제거하지 않는다. 디자인과 충돌하면 `:focus-visible`로 커스텀 스타일 제공
