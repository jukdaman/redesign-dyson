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
│   └── REFACTOR.md              # 모던 전환 로드맵 (한시 — 완료 시 폐기)
├── css/
│   ├── reset.css                # 최소 리셋 (수정은 R5 등 승인된 변경만)
│   ├── style.css                # 공통 (@font-face, 타이포 유틸, 공용 컴포넌트, GNB)
│   ├── index.css                # index 전용
│   ├── responsive.css           # 공통 반응형 (미착수)
│   ├── responsive_index.css     # index 반응형 (max-height 보정만 존재)
│   └── swiper-bundle.min.css
├── js/
│   ├── swiper-bundle.min.js
│   ├── data.js                  # 정적 데이터 (카테고리·제품)
│   ├── main.js                  # 페이지 로직 (IIFE)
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

## 로컬 개발 환경

**HTTP 서버에서 확인한다** — `file://`로 열면 fetch·일부 리소스 로딩이 CORS로 차단될 수 있다.

```bash
python3 -m http.server 8000   # 프로젝트 루트에서
```
