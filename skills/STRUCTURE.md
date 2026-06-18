# STRUCTURE — 파일 구조 + 신규 파일 분기

새 페이지·새 CSS·새 JS·새 이미지를 추가할 때 어디에 둘지 결정.

---

## 전체 구조

```
redesign-dyson/
├── index.html
├── CLAUDE.md                    # 라우터 (항상 로드)
├── skills/
│   ├── STYLE.md                 # HTML/CSS 컨벤션
│   ├── COMPONENTS.md            # 공용 컴포넌트 카탈로그
│   ├── TYPOGRAPHY.md            # 폰트·타이포 유틸
│   ├── ASSETS.md                # 에셋 네이밍
│   ├── STRUCTURE.md             # 이 문서
│   ├── DEPENDENCIES.md          # 외부 의존성
│   ├── LEARNED.md               # 학습 루프 대장
│   ├── CONTEXT.md               # 주요 시행착오
│   └── REFACTOR_CONCEPTS.md     # 모던 CSS/JS 개념 입문서 (사용자 학습용)
├── css/
│   ├── reset.css                # 최소 리셋 (수정은 R5 등 승인된 변경만)
│   ├── style.css                # 공통 (@font-face, 타이포 유틸, 공용 컴포넌트, .ph, GNB, footer)
│   ├── index.css                # index 전용
│   ├── responsive.css           # 공통 반응형 (미착수)
│   ├── responsive_index.css     # index 반응형 (max-height 보정만 존재)
│   └── swiper-bundle.min.css
├── js/
│   ├── swiper-bundle.min.js
│   ├── category.data.js         # 카테고리 세그먼트 콘텐츠 데이터
│   ├── category.js              # 카테고리 세그먼트 렌더 (탭 전환 + 제품/서브 슬롯)
│   ├── carousel.data.js         # carousel 컴포넌트 슬라이드 정의
│   ├── carousel.js              # carousel 컴포넌트 렌더 (data-slides → Swiper)
│   ├── showcase.data.js         # showcase 이벤트 정의 (영상·썸네일·텍스트)
│   ├── showcase.js              # showcase 컴포넌트 렌더 + 5슬롯 무한 슬라이드
│   ├── catalog.data.js          # 전체 제품 카탈로그 (단일 출처, 66개)
│   ├── catalog.js               # 카탈로그 접근 레이어 (Catalog.get / image)
│   ├── bestseller.data.js       # bestseller 제품 슬롯 정의 (번호 key)
│   ├── bestseller.js            # bestseller 컴포넌트 렌더 (data-slides → 4열 그리드)
│   ├── support.data.js          # support 바로가기 항목 정의 (고정 7개 배열)
│   ├── support.js               # support 컴포넌트 렌더 (배열 전체 렌더)
│   ├── index.js                 # 인덱스 페이지 자체 동작 (GNB, IIFE)
│   └── responsive.js            # 반응형 동작 (미구현)
├── fonts/
│   └── SUIT-Variable.woff2
├── images/                      # 모든 이미지/SVG/로고 평면 구조
├── videos/
├── captures/                    # 리팩토링 기준 스크린샷 (배포 X, .gitignore)
├── designs/                     # Figma 원본 디자인 캡쳐 (작업 참조용 / 배포 X)
└── skeleton/                    # 사용자 구조도 캡쳐 (작업 입력 / 배포 X)
```

---

## 신규 파일 분기

| 상황                | 위치 / 방법 |
|---------------------|-------------|
| 새 페이지 CSS       | `css/{page}.css` |
| 새 페이지 반응형    | `css/responsive_{page}.css` |
| 새 페이지 JS        | `js/{page}.js` — 페이지 단위 분리. 정적 데이터는 `data.js`에 추가 |
| 새 이미지           | `images/` 평면 — 하위 폴더 만들지 않음 |
| 새 `@font-face`     | **무조건** `style.css` 상단에 추가 (페이지 CSS에 분산 금지) |
| 새 미디어쿼리       | `responsive*.css`로만 — 베이스 CSS에 섞지 않음 (`@container` 도입 시 재논의) |
| 공용 컴포넌트 스타일 | `style.css` + [COMPONENTS.md](COMPONENTS.md) 등재 |

---

## 데이터 주도 컴포넌트

재사용 캐러셀처럼 슬라이드를 자주 추가·제거·재배치하는 구조는 **"데이터 + 렌더" 두 파일**로 나눈다:

- `{comp}.data.js` — 슬라이드/항목을 **이름표(key)로 정의** (전역 상수, data.js 와 같은 클래식 스크립트 방식)
- `{comp}.js` — IIFE. `.{comp}[data-slides]` 요소를 찾아 데이터를 읽어 **렌더 + 라이브러리 초기화**
- HTML 은 `<section class="{comp}" data-slides="a,b,c">` 로 **무엇을 어떤 순서로** 쓸지만 선언

```html
<!-- index: 3장 -->     <section class="carousel" data-slides="supersonic,amino,omega"></section>
<!-- 서브: 다른 구성 --> <section class="carousel" data-slides="chitosan,supersonic"></section>
```

- 같은 페이지에 여러 인스턴스를 둬도 각자 독립 동작 (nav/pagination 은 인스턴스 스코프)
- 배경·subject 이미지 등 에셋은 CSS modifier(`.carousel_slide--{key}`)에 두고, 데이터는 텍스트·로고·버튼 등 콘텐츠를 담당 — 에셋과 콘텐츠의 역할 분리
- **트레이드오프**: 슬라이드 콘텐츠가 JS 렌더라 초기 HTML 소스엔 없다(SEO·no-JS 약화). 포트폴리오·소규모엔 수용 가능하며, showcase 가 이미 같은 성격. `file://` 가 아닌 HTTP 에서 동작(클래식 스크립트라 file:// 도 가능하나 로컬 서버 권장).
- 현재 적용: **carousel**, **showcase**, **bestseller**(carousel형 — `data-slides` 가변, 슬라이더 아닌 4열 그리드), **support**(showcase형 — 고정 배열 전체 렌더). 단 showcase 는 `data-slides` 가변 개수가 아니라 항목 3개 고정(썸네일 5슬롯 무한 슬라이드 알고리즘 제약) — 데이터/렌더 분리만 동일하고 개수 가변화는 미적용. 자세한 건 [showcase.js](../js/showcase.js) 헤더 주석 참조.
- **네이밍 메모**: `support`의 "아이콘 + 라벨 세로 링크 그리드" 레이아웃은 고객지원 외 섹션에서도 재사용 가능성이 있다. **두 번째 사용처가 생기면**(rule of three) `icon_nav`/`shortcut_grid` 등 범용 이름으로 승격 — 지금은 미리 추상화하지 않는다.

---

## 로컬 개발 환경

**HTTP 서버에서 확인한다** — `file://`로 열면 fetch·일부 리소스 로딩이 CORS로 차단될 수 있다.

```bash
python3 -m http.server 8000   # 프로젝트 루트에서
```
