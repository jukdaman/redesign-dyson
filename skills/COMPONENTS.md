# COMPONENTS — 공용 컴포넌트 카탈로그

`style.css`에 정의된 공용 컴포넌트의 사용법. **새 공용 컴포넌트를 만들면 여기 등재한다.** 일반 컨벤션은 [STYLE.md](STYLE.md).

---

## container

```css
.container { width: 100%; max-width: 1440px; margin: 0 auto; padding: 0 20px; }
```

섹션 내부 콘텐츠 폭 표준. 풀블리드 배경 + 중앙 정렬 콘텐츠 구조에서 콘텐츠 쪽에 붙인다.

---

## btn

| 클래스        | 용도 |
|---------------|------|
| `.btn`        | 알약형 기본 버튼 — 검정 배경, hover 시 반전 |
| `.btn--light` | 밝은 변형 — 흰 배경, 어두운 배경 위에서 사용 |
| `.btn_text`   | 텍스트만 있는 버튼/링크 (배경 없음) |

- 버튼 텍스트+레이아웃은 btn 클래스 하나로 관리 — 타이포 유틸을 따로 얹지 않는다.
- `<a>`에 직접 붙인다 (a>div 중첩 금지 — STYLE.md).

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

### 사용처 패턴

```html
<a href="#" class="contents_title_xsmall">더 알아보기<span class="chevron"></span></a>
```

```css
.benefit_box_article_wrap .contents_title_xsmall .chevron { width: 10px; height: 10px; }
.benefit_box_article_wrap .contents_title_xsmall:hover .chevron { transform: translateX(4px); }
```

---

## mask 아이콘 SVG 작성 규칙

chevron뿐 아니라 mask로 색을 입히는 모든 아이콘 SVG에 적용:

- viewBox는 **정사각형** (회전·반전 modifier 추가 가능성 + 사용처 자유도)
- 선 모양은 `<path>` + `stroke` + `stroke-linecap="round"` + `stroke-linejoin="round"` — fill 다각형으로 외곽을 그리지 않는다 (좌표 폭증)
- 소스 색값은 `#000`으로 통일 (`fill="none"` + `stroke="#000"`, fill형이면 `fill="#000"`). mask는 alpha만 쓰므로 색값 자체는 렌더에 무관하나, **변형 전제 아이콘들이 동일한 표준값**을 갖게 한다. 실제 색은 CSS `currentColor`가 입힘 → 색상 접미사 파일 분기 불필요
- 회전된 방향 만들 때 `<g transform="rotate(...)">` 래퍼보다 path 좌표를 직접 회전한 값으로 쓰는 게 깔끔 (꼭짓점 3개뿐)

### mask url 주입 — 정적 vs 동적

- **정적**(아이콘 고정): CSS에 직접 `mask: url('../images/icon_x.svg') ...` (chevron, footer_ext)
- **동적**(아이콘이 데이터에서 옴): `mask-image`를 **JS가 인라인 주입**, repeat/size/position만 CSS에 둔다 (support_icon)
  - ⚠️ 경로를 커스텀 프로퍼티(`--icon`)에 담아 하위 폴더 CSS(`css/index.css`)에서 쓰면, `url()`이 인라인 선언이 아니라 **그 CSS 파일 기준**으로 해석돼 깨진다 (`css/images/...` → 404). 동적 mask url은 반드시 인라인 `mask-image`로.

---

## banner_contents — 배너 텍스트 블록 변형 체계

영상/이미지 배너 위 텍스트 블록(`showcase`, `carousel` 공용). base는 좌측 정렬 세로 스택 (logo_product → title → article → lower_wrap → btn_wrap).

### 변형 (조합 가능)

| 클래스                              | 축       | 효과 |
|-------------------------------------|----------|------|
| `.banner_contents--light`           | 텍스트 색 | 흰색 계열 (어두운 배경용) |
| `.banner_contents--dark`            | 텍스트 색 | 잉크색 `#231F20` (밝은 배경용) |
| `.banner_contents--supersonic-travel` | 텍스트 색 | 제품 전용 팔레트 (핑크 계열) |
| `.banner_contents--shadow-dark`     | 그림자    | 어두운 text-shadow/drop-shadow (밝고 복잡한 배경 위 가독성) |
| `.banner_contents--shadow-light`    | 그림자    | 밝은 글로우 (어두운 배경 위) |

- 색 축 1개 + 그림자 축 1개를 조합해 쓴다. 예: `banner_contents banner_contents--light banner_contents--shadow-dark`
- 색·그림자 전환은 0.5s transition이 base에 걸려 있어 슬라이드 전환 시 부드럽게 변한다 (showcase에서 `js/showcase.js`가 슬라이드마다 변형 클래스를 교체하는 패턴).
- 새 제품 전용 팔레트가 필요하면 `--{제품명}` 변형을 추가하고 이 표에 등재.

### showcase scrim (배경 가독성 오버레이)

`.showcase::after`가 그래디언트 오버레이 슬롯(`style.css`). 변형으로 방향·명암 지정 (showcase 전용 — carousel은 미사용):

| 클래스                       | 효과 |
|------------------------------|------|
| `.showcase--scrim-dark`  | 좌→우 어두운 그래디언트 (좌측 텍스트 가독) |
| `.showcase--scrim-light` | 좌→우 밝은 그래디언트 |

---

## overlay_click

```css
.overlay_click { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; }
```

카드 전체를 클릭 영역으로 만드는 투명 `<a>` 오버레이. 카드 내부에 별도 링크가 있으면 그쪽 z-index를 더 높게.

---

## ph — 임시 에셋 placeholder

미입고 에셋의 **자리·크기를 표시**하는 색상 박스. 박스 안 숫자 = 교체할 에셋 식별자(섹션별 01~). 실제 에셋 입고 시 `<img>`/mask 아이콘으로 교체한다. 자세한 정책은 [ASSETS.md](ASSETS.md).

```html
<span class="ph" aria-hidden="true" style="--ph: #c0392b">01</span>
```

- `style.css`에 base(`.ph`) — 색은 `--ph`(인라인 주입, 기본 회색), 크기는 사용처에서 지정
- 항상 `aria-hidden="true"` (placeholder 숫자가 스크린리더에 읽히지 않도록)
- 현재 사용처: `bestseller_ph`(index.css) — bestseller 제품 이미지만 미입고. support·footer 아이콘/배지는 입고 완료되어 `.ph` 해제됨(support=mask, footer 국기·배지=`<img>`, 외부링크=mask)

---

## section_title_wrap

섹션 제목 + 부제 중앙 정렬 묶음. 제목은 헤딩 태그(h2) + 타이포 유틸, 부제는 `.contents_article_large` (자동으로 연한 색 적용).

---

## GNB (공통 영역)

- `.gnb` 고정 헤더. 스크롤 또는 낮은 뷰포트(높이 768px 미만)에서 `.gnb--compact` 토글 (`js/main.js`)
- 일반 높이 140px / compact 108px — `index.css`·`responsive_index.css`·`main.js`가 공유하는 연동 값. CSS 쪽은 토큰 `--gnb-h`·`--gnb-h-compact`(style.css `:root`), `main.js`의 `COMPACT_VIEWPORT_HEIGHT=768`과 주석으로 상호 연결됨

---

## footer (공통 영역)

- `.footer` 다크 배경 전역 푸터(`style.css`). 정적 HTML — 정책 링크 + 국가선택 / 외부링크 nav / 인증 배지 / 기업 정보 블록.
- 다크 색은 `:root` 토큰 `--footer-bg`·`--footer-text`·`--footer-muted`·`--footer-line`.
- 콘텐츠 폭은 `.container`. 국가선택 드롭다운은 미구현(GNB 드롭다운과 동일 보류) → placeholder 링크.
- 인증 배지(`footer_badge`)·국기(`footer_flag`)는 `<img>`, 외부링크 아이콘(`footer_ext`)은 mask(`icon_link.svg`). 국기는 다색이라 currentColor 불가 → `<img>` 유지.
