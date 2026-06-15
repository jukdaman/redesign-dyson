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
- 색상 변형 접미: `_white`, `_black`, `_blue` 등. 단 CSS에서 mask + `currentColor`로 색을 입히는 아이콘은 색상 접미사 없이 단일 파일 (`icon_chevron_right.svg` 등)
- 다중 이미지 넘버링은 **두 자리** (`_01`, `_02`, …)

---

## 이미지 처리 방식

| 이미지 성격 | 처리 |
|------------|------|
| 의미 있는 콘텐츠 (제품 사진, 로고 등) | `<img>` + 구체적 `alt` |
| 장식 (배경, 텍스처, hover 연출) | CSS `background` 또는 `<img alt="" aria-hidden="true">` |
| 슬라이드별로 바뀌는 배경 | **제품별 modifier 클래스**로 CSS에 정의 (`.banner_02_slide--{제품}`) — 배경 구조가 슬라이드마다 다르면(그래디언트/다중 레이어) 커스텀 프로퍼티보다 클래스가 명확 |

- 같은 이미지 URL을 여러 곳에 중복 기재하지 않는다 — 파생 장식(블러 배경 등)은 JS가 콘텐츠 `<img>`의 src를 읽어 복사.

---

## 로딩 성능

- 폴드 아래 `<img>`: `loading="lazy"` `decoding="async"` 기본. JS로 주입하는 이미지(`data.js` 제품 카드)도 동일하게 속성 부여
- 첫 화면 핵심 이미지(LCP 후보)는 lazy 금지
- 자동재생 `<video>`: `muted` `playsinline` 필수. 폴드 아래 비디오는 `preload="none"` 또는 `metadata` 검토
