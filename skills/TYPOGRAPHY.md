# TYPOGRAPHY — 폰트 + 타이포 유틸

폰트 변경, 새 웹폰트 추가, 타이포 유틸 클래스 작업 시 적용. 일반 CSS 컨벤션은 [STYLE.md](STYLE.md), 새 라이브러리/CDN 도입 절차는 [DEPENDENCIES.md](DEPENDENCIES.md).

---

## 본문

- 기본: `'SUIT Variable', sans-serif`
- 자체 호스팅 woff2 (`fonts/SUIT-Variable.woff2`), weight 100–900

---

## 호스팅 정책

- **SUIT Variable만 자체 호스팅** — CDN 전환 시 사용자 승인
- **신규 웹폰트 (Google Fonts, Pretendard, Noto 등) → 사용자 승인 필요**

---

## `@font-face` 선언 위치

- **무조건 `style.css` 상단에 모음**
- 페이지별 CSS에 분산 금지
- 새 자체 호스팅 폰트 추가 시 `style.css`에 선언

---

## 타이포 유틸 클래스 네이밍

패턴: `contents_{type}_{size}`

| 슬롯   | 값 |
|--------|-----|
| `type` | `title`, `article` 등 |
| `size` | `xxlarge`, `xlarge`, `large`, `medium`, `small`, `xsmall` |

예: `.contents_title_xlarge`, `.contents_article_medium`, `.contents_article_small`

**새 유틸을 만들기 전 기존 `contents_{type}_{size}` 조합부터 확인.**

---

## 단위

- font-size는 **`rem` 기본** (16px = 1rem, STYLE.md 단위 절). R2(rem 전환, [REFACTOR.md](REFACTOR.md)) 완료 시 아래 목록을 rem 값으로 갱신한다.
- letter-spacing·line-height는 font-size 연동이 자연스러우면 `em`/`%` 허용.
- 유동 타이포(`clamp()`)는 반응형 단계에서 제안 게이트 경유 도입 검토.

---

## 현재 유틸 클래스 목록

```css
/* title */
.contents_title_xxlarge  { font-size: 48px; font-weight: 700; }
.contents_title_xlarge   { font-size: 36px; font-weight: 700; letter-spacing: -1.5px; }
.contents_title_large    { font-size: 24px; font-weight: 700; letter-spacing: -1px; }
.contents_title_medium   { font-size: 18px; font-weight: 600; letter-spacing: -0.5px; }
.contents_title_small    { font-size: 16px; font-weight: 600; letter-spacing: -0.5px; }
.contents_title_xsmall   { font-size: 14px; font-weight: 600; letter-spacing: -0.5px; }

/* article */
.contents_article_large  { font-size: 20px; font-weight: 400; letter-spacing: -0.5px; line-height: 140%; }
.contents_article_medium { font-size: 16px; font-weight: 400; letter-spacing: -0.5px; line-height: 140%; }
.contents_article_small  { font-size: 14px; font-weight: 200; letter-spacing: -0.4px; line-height: 140%; }
```

유틸 클래스 값을 수정하거나 새 클래스를 추가한 경우 이 목록도 함께 업데이트.
