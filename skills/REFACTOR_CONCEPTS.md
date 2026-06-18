# REFACTOR 개념 입문서 — 8가지 새 개념

리팩토링(R0→R6, 완료)에 등장한 개념을 처음 배우는 사람 기준으로 풀어쓴 **사용자용 학습용 문서**. AI 에이전트 참조용 아님. 진행 순서대로 배치했으니 위에서부터 읽으면 된다. 모든 예시는 이 프로젝트의 실제 코드다.

> 이 8개는 리팩토링뿐 아니라 앞으로 계속 쓰는 일반 프론트엔드 지식이다. 모던 전환 로드맵(REFACTOR.md)은 완료 후 폐기됐지만, 이 입문서는 참고용으로 남긴다. 전환 과정의 교훈·검증법은 [CONTEXT.md](CONTEXT.md) 참고.

읽는 법: 각 개념은 **한 줄 정의 → 왜 → 네 코드 예시(전/후) → 함정** 순서다. 큰 개념(grid)은 더 길고, 작은 개념(decoding)은 짧다.

---

## R0 — git 태그

**한 줄**: 특정 커밋(저장 시점)에 영구히 붙는 이름표.

**왜**: 커밋은 `80d369b` 같은 해시로 식별되는데 사람은 이걸 기억 못 한다. 리팩토링을 시작하기 직전 상태에 `pre-modern-refactor`라는 이름표를 붙여두면, 나중에 "리팩토링 전체가 뭘 바꿨지?"를 한 번에 보거나 최악의 경우 그 지점으로 통째로 되돌릴 좌표가 생긴다.

**브랜치와 뭐가 다른가**: 브랜치는 커밋을 쌓을 때마다 따라 움직이는 이름표고, 태그는 **한 지점에 박혀 움직이지 않는** 이름표다. "북마크"라고 생각하면 된다.

**쓰는 법**:
```bash
git tag pre-modern-refactor          # 현재 커밋에 이름표 붙이기
git tag                              # 태그 목록 보기
git diff pre-modern-refactor         # 그 시점 이후 바뀐 것 전부 보기
git diff pre-modern-refactor --stat  # 어느 파일이 얼마나 바뀌었는지 요약
```

좀 더 정식 버전(메모 첨부)도 있다 — 권장:
```bash
git tag -a pre-modern-refactor -m "학원 규격 코드, 모던 전환 직전 기준선"
```
`-a`(annotated)는 만든 날짜·작성자·메모가 함께 저장된다. 그냥 `git tag 이름`(lightweight)은 이름표만 단다. 기준점처럼 의미 있는 지점은 `-a`가 낫다.

**함정**: 태그는 만들었다고 원격(GitHub)에 자동으로 안 올라간다. 푸시하려면 `git push origin pre-modern-refactor`가 따로 필요하다. (지금은 로컬 기준선이라 푸시 안 해도 된다.)

---

## R1 — `:root` 와 CSS 변수

**한 줄**: 값에 이름을 붙여 한 곳에서 관리하고 여러 곳에서 꺼내 쓰는 기능.

**왜**: 지금 `#231F20`(다이슨 잉크색)이 코드 곳곳에 20번 넘게 직접 박혀 있다. 색을 살짝 바꾸고 싶으면 20곳을 찾아 고쳐야 하고, 하나라도 놓치면 색이 어긋난다. 변수로 만들면 **정의 1곳만 고치면 쓰는 곳 전부가 따라 바뀐다.**

**`:root`가 뭐냐**: 변수를 "전역"으로 두려면 문서 최상위 요소에 정의해야 한다. `:root`는 그 최상위(`<html>`)를 가리키는 선택자다. 여기 정의한 변수는 문서 어디서든 꺼내 쓸 수 있다. (변수는 상속되기 때문이다 — 부모에 정의하면 모든 자손이 본다. `:root`는 모두의 조상이라 전역이 된다.)

**문법 두 개뿐**:
- 정의: `--이름: 값;` (반드시 `--`로 시작)
- 사용: `var(--이름)`

**네 코드 — 전**:
```css
/* style.css 여기저기 */
.gnb { background-color: #111; ... }
.gnb hr { border-top: 1px solid #231F20; }
.banner_contents .contents_title_xlarge { color: #231F20; }
/* index.css */
.main_img { background: #231F20; }
.cate_segment_indicator { background: #231F20; }
/* ... #231F20 이 20여 곳에 반복 ... */
```

**후**:
```css
/* style.css 최상단 */
:root {
    --ink: #231F20;          /* 다이슨 기본 잉크색 */
    --black: #111;
    --gnb-height: 140px;     /* 일반 GNB 높이 */
    --gnb-height-compact: 108px;
    --gap-card: 28px;        /* 카드 사이 간격 */
    --radius-lg: 16px;
}

.gnb { background-color: var(--black); }
.gnb hr { border-top: 1px solid var(--ink); }
.main_img { background: var(--ink); }
/* ... 이제 색을 바꾸려면 :root 의 --ink 한 줄만 ... */
```

**왜 이게 리팩토링 1단계인가**: 가장 안전하고(계산된 최종 값이 똑같아서 화면이 안 변함), 뒤 단계들이 이 변수를 가져다 쓴다(예: R3 grid의 `gap: var(--gap-card)`). 특히 GNB 높이 `140`/`108`은 지금 `index.css`·`responsive_index.css`·`index.js` 3개 파일에 흩어져 있어서, 변수화의 효과를 네 코드에서 바로 체감하게 된다.

**함정**:
- 폴백(예비값)을 줄 수 있다: `var(--ink, #231F20)` — 변수가 없으면 뒤의 값을 쓴다.
- 변수 이름은 **역할**로 짓는다. `--color1`보다 `--ink`, `--gnb-height`처럼. 나중에 읽을 때 의미가 보여야 한다.
- JS도 이 변수를 읽고 바꿀 수 있다(`getComputedStyle`, `style.setProperty`). R1에서는 안 쓰지만, R6에서 슬라이드 배경을 변수로 넘길 때 이 성질을 쓴다.

---

## R3 — grid 문법 전반 (제일 큰 개념)

**한 줄**: 요소를 격자(행·열)에 배치하는 레이아웃 방식. flex의 "한 줄 정렬"과 달리 **2차원(가로+세로)**을 동시에 다룬다.

**왜**: 지금 benefit 4칸은 이렇게 폭을 계산한다:
```css
.benefit_box { width: calc((100% - (28px * 3)) / 4); }
```
"전체 폭에서 칸 사이 간격(28px) 3개를 빼고 4로 나눈다"를 머리로 풀어야 읽힌다. 칸을 5개로 바꾸면 `* 3`과 `/ 4` 두 숫자를 같이 고쳐야 하고, 하나만 고치면 깨진다. grid는 같은 걸 이렇게 쓴다:
```css
.benefit_box_wrap { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
```
"4칸 균등, 사이 간격 28px" — 의도가 그대로 보이고, 5칸은 `repeat(4 → 5, ...)` 한 글자만 고치면 된다.

### 멘탈 모델

1. 어떤 요소에 `display: grid`를 주면 그게 **격자 컨테이너**가 된다.
2. 컨테이너에 "열을 어떻게 나눌지"(`grid-template-columns`)를 선언한다.
3. 그러면 컨테이너의 **직계 자식들**이 정의된 칸에 왼→오, 위→아래 순서로 자동으로 들어간다.

flex는 "자식들을 한 줄(또는 한 열)로 흘려보내고 정렬"하는 거라면, grid는 "판을 먼저 격자로 나누고 자식을 칸에 앉히는" 거다.

### 핵심 속성 4개만 알면 시작 가능

**① `grid-template-columns` — 열을 어떻게 나눌까**
```css
grid-template-columns: 200px 200px 200px;   /* 200px 열 3개 */
grid-template-columns: 1fr 1fr 1fr;         /* 똑같이 3등분 */
grid-template-columns: 2fr 1fr;             /* 2:1 비율 두 열 */
```

**② `fr` 단위 — 남는 공간의 "조각(fraction)"**
`fr`은 컨테이너에서 고정 크기를 뺀 **남은 공간을 비율대로 나눠 갖는** 단위다. `1fr 1fr 1fr`이면 남은 공간을 1:1:1로 똑같이 나눠 3등분. 이게 `calc` 분할을 대체하는 핵심이다 — gap을 빼는 계산을 브라우저가 알아서 한다.

**③ `repeat()` — 반복 줄이기**
`1fr 1fr 1fr 1fr`을 `repeat(4, 1fr)`로 쓴다. "1fr을 4번"이라는 뜻. 칸 수 바꾸기가 숫자 하나로 끝난다.

**④ `gap` — 칸 사이 간격**
flex에서 쓰던 그 `gap`과 똑같다. grid에서는 행·열 간격을 한 번에 잡아준다. (이게 있어서 `* 3` 같은 간격 계산이 통째로 사라진다.)

### 네 코드 적용

**benefit (균등 4열) — 전/후**:
```css
/* 전 */
.benefit_box_wrap { display: flex; flex-wrap: wrap; gap: 28px; }
.benefit_box { width: calc((100% - (28px * 3)) / 4); ... }

/* 후 */
.benefit_box_wrap { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
.benefit_box { ... }   /* width 계산식 삭제 — 칸이 알아서 폭을 줌 */
```

`cate_box_wrap`(329px 카드 4장)처럼 칸 폭이 고정인 경우는 이렇게도 된다:
```css
.cate_box_wrap { display: grid; grid-template-columns: repeat(4, 329px); gap: 28px; justify-content: center; }
```

### 전부 grid로 바꾸지 않는다

grid가 좋다고 모든 flex를 갈아엎는 게 아니다. **판단 기준**:
- **grid**: 2차원 배치, 균등 N열 분할, 칸 크기를 컨테이너가 정하는 구조 (benefit, 카드 그리드)
- **flex**: 한 방향 정렬, 콘텐츠 크기대로 흐르는 배치 (GNB 메뉴 가로 정렬, banner_contents 세로 스택)

GNB나 banner_contents는 flex가 더 자연스러워서 **그대로 둔다.** 이 구분 감각을 R3에서 익히는 게 목표다.

**함정**:
- `grid-template-columns`를 안 주고 `display: grid`만 하면 1열짜리 격자가 된다(자식이 세로로 쌓임). 열 정의가 핵심.
- `1fr`은 가끔 콘텐츠가 길면 칸이 삐져나올 수 있다. 그럴 때 `minmax(0, 1fr)`로 쓰면 "최소 0까지 줄어들 수 있는 1fr"이 돼서 안전하다 — 지금 당장은 몰라도 되고, 칸이 넘칠 때 이 도구를 떠올리면 된다.
- 행(row)도 `grid-template-rows`로 똑같이 다루지만, 대부분은 자식이 자동으로 행을 만들어줘서 열만 정의해도 충분하다.

---

## R4 — `:is()`

**한 줄**: 여러 선택자를 괄호로 묶어주는 약어.

**왜**: 같은 스타일을 받는 선택자가 여러 개 나열되면 공통 부분을 계속 반복해서 쓰게 된다. 네 `style.css`가 딱 그렇다:
```css
/* 전 — '.banner_contents--light ' 가 세 번 반복 */
.banner_contents--light .contents_title_xlarge,
.banner_contents--light .contents_article_medium,
.banner_contents--light .contents_article_small { color: #fff; }
```
```css
/* 후 — 묶음 */
.banner_contents--light :is(.contents_title_xlarge, .contents_article_medium, .contents_article_small) { color: #fff; }
```
"`.banner_contents--light` 안에 있는 이것들 중 아무거나"라는 뜻. 줄도 줄고 의도도 또렷해진다.

**함정 (중요)**: `:is()`의 **특이도(specificity)**는 괄호 안에서 **가장 센 선택자**를 따른다. 위 예는 다 클래스라 영향 없지만, 만약 `:is(.box, #header)`처럼 id가 섞이면 전체가 id 수준으로 세진다. 그래서 묶을 때는 비슷한 무게의 선택자끼리 묶는 게 안전하다. (사촌 격으로 `:where()`가 있는데, 이건 특이도를 항상 0으로 만든다 — 더 안전하지만 지금은 `:is()`만 알면 된다.)

---

## R4 — CSS nesting (중첩)

**한 줄**: 자식 규칙을 부모 규칙 "안에" 써서 관계를 눈에 보이게 하는 문법. (Sass 같은 도구 없이 이제 브라우저가 직접 지원한다.)

**왜**: 지금은 관계있는 규칙이 떨어져 있다:
```css
/* 전 */
.chevron { display: inline-block; width: 13px; height: 13px; ... }
.chevron--up { mask-image: url(...up.svg); }
.chevron--down { mask-image: url(...down.svg); }
```
```css
/* 후 — & 는 '부모 자신'을 가리킴 */
.chevron {
    display: inline-block;
    width: 13px; height: 13px;

    &.chevron--up { mask-image: url(...up.svg); }
    &.chevron--down { mask-image: url(...down.svg); }
}
```
`.chevron`에 관한 모든 게 한 블록 안에 모여서, 컴포넌트 단위로 읽기 쉬워진다.

**`&` 기호**: 중첩 안에서 `&`는 "바깥 선택자 자신"을 뜻한다. `&:hover`는 `.chevron:hover`, `&.chevron--up`은 `.chevron.chevron--up`. `&` 없이 `.chevron--up`만 쓰면 "자손"으로 해석돼 의미가 달라지니, 같은 요소의 상태·변형에는 꼭 `&`를 붙인다.

**우리 규칙**:
- **신규 코드부터** 쓴다. 기존 코드는 그 구역을 손볼 때 점진 전환 — 전체를 한 번에 중첩으로 재작성하면 diff가 수백 줄로 터져서 "진짜 바뀐 것"이 안 보인다.
- 중첩은 **2단까지**. 더 깊어지면 셀렉터가 길고 깨지기 쉬워진다 — 그땐 클래스를 따로 빼는 게 낫다.

**함정**: 중첩이 깊어질수록 특이도가 올라가고 가독성은 오히려 떨어진다. "관련된 것을 가깝게"가 목적이지 "최대한 깊게"가 목적이 아니다.

---

## R5 — sr-only (스크린리더 전용)

**한 줄**: 화면에는 안 보이지만 스크린리더(시각장애인용 화면낭독기)에는 읽히게 하는 패턴.

**왜**: 실무·SEO 기준으로 페이지에는 `<h1>`(대표 제목)이 하나 있어야 하는데, 다이슨 디자인엔 시각적으로 큰 제목이 없다. 그렇다고 `<h1>`을 안 쓸 순 없으니, **화면에서만 숨기고 의미는 남기는** 방법이 필요하다.

**왜 `display:none`이면 안 되나**: `display: none`이나 `visibility: hidden`은 화면뿐 아니라 **스크린리더에서도 사라진다.** 그러면 제목을 둔 의미가 없다. sr-only는 "보이진 않지만 존재하고 읽히는" 상태를 만든다.

**패턴 (외워두는 관용구)**:
```css
.sr-only {
    position: absolute;
    width: 1px; height: 1px; margin: -1px; padding: 0;
    border: 0;
    clip-path: inset(50%);          /* 보이는 영역을 0으로 잘라냄 */
    overflow: hidden; white-space: nowrap;
}
```
```html
<h1 class="sr-only">다이슨 공식 스토어</h1>
```
요소를 1px로 줄이고 잘라내서 눈에는 안 띄지만, DOM에는 살아 있어 낭독기가 읽는다. 이 클래스는 한 번 정의해두면 어디서든 재사용한다.

**함정**: `width:0; height:0`만으로는 일부 낭독기가 무시할 수 있어서, 위처럼 1px + clip 조합을 쓰는 게 검증된 관용구다. 직접 발명하지 말고 이 패턴을 그대로 쓰면 된다.

---

## R5 — `prefers-reduced-motion: reduce`

**한 줄**: "동작(애니메이션)을 줄여줘"라고 OS에 설정한 사용자를 감지하는 미디어쿼리.

**왜**: 전정기관 장애가 있는 사람은 큰 움직임·전환에 어지럼·메스꺼움을 느낄 수 있다. 그래서 OS(맥·윈도·모바일 모두)에 "동작 줄이기" 설정이 있고, 웹은 이걸 존중해 애니메이션을 꺼주는 게 실무 표준이다. 네 사이트엔 자동재생 영상, 카드 hover 확대, 슬라이드 전환 등 모션이 많아서 해당된다.

**쓰는 법**:
```css
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
```
"동작 줄이기를 켠 사용자에겐 모든 전환·애니메이션을 사실상 0으로." 이건 반응형(화면 크기)이 아니라 접근성 설정이라, `responsive.css`가 아니라 `style.css` 하단에 둔다.

**함정**: 모션을 완전히 0으로 하면 어떤 상태 변화는 너무 갑작스러울 수 있어서, 보통 "끄기"보다 "아주 짧게(0.01ms)"로 둔다. 또 자동재생 영상처럼 미디어쿼리로 못 끄는 건 JS에서 `window.matchMedia('(prefers-reduced-motion: reduce)')`로 감지해 일시정지를 검토할 수 있다(이건 선택).

---

## R5 — `decoding="async"`

**한 줄**: 이미지 디코딩을 화면 그리기와 분리해 백그라운드에서 처리하라는 `<img>` 속성.

**왜**: 브라우저는 이미지 파일을 받은 뒤 화면에 칠하기 전에 "디코딩"(압축 해제) 단계를 거친다. 큰 이미지는 이 디코딩이 메인 작업을 잠깐 멈추게 할 수 있다. `decoding="async"`는 "이 이미지 디코딩 때문에 페이지 나머지가 멈추지 말고, 준비되면 그때 칠해라"는 신호다.

**쓰는 법** (보통 `loading="lazy"`와 짝):
```html
<img src="images/product_airwrap.png" class="cate_box_img"
     alt="다이슨 에어랩" loading="lazy" decoding="async">
```
- `loading="lazy"`: 화면에 가까워질 때까지 **다운로드를 미룬다** (폴드 아래 이미지용)
- `decoding="async"`: 다운로드된 뒤 **디코딩이 렌더를 막지 않게** 한다

**함정**: 효과가 극적이진 않은, 거의 공짜인 최적화다. 단 첫 화면 핵심 이미지(가장 먼저·크게 보이는 것, LCP 후보)에는 `loading="lazy"`를 붙이지 않는다 — 그건 일부러 빨리 보여줘야 하니까. `decoding="async"`는 첫 화면에 붙여도 대체로 무방하다.

---

## 정리 — 한눈에

| 개념 | 단계 | 한 줄 |
|------|------|------|
| git 태그 | R0 | 특정 시점에 박히는 이름표 (되돌리기 좌표) |
| `:root` / CSS 변수 | R1 | 값에 이름 붙여 한 곳에서 관리 |
| grid | R3 | 격자(2차원) 레이아웃 — calc 분할의 대체 |
| `:is()` | R4 | 여러 선택자를 괄호로 묶는 약어 |
| nesting | R4 | 자식 규칙을 부모 안에 써서 관계를 보이게 |
| sr-only | R5 | 화면엔 숨기고 스크린리더엔 읽히게 |
| `prefers-reduced-motion` | R5 | 모션 줄이기 설정 사용자 감지 |
| `decoding="async"` | R5 | 이미지 디코딩이 렌더를 막지 않게 |

각 단계 들어갈 때 이 문서의 해당 절을 다시 펴고, 그 단계 코드를 같이 보면서 적용하면 된다. 막히는 부분은 몇 번이든 다시 물어봐도 좋다.
