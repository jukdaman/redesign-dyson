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

## 2. showcase segment 리셋 깜빡임 방지 메커니즘 (dyson)

**맥락**: showcase(구 banner_01) 무한 슬롯 전환 시 트랙을 순간 리셋하는데, 이때 play/pause 아이콘·썸네일이 깜빡임.

**해법** (`js/showcase.js` slide() + `css/index.css` SHOWCASE 하단):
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

## 6. 시각 불변 검증 — 기준과 하니스 (리팩토링·컴포넌트화에서 확립)

기존 동작·외형을 바꾸지 않는 변경(리팩토링, 렌더 방식 교체 등)은 **시각 불변**을 픽셀로 검증한다.

**판정 기준**:
- 픽셀 diff 0 → 통과.
- diff가 있어도 ① 요소 위치·크기(`getBoundingClientRect`)가 동일하고 ② 차이가 **텍스트 글자 외곽선의 서브픽셀 AA**뿐이면 통과 (아래 비문제 판정 참고). 변경 영역 자체가 0px면 더 확실.
- 그 외(위치·크기·색·내용 변화)는 버그.

**하니스 (헤드리스 Chrome + pixelmatch)** — `/tmp` 는 재부팅 시 소실되므로 매번 재구축 가능해야 한다:
1. 로컬 서버: `python3 -m http.server 8000 --bind 127.0.0.1` (프로젝트 루트, 백그라운드)
2. `/tmp/dyson-shot/` 에 `npm i puppeteer-core pixelmatch pngjs`. Chrome 실행 파일은 `~/.cache/puppeteer/chrome-headless-shell/.../chrome-headless-shell` 사용.
3. `shot.js <라벨>` — 3뷰포트(1440×900/1920×1080/1280×700) 풀페이지 PNG. 캡처 전 **모든 video pause + currentTime=0**(프레임 노이즈 제거), **끝까지 스크롤**(lazy 이미지 트리거) 후 top 복귀.
4. before/after 대조법: 현재본 캡처 → `git stash -u` → 구버전 캡처 → `git stash pop` → `diff.js a.png b.png`(pixelmatch). diff 있으면 `locate.js`로 bbox 확인 — 변경 무관 영역(예: GNB)의 한 자릿수 px면 런-투-런 AA 노이즈.

---

## 7. 측정으로 확정한 레이아웃 결정 (R3/R6 — 되돌리지 말 것)

- **`cate_box_wrap`·`cate_sub` 는 flex 유지** (grid 아님). 고정폭 카드의 중앙 줄바꿈이고, 특히 `cate_sub` 는 카테고리마다 항목 수가 가변(4~7개)이라 고정 열 grid면 깨진다. 실제 DOM 측정으로 확인 후 결정. 2차원·균등분할만 grid(예: `benefit_box_wrap` 4열).
- **슬라이드 배경은 슬라이드별 modifier 클래스** (`--slide-bg` 커스텀 프로퍼티 아님). carousel 슬라이드는 배경 구조가 제각각(그래디언트/다중 레이어)이라 클래스가 맞다. 반대로 `cate_sub` 처럼 **단일 이미지 1장**만 바뀌는 곳은 `--sub-bg` 커스텀 프로퍼티가 적합 — 배경의 복잡도로 클래스 vs 프로퍼티를 가른다.

---

## 비문제 판정 (재지적 금지)

- `--swiper-navigation-color` 등 Swiper 테마 변수 — 라이브러리 자체 API
- `favicon.ico` 404 (콘솔) — 브라우저 자동 요청, 페이지가 참조하는 리소스 아님. 무해 (favicon 추가는 Footer/마무리 때 선택)
- **레이아웃 모드 변경 시 멀리 있는 텍스트의 서브픽셀 AA 차이** — R3에서 benefit을 flex→grid로 바꾸자 carousel(구 banner_02) 텍스트 글자에 ~2200px diff 발생. 그러나 geometry(getBoundingClientRect)는 6자리까지 동일, 육안 동일. Chrome이 grid 포매팅 컨텍스트 도입에 따라 다른 요소 텍스트의 안티앨리어싱(LCD↔grayscale)을 다르게 결정하는 렌더링 특성. 시각 회귀 아님 — 픽셀 diff가 텍스트 AA에만 국한되고 geometry 동일이면 재지적 불필요
- **헤드리스 검증 시 MP4 영상 `net::ERR_ABORTED` / `video.error.code === 4`(SRC_NOT_SUPPORTED)** — `chrome-headless-shell`은 독점 코덱(H.264)을 미탑재해 MP4 디코드를 못 한다. 파일은 정상 서빙(404 아님)이며, **실제 Chrome 또는 풀 Chrome 바이너리(`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`)에선 `readyState=4`로 정상 재생**. 영상이 걸린 검증은 풀 Chrome 바이너리로 실행할 것. 코드 회귀 아님.
- (이후 사용자 확정 판정을 여기에 누적)

---

## 미결 백로그 (착수 전 사용자 확인)

- bestseller·support·footer 에셋 미입고 — 현재 `.ph` 색상박스+숫자로 자리표시(제품 이미지 4·support 아이콘 7·footer 국기/외부링크/인증배지). 입고 시 교체. 특히 support 아이콘은 입고 시 mask+`currentColor`로 전환(주입 url은 `--icon` 커스텀 프로퍼티 — `cate_sub` 인라인배경 통일 방향과 동일)
- 반응형 미착수 (`responsive.css` 비어 있음, `responsive_index.css`는 max-height 보정만)
- GNB 드롭다운 메뉴·검색 미구현
- 추가 페이지 없음 (index만)
- 링크 destination: 위 로고/제품 링크들은 모두 `href="#"` placeholder. img alt 는 data 레이어(`CATEGORY_DATA.products[].logoAlt`, `SHOWCASE_EVENTS[].logoAlt`)에서 공급돼 접근명은 있으나, 실제 제품 상세 URL 연결은 미착수.
- favicon 미추가 (R5 콘솔의 favicon 404 무해, [위] 비문제 참고)
- `cate_sub` 서브카테고리 카드(`createSubCategoryBox`, category.js)는 아직 인라인 `style="background-image:url(...)"` 사용. R6 에서 carousel 인라인 배경은 제거했으나 여기는 남음 — 커스텀 프로퍼티(`--sub-bg`) 주입 방식으로 통일 가능(미적용).
