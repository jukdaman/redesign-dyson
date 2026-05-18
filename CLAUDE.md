# redesign-dyson 프로젝트 지침

다이슨 공식 사이트 리디자인 클론 코딩 프로젝트. 이 문서는 코드 작성 시 따라야 할 컨벤션과 제약을 정리한다. **모든 작업은 이 문서를 우선해서 따른다.**

현재 범위는 **데스크탑 전용**이다. 모바일 반응형은 추후 작업이며, 이 문서에서는 다루지 않는다(`responsive*.css`, `responsive.js`는 비어 있는 상태로 유지).

---

## 1. 핵심 원칙 (Core Principles)

이 프로젝트는 의도적으로 기초 문법 위주로 구현한다. 아래 원칙에 의해 코드가 지저분해지거나 지나친 비효율이 발생한다고 판단될 경우, 모던 프론트엔드 기술을 사용하기 전에 **반드시 사용자에게 먼저 제안**한다.

1. **CSS 기초 문법 우선** — flex까지만 사용. 다음은 사용 금지:
   - `display: grid`, `subgrid`
   - container query (`@container`)
   - `:has()`, CSS nesting
   - `@layer`, `@scope`
   - 허용: `flex`, `position`, `transition`, `transform`, `::before`/`::after`, `calc()`, 단순 미디어쿼리

2. **JS 최소화** — CSS로 구현 불가능한 경우 제한적 사용.

3. **플러그인 정책** — `owl-carousel`만 허용.
   - 2020년 전후 한국 로우엔드 프론트엔드 환경에서 흔하게 통용된 플러그인 위주로 사용자에게 제안 가능 (AOS, lightGallery, GLightbox, Micromodal 등)
   - 모던 ESM 전용·빌드 도구 필요 라이브러리는 제외

4. **HEX 색상 하드코딩 유지** — CSS Variables, SCSS 변수 등 추상화 도입하지 않는다. 현재 코드 일관성을 깨지 않는다.

---

## 2. 디렉터리 구조

```
redesign-dyson/
├── index.html
├── CLAUDE.md
├── css/
│   ├── reset.css                # 커스텀 reset (외부 라이브러리 아님)
│   ├── style.css                # 공통: 타이포, 버튼, GNB, @font-face
│   ├── index.css                # 인덱스 페이지 전용 스타일
│   ├── responsive.css           # 공통 반응형 (미구현)
│   ├── responsive_index.css     # 인덱스 반응형 (미구현)
│   ├── owl.carousel.min.css
│   └── owl.theme.default.min.css
├── js/
│   ├── jquery.min.js
│   ├── owl.carousel.js
│   ├── main.js                  # 페이지 로직 (IIFE)
│   └── responsive.js            # 반응형 동작 (미구현)
├── fonts/
│   └── SUIT-Variable.woff2
├── images/                      # 모든 이미지/SVG/로고 평면 구조
└── videos/
```

- **신규 페이지 추가 시**: 해당 페이지 전용 CSS는 `css/{page}.css`, 반응형은 `css/responsive_{page}.css` 로 분리한다.
- **이미지 폴더는 평면 구조 유지** — 하위 폴더로 나누지 않고 파일명으로 구분한다(섹션 7 참고).

---

## 3. HTML 컨벤션

- **들여쓰기: 스페이스 4칸** (CSS와 다름에 주의)
- 속성 순서: `href`/`src` → `class` → `alt`/`type` → `data-*` → `style`
- 시맨틱 태그 적극 사용: `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`
- 섹션 주석 형식 (전부 대문자):
  ```html
  <!-- ========== GNB ========== -->
  <!-- ========== MAIN_IMG ========== -->
  ```

---

## 4. CSS 컨벤션

### 들여쓰기 & 포매팅
- **스페이스 2칸** (HTML과 다르다)
- **짧은 속성은 한 줄로 묶어 쓴다.** 의미적으로 묶이는 속성들(예: `display: flex; flex-direction: column; gap: 12px;`, `width: 30px; height: 30px;`)이나 단일 속성만 있는 규칙(예: `.cate_box_img { transition: .3s; }`)은 한 줄로 작성한다.
- 속성이 길어지거나 시각적으로 한 줄이 무거워지면 한 속성 한 줄로 분리한다.
- 예시:
  ```css
  .benefit_box_title_wrap { display: flex; flex-wrap: wrap; gap: 8px; }
  .benefit_box_title_wrap img { width: 30px; height: 30px; }

  .banner_title_wrap {
    display: flex; flex-direction: column; gap: 12px;
  }
  ```

### 클래스 네이밍
- **블록/요소**: `snake_case`
  - 예: `gnb`, `gnb_menu`, `cate_box_product`, `sticky_title_wrap`
- **상태(state)**: `is-` 접두 + 하이픈
  - 예: `is-active`, `is-fading-in`, `is-fading`
- **변형(modifier)**: BEM 스타일 `--` 접미
  - 예: `gnb--compact`
- **ID 셀렉터는 지양**. 스타일링은 클래스 기반.

### 색상
- HEX 우선, 투명도·그래디언트 필요 시 `rgba()` 허용
- CSS Variables(`--color-*`) 도입 금지 — 색상은 직접 적는다
- 현재 팔레트(참고):
  - 검정/딥: `#111`, `#231F20`, `#333`
  - 그레이: `#555`, `#616161`, `#cdcdcd`, `#f0f0f0`
  - 배경: `#F5F4F7`, `#fff`

### 단위
- **px 위주** (`14px`, `120px`)
- 뷰포트 의존이 필요한 경우만 `vw`/`vh`
- 동적 계산은 `calc()` 허용 (예: `calc(100vh - 140px - 80px)`)
- `rem`, `em`은 도입하지 않는다

### 레이아웃
- `display: flex` 만 사용. **`display: grid` 금지**
- `gap`, `justify-content`, `align-items`, `flex-direction` 등 flex 표준 속성 자유롭게 사용
- `flex-grow`, `flex-shrink`, `flex-basis`, `flex: 1`은 작업 후 사용자에게 통보 필요

### 폰트
- `font-family: 'SUIT Variable', sans-serif` 로 통일 (자체 호스팅 woff2)
- 추가 웹폰트(Google Fonts, Pretendard, Noto 등) 도입 시 사용자 승인 필요
- 타이포그래피 유틸 클래스 네이밍: `contents_{type}_{size}`
  - 예: `contents_title_xlarge`, `contents_article_medium`

### 속성 선언 순서
1. display, flex-direction, justify-content, align-items, gap
2. position, inset/top/right/bottom/left, z-index
3. width, height, margin, padding
4. border, border-radius
5. background, color
6. font-family, font-size, font-weight, line-height, letter-spacing, text-align, text-decoration
7. box-shadow, text-shadow, filter, opacity
8. transition, transform, animation
9. other

### 주석
```css
/* ========== MAIN_IMG ========== */   /* 섹션: 대문자 + 등호 */
/* video */                            /* 서브섹션: 소문자 평문 */
/* sticky */
```

### 파일 분리 원칙
- `reset.css`: 기본 reset만 (다른 곳에서 손대지 않음)
- `style.css`: 페이지 공통 (타이포, 버튼, GNB, `@font-face`)
- `{page}.css`: 해당 페이지 전용 섹션 스타일
- `responsive*.css`: 반응형은 모두 이 파일들로. 베이스 CSS에 미디어쿼리 섞지 않기.

---

## 5. 에셋 네이밍 규칙

| 종류              | 패턴                                  | 예시                                       |
| ----------------- | ------------------------------------- | ------------------------------------------ |
| 카테고리 메인     | `category_main_img_{name}.jpg`        | `category_main_img_haircare.jpg`           |
| 카테고리 서브     | `cate_sub_{category}_{type}.jpg`      | `cate_sub_haircare_dryer.jpg`              |
| 제품 이미지       | `product_{name}_{variant}_{nn}.png`   | `product_airwrap_coanda2x_01.png`          |
| 로고              | `logo_{name}{_variant}.svg`           | `logo_dyson_white.svg`, `logo_airwrap_coanda2x.svg` |
| 아이콘            | `icon_{name}_{color}.svg`             | `icon_search_white.svg`, `icon_bluetooth_blue.svg` |
| 기타              | `{name}_img.{ext}`                    | `sticky_img.png`                           |

- 모든 파일명은 **snake_case**
- 색상 변형은 `_white`, `_black`, `_blue` 등 접미사
- 다중 이미지 넘버링은 **두 자리**(`_01`, `_02`, …)

---

## 6. 외부 의존성

현재 의존성:

- **jQuery** (owl-carousel 의존)
- **Owl Carousel 2.3.4** (CSS + JS)
- **SUIT Variable** (자체 호스팅 woff2, weight 100–900)

**추가 라이브러리 도입 시 절차**:
1. 왜 필요한지(직접 구현으로 해결되지 않는 이유) 설명
2. 2020년 전후 한국 로우엔드 환경에서 통용된 대안인지 명시
3. 사용자 승인 후 추가

CDN보다는 자체 호스팅을 기본으로 한다.

---

## 7. 작업 시 체크리스트 (For Claude)

새 코드를 쓰기 전·후로 빠르게 점검:

- [ ] `display: grid`, `:has()`, CSS nesting, container query 등 모던 CSS 사용 안 했나?
- [ ] 클래스명은 `snake_case` ?
- [ ] 들여쓰기 — HTML 4칸 / CSS 2칸 ?
- [ ] 이미지 파일명이 섹션 6 패턴 표에 맞나?
- [ ] 색상은 HEX/rgba 직접 표기 (CSS 변수 도입 X) ?