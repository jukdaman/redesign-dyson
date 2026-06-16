# CONTEXT — 주요 시행착오 기록

이 프로젝트(및 자매 프로젝트 urbanbrand)에서 겪은 major 시행착오. 같은 실수 반복 방지용.

---

## 1. HTML 속성값에 곡선따옴표 혼입 (urbanbrand에서 2회 재발)

**증상**: 이미지 404. DevTools URL에 `%E2%80%9D` 인코딩 포함.

**원인**: Write 도구로 대량 HTML 블록 작성 시 속성 따옴표가 직선(`"`) 대신 곡선(U+201C/201D)으로 출력되는 패턴. HTML 속성은 곡선따옴표를 인식하지 못해 경로에 따옴표 문자가 그대로 포함됨. md 문서 작성에서도 동일하게 발생 가능.

**검토 필수**: HTML/md 파일에 대량 텍스트를 Write/Edit으로 추가한 직후, 아래 명령으로 잔여 여부를 확인한다.
```
python3 -c "
with open('file.html','rb') as f: c=f.read()
print(c.count(b'\xe2\x80\x9c')+c.count(b'\xe2\x80\x9d'))
"
```

**치환 명령**: `python3 -c "import pathlib; p=pathlib.Path('file.html'); p.write_bytes(p.read_bytes().replace(b'\xe2\x80\x9c', b'\"').replace(b'\xe2\x80\x9d', b'\"'))"`

(한국어 본문 인용부호로 곡선따옴표를 의도적으로 쓴 경우는 제외하고 판단.)

---

## 2. banner_01 segment 리셋 깜빡임 방지 메커니즘 (dyson)

**맥락**: banner_01 무한 슬롯 전환 시 트랙을 순간 리셋하는데, 이때 play/pause 아이콘·썸네일이 깜빡임.

**해법** (`js/main.js` slide() + `css/index.css` BANNER_01 하단):
- setTimeout 안에서 transition을 끊고(`no-icon-trans`) 상태를 순간 리셋한 뒤 **double rAF**(requestAnimationFrame 2중 중첩)로 transition 복구
- `no-icon-trans` / `is-animating` 클래스가 그 사이를 잇는 연결고리 — 건드리지 말 것
- `is-animating` 중 hover 차단의 thumb opacity는 **기본 thumb opacity(현재 0.3)와 반드시 같아야 한다** — 다르면 reset 종료 시 중간값이 끼어 두 번 깜빡인다

---

## 3. JS rAF 애니메이션·루프 원칙 (urbanbrand에서 이식)

- 연속적으로 transform/opacity만 바꾸는 요소는 `will-change: transform`으로 레이어를 승격해 컴포지터에 묶는다 (리페인트 회피).
- 같은 클럭으로 도는 다중 애니메이션은 rAF 루프를 하나로 합쳐 콜백 오버헤드를 줄인다. 같은 대상을 구동하는 루프·ticker는 하나만.
- rAF는 백그라운드 탭·저전력 모드에서 호출 빈도가 강제로 낮아진다 — 타이밍 기반 로직은 `dt` 클램프로 점프를 막되, throttle 중 속도 저하 트레이드오프를 인지한다.

---

## 4. 플러그인 transform 충돌 (urbanbrand에서 이식)

Swiper 등 플러그인이 인라인 `transform`을 제어하는 노드(`swiper-wrapper`, `swiper-slide`)에는:
- 퍼센트 기반 translate를 직접 걸지 않는다
- 스크롤 애니메이션 라이브러리의 transform 효과를 붙이지 않는다 (opacity만 쓰는 효과는 가능)

---

## 5. 값 기반 전역 치환의 토큰화 함정 (R1)

`28px` → `var(--gap-card)` 전역 치환 때, 의미가 다른 `cate_box_main_title`의 `font-size: 28px`까지 같이 묶였다. 값이 동일(28px)해 픽셀 diff로는 안 잡혔고, 개명 작업 중 육안으로 발견해 `1.75rem`으로 수정. **교훈**: 토큰화는 "값"이 아니라 "역할"로 한다 — 같은 숫자라도 gap·radius·font-size는 다른 토큰이며 섞으면 안 된다. 값 기반 전역 치환 후엔 각 매치가 의미상 맞는지 반드시 눈으로 확인 (픽셀 검증은 값이 같으면 못 잡음).

---

## 비문제 판정 (재지적 금지)

- `--swiper-navigation-color` 등 Swiper 테마 변수 — 라이브러리 자체 API
- `favicon.ico` 404 (콘솔) — 브라우저 자동 요청, 페이지가 참조하는 리소스 아님. 무해 (favicon 추가는 Footer/마무리 때 선택)
- **레이아웃 모드 변경 시 멀리 있는 텍스트의 서브픽셀 AA 차이** — R3에서 benefit을 flex→grid로 바꾸자 banner_02 텍스트 글자에 ~2200px diff 발생. 그러나 geometry(getBoundingClientRect)는 6자리까지 동일, 육안 동일. Chrome이 grid 포매팅 컨텍스트 도입에 따라 다른 요소 텍스트의 안티앨리어싱(LCD↔grayscale)을 다르게 결정하는 렌더링 특성. 시각 회귀 아님 — 픽셀 diff가 텍스트 AA에만 국한되고 geometry 동일이면 재지적 불필요
- (이후 사용자 확정 판정을 여기에 누적)

---

## 미결 백로그 (착수 전 사용자 확인)

- Footer 미구현
- 반응형 미착수 (`responsive.css` 비어 있음, `responsive_index.css`는 max-height 보정만)
- GNB 드롭다운 메뉴·검색 미구현
- 추가 페이지 없음 (index만)
- 링크 destination: 위 로고/제품 링크들은 모두 `href="#"` placeholder. img alt 는 data 레이어(`CATEGORY_DATA.products[].logoAlt`, `SHOWCASE_EVENTS[].logoAlt`)에서 공급돼 접근명은 있으나, 실제 제품 상세 URL 연결은 미착수.
- favicon 미추가 (R5 콘솔의 favicon 404 무해, [위] 비문제 참고)
- `cate_sub` 서브카테고리 카드(`createSubCategoryBox`, main.js)는 아직 인라인 `style="background-image:url(...)"` 사용. R6 에서 carousel 인라인 배경은 제거했으나 여기는 남음 — 커스텀 프로퍼티(`--sub-bg`) 주입 방식으로 통일 가능(미적용).
