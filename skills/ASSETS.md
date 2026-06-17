# ASSETS — 에셋 네이밍

이미지·아이콘·로고 파일을 추가/이동/리네임할 때 적용.

---

## 위치

- 모든 에셋은 `images/`에 **평면 구조** — 하위 폴더 만들지 않음

---

## 네이밍 표

| 종류              | 패턴                                  | 예시 |
|-------------------|---------------------------------------|------|
| 카테고리 메인     | `category_main_img_{name}.jpg`        | `category_main_img_haircare.jpg` |
| 카테고리 서브     | `cate_sub_{category}_{type}.jpg`      | `cate_sub_haircare_dryer.jpg` |
| 제품 이미지       | `product_{name}_{variant}_{nn}.png`   | `product_airwrap_coanda2x_01.png` |
| 제품 로고         | `logo_{name}[_{variant}].svg`         | `logo_airwrap_coanda2x.svg`, `logo_dyson_white.svg` |
| 아이콘            | `icon_{name}[_{color}].svg`           | `icon_search_white.svg`, `icon_chevron_right.svg` |
| 기타              | `{name}_img.{ext}`                    | `sticky_img.png` |

---

## 공통 규칙

- 모든 파일명 `snake_case`
- 색상 변형 접미: `_white`, `_black`, `_blue` 등 — **고정색(브랜드색·다색) 아이콘에만**. CSS에서 mask + `currentColor`로 칠하는 아이콘은 접미사 없는 단일 파일(`icon_chevron_right.svg`, `icon_link.svg`)이며, **소스 색값은 `#000`으로 통일**([COMPONENTS.md](COMPONENTS.md) mask 규칙)
- 다중 이미지 넘버링은 **두 자리** (`_01`, `_02`, …)

---

## 미입고 에셋 (placeholder)

에셋이 아직 없을 때는 **임의로 파일명을 짓지 않는다.** 대신 `.ph` 색상 박스([COMPONENTS.md](COMPONENTS.md))로 자리·크기만 표시하고, 박스 안에 **숫자 식별자**(섹션별 01~)를 넣는다.

- `<img src="...">`로 가짜 경로를 참조하지 않는다 (404 방지)
- 입고 시 교체: 사진형(제품·배지) → `<img>` + 위 네이밍 규칙, 단색 아이콘 → mask + `currentColor`(`icon_{name}.svg`, 무접미)
- 현재 미입고: bestseller 제품 이미지(01~04). support 아이콘·footer 국기·외부링크·인증배지는 입고 완료 → 교체됨

---

## 이미지 처리 방식

| 이미지 성격 | 처리 |
|------------|------|
| 의미 있는 콘텐츠 (제품 사진, 로고 등) | `<img>` + 구체적 `alt` |
| 장식 (배경, 텍스처, hover 연출) | CSS `background` 또는 `<img alt="" aria-hidden="true">` |
| 슬라이드별로 바뀌는 배경 | **제품별 modifier 클래스**로 CSS에 정의 (`.carousel_slide--{제품}`) — 배경 구조가 슬라이드마다 다르면(그래디언트/다중 레이어) 커스텀 프로퍼티보다 클래스가 명확 |

- 같은 이미지 URL을 여러 곳에 중복 기재하지 않는다 — 파생 장식(블러 배경 등)은 JS가 콘텐츠 `<img>`의 src를 읽어 복사.

---

## 로딩 성능

- 폴드 아래 `<img>`: `loading="lazy"` `decoding="async"` 기본. JS로 주입하는 이미지(`data.js` 제품 카드)도 동일하게 속성 부여
- 첫 화면 핵심 이미지(LCP 후보)는 lazy 금지
- 자동재생 `<video>`: `muted` `playsinline` 필수. 폴드 아래 비디오는 `preload="none"` 또는 `metadata` 검토
