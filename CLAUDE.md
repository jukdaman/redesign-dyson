# redesign-dyson 프로젝트 지침

다이슨 공식 사이트 리디자인 클론 코딩 프로젝트. 이 문서는 코드 작성 시 따라야 할 컨벤션과 제약을 정리한다. **모든 작업은 이 문서를 우선해서 따른다.**

현재 범위는 **데스크탑 전용**이다. 모바일 반응형은 추후 작업이며, 이 문서에서는 다루지 않는다(`responsive*.css`, `responsive.js`는 비어 있는 상태로 유지).

---

## 1. 핵심 원칙 (Core Principles)

이 프로젝트는 의도적으로 모던 프론트엔드 기술을 자제하고 기초 문법으로 구현한다. 아래 4가지는 협상 불가.

1. **CSS 기초 문법 우선** — flex까지만 사용. 다음은 **사용 금지**:
   - `display: grid`, `subgrid`
   - container query (`@container`)
   - `:has()`, CSS nesting
   - `@layer`, `@scope`
   - 허용: `flex`, `position`, `transition`, `transform`, `::before`/`::after`, `calc()`, 단순 미디어쿼리

2. **JS 최소화** — 바닐라 JavaScript + IIFE만 사용. 프레임워크(React, Vue, Svelte 등) 금지. DOM 조작은 꼭 필요한 곳에만.

3. **플러그인 정책** — `owl-carousel`만 허용. 추가 라이브러리가 불가피하다고 판단되면 **반드시 사용자에게 먼저 제안**한다. 제안 시 기준:
   - 2020년 전후 한국 로우엔드 프론트엔드 환경에서 흔하게 통용된 것일 것
   - 후보 예시: jQuery 플러그인 계열(Slick, Magnific Popup, lightbox2), Swiper(구버전), AOS, lazysizes, fullPage.js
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

- HTML5 DOCTYPE, `lang="ko"`, `<meta charset="UTF-8">`, viewport 메타 필수
- **들여쓰기: 스페이스 4칸** (CSS와 다름에 주의)
- 속성 순서: `href`/`src` → `class` → `alt`/`type` → `data-*` → `style`
- 시맨틱 태그 적극 사용: `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`
- 섹션 주석 형식 (전부 대문자):
  ```html
  <!-- ========== GNB ========== -->
  <!-- ========== MAIN_IMG ========== -->
  ```
- **로드 순서**: 외부 라이브러리 → 프로젝트 CSS → 프로젝트 JS
- **CSS 로드 순서**: `reset.css` → `style.css` → `{page}.css` → `responsive.css` → `responsive_{page}.css`
- 프로젝트 JS는 `<script defer src="...">` 로 로드
- 이미지 `alt`:
  - 의미 있는 콘텐츠: 한국어로 명확히 (`alt="검색"`, `alt="블루투스"`)
  - 장식용 이미지: `alt=""` (속성 자체는 반드시 존재)

---

## 4. CSS 컨벤션

### 들여쓰기 & 포매팅
- **스페이스 2칸** (HTML과 다르다)
- 한 줄에 여러 속성을 묶는 기존 패턴(예: `margin-bottom: 150px; padding-top: 140px;`)은 그대로 유지 가능. 단, 새 코드 작성 시 가독성을 우선해 한 속성 한 줄을 기본으로 한다.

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
  - 강조: `rgba(253, 209, 181, 1)`(피치), `rgba(201, 254, 245, 1)`(민트)

### 단위
- **px 위주** (`14px`, `120px`)
- 뷰포트 의존이 필요한 경우만 `vw`/`vh`
- 동적 계산은 `calc()` 허용 (예: `calc(100vh - 140px - 80px)`)
- `rem`, `em`은 도입하지 않는다

### 레이아웃
- `display: flex` 만 사용. **`display: grid` 금지**
- `gap`, `justify-content`, `align-items`, `flex-direction` 등 flex 표준 속성 자유롭게 사용

### 폰트
- `font-family: 'SUIT Variable', sans-serif` 로 통일 (자체 호스팅 woff2)
- 추가 웹폰트(Google Fonts, Pretendard, Noto 등) 도입 시 사용자 승인 필요
- 타이포그래피 유틸 클래스 네이밍: `contents_{type}_{size}`
  - 예: `contents_title_xlarge`, `contents_article_medium`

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

## 5. JavaScript 컨벤션

- **바닐라 JS만 사용**. jQuery는 owl-carousel 의존성으로만 로드되어 있을 뿐, 신규 코드에서 `$(...)` 호출 금지.
- 파일 최상단 **IIFE로 스코프 분리**:
  ```js
  (function () {
    // ...
  })();
  ```
- 네이밍은 **camelCase** (변수, 함수, 객체 키 모두)
- 선언은 `const` 우선, 재할당이 필요한 곳만 `let`. **`var` 금지**.
- 데이터는 객체 리터럴에 모아 관리. `main.js`의 `categoryData` 패턴을 따른다:
  ```js
  const categoryData = {
    vacuum: {
      title: '청소기',
      mainImage: 'images/category_main_img_vacuum.jpg',
      products: [ /* ... */ ],
      subCategories: [ /* ... */ ],
    },
    // ...
  };
  ```
- DOM 쿼리: `document.querySelector` / `querySelectorAll`
- 이벤트: `addEventListener`
- 동적 렌더링: `innerHTML` + 템플릿 리터럴 (현재 패턴 그대로). 사용자 입력이 들어오는 경로가 생기면 이때 다시 검토.

---

## 6. 에셋 네이밍 규칙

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

## 7. 외부 의존성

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

## 8. 작업 시 체크리스트 (For Claude)

새 코드를 쓰기 전·후로 빠르게 점검:

- [ ] `display: grid`, `:has()`, CSS nesting, container query 등 모던 CSS 사용 안 했나?
- [ ] `owl-carousel` 외의 새 라이브러리 추가 안 했나? (필요하면 먼저 사용자 승인)
- [ ] 클래스명은 `snake_case`, 상태는 `is-*`, 변형은 `--variant` ?
- [ ] 들여쓰기 — HTML 4칸 / CSS 2칸 ?
- [ ] CSS 로드 순서 — reset → style → {page} → responsive → responsive_{page} ?
- [ ] 이미지 파일명이 섹션 6 패턴 표에 맞나?
- [ ] 모든 `<img>`에 `alt` 속성이 있나? (장식용은 빈 문자열이라도)
- [ ] 신규 코드에서 jQuery(`$()`) 호출하지 않았나?
- [ ] `var` 안 쓰고 `const`/`let`만 썼나?
- [ ] 색상은 HEX/rgba 직접 표기 (CSS 변수 도입 X) ?
- [ ] JS 새 파일은 IIFE로 감쌌나?
