# STRUCTURE — 파일 구조 + 신규 파일 분기

새 페이지·새 CSS·새 JS·새 이미지를 추가할 때 어디에 둘지 결정.

---

## 전체 구조

```
redesign-dyson/
├── index.html
├── CLAUDE.md                    # 라우터 (항상 로드)
├── skills/
│   ├── STYLE.md
│   ├── TYPOGRAPHY.md
│   ├── ASSETS.md
│   ├── STRUCTURE.md             # 이 문서
│   └── DEPENDENCIES.md
├── css/
│   ├── reset.css                # 손대지 않음
│   ├── style.css                # 공통 (@font-face, 타이포 유틸, 버튼, GNB, .container, .chevron)
│   ├── index.css                # index 전용
│   ├── responsive.css           # 공통 반응형 (빈 파일)
│   ├── responsive_index.css     # index 반응형 (빈 파일)
│   ├── owl.carousel.min.css
│   └── owl.theme.default.min.css
├── js/
│   ├── jquery.min.js
│   ├── owl.carousel.js
│   ├── data.js                  # 정적 데이터
│   ├── main.js                  # 페이지 로직 (IIFE)
│   └── responsive.js            # 반응형 동작 (미구현)
├── fonts/
│   └── SUIT-Variable.woff2
├── images/                      # 모든 이미지/SVG/로고 평면 구조
├── designs/                     # Figma 원본 디자인 캡쳐 (작업 참조용 / 배포 X)
├── skeleton/                    # 사용자 구조도 캡쳐 (작업 입력 / 배포 X)
└── videos/
```

---

## 신규 파일 분기

| 상황                | 위치 / 방법 |
|---------------------|-------------|
| 새 페이지 CSS       | `css/{page}.css` |
| 새 페이지 반응형    | `css/responsive_{page}.css` |
| 새 페이지 JS        | 분리 방식 사용자 확인 (`js/{page}.js` vs 기능별 분리) |
| 새 이미지           | `images/` 평면 — 하위 폴더 만들지 않음 |
| 새 `@font-face`     | **무조건** `style.css` 상단에 추가 (페이지 CSS에 분산 금지) |
| 새 미디어쿼리       | `responsive*.css`로만 — 베이스 CSS에 섞지 않음 |
