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
| 아이콘            | `icon_{name}[_{color}].svg`           | `icon_search_white.svg`, `icon_chevron_more_black.svg` |
| 기타              | `{name}_img.{ext}`                    | `sticky_img.png` |

---

## 공통 규칙

- 모든 파일명 `snake_case`
- 색상 변형 접미: `_white`, `_black`, `_blue` 등
- 다중 이미지 넘버링은 **두 자리** (`_01`, `_02`, …)
