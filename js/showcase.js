/* ==========================================================================
   showcase.js — 영상 쇼케이스 컴포넌트 (영상 + 썸네일 5슬롯 무한 슬라이드)

   페이지에서 사용:
     <section class="showcase"></section>
   안의 영상·텍스트·썸네일을 showcase.data.js 의 SHOWCASE_EVENTS 에서 렌더한 뒤,
   썸네일을 클릭하면 영상/배너가 끝없이 이어지는 슬라이드로 전환된다.

   ※ carousel 과 달리 data-slides 로 임의 개수를 고르는 구조가 아니다.
     썸네일 트랙이 5슬롯 + order 회전으로 "항목 3개 고정"에 맞춰 짜여 있다.
     항목 수를 바꾸려면 아래 order 초기값과 슬롯 로직을 함께 손봐야 한다.

   의존성: SHOWCASE_EVENTS(showcase.data.js) — 먼저 로드.

   ──────────────────────────────────────────────────────────────────────────
   썸네일 트랙 구조 (5슬롯 무한 슬라이드)

     ┌──────────────┬───┬───┐ ┌───┬───┐
     │     [0]      │[1]│[2]│ │[3]│[4]│  ← .showcase_segment_track 내부 5개 버튼
     │ 활성(큰 썸네일) │   │   │ │유령│유령│
     └──────────────┴───┴───┘ └───┴───┘
                보이는 영역          화면 밖(opacity: 0)

   슬롯 의미:
     - 0     : 활성 (현재 재생 중인 영상의 큰 썸네일, 클릭 시 재생/일시정지)
     - 1,2   : 비활성 (작은 썸네일, 클릭 시 그 슬롯이 0으로 슬라이드)
     - 3,4   : 유령 (다음 슬라이드 후 1,2 자리에 들어올 콘텐츠를 미리 배치)
              → 트랙이 왼쪽으로 밀려나도 빈자리가 보이지 않게 만드는 트릭

   순환 로직(order 배열):
     - order[i] = 슬롯 i 에 표시 중인 SHOWCASE_EVENTS 인덱스
     - 초기값:  [0, 1, 2, 0, 1]   ← 슬롯 3,4 는 슬롯 0,1 과 동일 (fillTail 이 보장)
     - 슬롯 1 클릭 시: 트랙을 (W_INACTIVE + GAP)px 왼쪽으로 밀고, 애니메이션 종료 후
       order 를 1칸 회전 → transform 0 으로 리셋 → 썸네일 갱신. 사용자 눈엔 끝없이 이어짐.
   ========================================================================== */
(function () {

    /* ---------- 의존성 / 컨테이너 확인 ---------- */
    const EVENTS = (typeof SHOWCASE_EVENTS !== 'undefined') ? SHOWCASE_EVENTS : null;
    const root   = document.querySelector('.showcase');
    if (!EVENTS || !root) return; // 데이터나 섹션이 없으면 즉시 종료

    const ITEMS  = EVENTS;
    const THUMBS = EVENTS.map(function (e) { return e.thumb; });


    /* ---------- 마크업 헬퍼 ---------- */
    // 배너 텍스트 박스의 초기 클래스 (color / shadow modifier). updateBanner 와 동일 규칙.
    function bannerContentsClass(ev) {
        let cls = 'banner_contents';
        if (ev.color)  cls += ' banner_contents--' + ev.color;
        if (ev.shadow) cls += ' banner_contents--shadow-' + ev.shadow;
        return cls;
    }

    // <video> 들 — 배열 순서 = DOM 순서 = SHOWCASE_EVENTS 인덱스.
    // 첫 영상만 autoplay + preload=auto, 나머지는 preload=none 으로 리소스 절약.
    function videosMarkup(events) {
        return events.map(function (ev, i) {
            const active = i === 0;
            return `<video class="showcase_video${active ? ' is-active' : ''}" src="${ev.video}"
                ${active ? 'autoplay ' : ''}muted playsinline loop tabindex="-1" preload="${active ? 'auto' : 'none'}" aria-hidden="true"></video>`;
        }).join('\n            ');
    }

    // 첫 이벤트로 그린 배너 셸. 이후 텍스트/클래스는 updateBanner 가 교체한다.
    // 버튼(더 알아보기 / 달력에 추가)은 이벤트별로 바뀌지 않아 고정 마크업으로 둔다.
    function bannerMarkup(ev) {
        return `
            <div class="${bannerContentsClass(ev)}">
                <div class="banner_title_wrap">
                    <a href="#"><img src="${ev.logo}" alt="${ev.logoAlt || ''}" class="logo_product"></a>

                    <p class="contents_title_xlarge banner_title">${ev.title}</p>

                    <p class="contents_article_medium banner_desc">${ev.desc}</p>
                </div>

                <div class="banner_lower_wrap">
                    <p class="contents_article_small banner_date">${ev.date}</p>

                    <div class="banner_btn_wrap">
                        <a href="#" class="btn">더 알아보기</a>
                        <a href="#" class="btn_text">달력에 추가</a>
                    </div>
                </div>
            </div>`;
    }


    /* ---------- 섹션 렌더 ---------- */
    // scrim(영상 위 오버레이)도 첫 이벤트 기준으로 초기 적용 — 이후 updateBanner 가 교체.
    if (EVENTS[0].scrim) root.classList.add('showcase--scrim-' + EVENTS[0].scrim);

    root.innerHTML = `
            ${videosMarkup(EVENTS)}
            ${bannerMarkup(EVENTS[0])}

            <div class="showcase_segment" id="eventControl"></div>`;


    /* ---------- 레이아웃 상수 ---------- */
    const GAP           = 8;    // 썸네일 사이 간격 (px) — css/index.css 와 동기화
    const W_INACTIVE    = 91;   // 비활성 썸네일 너비 (px) — 슬라이드 거리 계산에 사용
    const TRANSITION_MS = 500;  // 슬라이드 트랜지션 시간 (ms) — CSS와 일치

    /* ---------- DOM 캐싱 (전부 .showcase 스코프) ---------- */
    const control    = root.querySelector('#eventControl');
    const videoEls   = root.querySelectorAll('.showcase_video');
    const sectionEl  = root;
    const contentsEl = root.querySelector('.banner_contents');
    const logoEl     = root.querySelector('.logo_product');
    const titleEl    = root.querySelector('.banner_title');
    const descEl     = root.querySelector('.banner_desc');
    const dateEl     = root.querySelector('.banner_date');

    /* ---------- 상태 ---------- */
    let activeVideoIdx = 0;        // 지금 재생 중인 <video> 의 인덱스
    let order = [0, 1, 2, 0, 1];   // 각 슬롯에 놓여 있는 ITEMS 인덱스 (위 다이어그램 참고)
    let isAnimating = false;       // 슬라이드 진행 중 추가 클릭 차단용
    let track, btns;               // init() 에서 생성/할당

    // 유령 슬롯(3,4)을 항상 슬롯 0,1 과 동일하게 맞춤 — 슬라이드 직후 빈자리가 안 보이게.
    function fillTail() {
        order[3] = order[0];
        order[4] = order[1];
    }


    /* ---------- 영상 전환 ---------- */
    // src 교체 없이 opacity 로만 전환 (CSS .is-active 가 opacity: 1 을 켬).
    // 비활성 영상은 0초로 되돌리고 preload='none' 으로 메모리 회수.
    function switchVideo(itemIdx) {
        videoEls[activeVideoIdx].classList.remove('is-active');
        videoEls[activeVideoIdx].pause();
        videoEls[activeVideoIdx].currentTime = 0;
        videoEls[activeVideoIdx].preload = 'none';

        videoEls[itemIdx].preload = 'auto';
        videoEls[itemIdx].classList.add('is-active');
        videoEls[itemIdx].play().catch(function () {}); // 자동재생 거부 시 무시
        activeVideoIdx = itemIdx;
    }


    /* ---------- 배너 텍스트/스타일 갱신 ---------- */
    // color / shadow / scrim 은 ITEMS 항목별로 다를 수 있어 클래스로 교체.
    function updateBanner(itemIdx) {
        const item = ITEMS[itemIdx];
        titleEl.textContent = item.title;
        descEl.innerHTML    = item.desc;   // <br> 포함 가능
        dateEl.textContent  = item.date;

        // color: 배너 텍스트 색상 — modifier 종류가 늘어날 수 있어 prefix 매칭으로 일괄 제거
        contentsEl.className = contentsEl.className.split(' ').filter(function (c) {
            return c === 'banner_contents' || c.indexOf('banner_contents--shadow') === 0;
        }).join(' ');
        if (item.color) contentsEl.classList.add('banner_contents--' + item.color);

        // shadow: 배너 텍스트 그림자 (banner_contents--shadow-dark / --shadow-light)
        contentsEl.classList.remove('banner_contents--shadow-dark', 'banner_contents--shadow-light');
        if (item.shadow) contentsEl.classList.add('banner_contents--shadow-' + item.shadow);

        // scrim: 영상 위 그래디언트 오버레이 (showcase--scrim-dark / --scrim-light)
        sectionEl.classList.remove('showcase--scrim-light', 'showcase--scrim-dark');
        if (item.scrim) sectionEl.classList.add('showcase--scrim-' + item.scrim);

        if (item.logo && logoEl) {
            logoEl.src = item.logo;
            logoEl.alt = item.logoAlt || ''; // 데이터의 대체 텍스트로 갱신 (스크린리더)
        }
    }


    /* ---------- 재생/일시정지 (활성 슬롯 클릭) ---------- */
    function togglePlayPause() {
        const v = videoEls[activeVideoIdx];
        if (v.paused) {
            v.play().catch(function () {});
            btns[0].classList.remove('is-paused');
        } else {
            v.pause();
            btns[0].classList.add('is-paused');
        }
    }


    /* ---------- 썸네일 사전 디코딩 ----------
       <img src> 를 슬라이드 중에 교체할 때 빈 프레임이 한 번 깜빡이는 현상이 있어,
       페이지 로드 시 모든 썸네일을 미리 캐시에 올려둡니다. */
    THUMBS.forEach(function (src) {
        const pre = new Image();
        pre.src = src;
    });


    /* ---------- 버튼 DOM 생성 ---------- */
    function makeBtn() {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'showcase_segment_btn';
        const img = document.createElement('img');
        img.className = 'showcase_segment_thumb';
        img.alt = '';
        btn.appendChild(img);
        return btn;
    }

    // 5개 슬롯의 썸네일 src 를 현재 order 에 맞춰 한꺼번에 갱신.
    function updateThumbs() {
        for (let i = 0; i < 5; i++) {
            const img = btns[i].querySelector('.showcase_segment_thumb');
            img.src = THUMBS[order[i]];
        }
    }


    /* ---------- 초기화 ---------- */
    function init() {
        fillTail();
        control.innerHTML = '';

        // 트랙: translateX 로 슬라이드되는 컨테이너 (버튼 5개를 가로로 담음)
        track = document.createElement('div');
        track.className = 'showcase_segment_track';

        for (let i = 0; i < 5; i++) {
            const btn = makeBtn();
            // 유령 슬롯(3,4)은 처음부터 안 보여야 하며, 초기 트랜지션도 차단.
            // (트랜지션이 살아 있으면 첫 페인트에서 opacity 0→1 깜빡임이 생길 수 있음)
            if (i >= 3) {
                btn.style.transition = 'none';
                btn.style.opacity = '0';
            }
            track.appendChild(btn);
        }

        control.appendChild(track);
        btns = track.querySelectorAll('.showcase_segment_btn');

        // 첫 로드 시 슬롯 0 이 비활성 → 활성으로 커지는 width 트랜지션이 보이지 않도록
        // 트랜지션을 한 번 차단한 뒤 두 프레임 후에 복구.
        btns[0].style.transition = 'none';
        btns[0].classList.add('is-active');
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                btns[0].style.transition = '';
                btns[3].style.transition = '';
                btns[4].style.transition = '';
            });
        });

        // 클릭 핸들러:
        //   슬롯 0 → 재생/일시정지
        //   슬롯 1, 2 → 해당 슬롯을 활성으로 슬라이드
        btns[0].onclick = function () { if (!isAnimating) togglePlayPause(); };
        btns[1].onclick = function () { if (!isAnimating) slide(1); };
        btns[2].onclick = function () { if (!isAnimating) slide(2); };

        updateThumbs();
        updateBanner(order[0]);
    }


    /* ---------- 슬라이드 ---------- */
    // clickedPos: 1 또는 2 (몇 칸 왼쪽으로 밀지)
    function slide(clickedPos) {
        isAnimating = true;
        control.classList.add('is-animating');

        // 1) 떠나는 슬롯들(0 ~ clickedPos-1)을 페이드 아웃 — 작아지면서 자연스럽게 사라지도록.
        for (let i = 0; i < clickedPos; i++) {
            btns[i].style.opacity = '0';
        }
        btns[0].classList.remove('is-active');
        btns[clickedPos].classList.add('is-active');

        // 2) 트랙 전체를 왼쪽으로 밀기 (이 한 줄이 실제 슬라이드 애니메이션)
        const shift = clickedPos * (W_INACTIVE + GAP);
        track.style.transform = 'translateX(-' + shift + 'px)';

        // 3) 영상/배너 텍스트는 즉시 교체 (시각적으로는 슬라이드와 동시에 바뀌어 보임)
        switchVideo(order[clickedPos]);
        updateBanner(order[clickedPos]);

        // 4) 화면으로 들어오는 유령 슬롯만 골라서 fade in.
        //    슬라이드 후 destSlot 이 1 또는 2가 되는 유령만 보이게 됨.
        for (let j = 3; j < 5; j++) {
            const destSlot = j - clickedPos;
            if (destSlot === 1 || destSlot === 2) {
                btns[j].style.opacity = '1';
            }
        }

        // 5) 트랜지션이 끝난 뒤 "조용히" 상태를 정리 (DOM 리셋).
        //    여기가 무한 슬라이드의 핵심: transform 을 0 으로 되돌리면서 동시에
        //    order 를 회전시키고 썸네일을 다시 그리면, 사용자 눈에는 변화가 없습니다.
        setTimeout(function () {
            // order 회전: 앞에서 clickedPos 개를 잘라내 뒤에 붙임
            const removed = order.splice(0, clickedPos);
            order = order.concat(removed);
            fillTail();

            // 트랜지션 끄고 0,0 으로 점프 (이 점프는 트랜지션이 꺼져 있어 보이지 않음)
            track.style.transition = 'none';
            track.style.transform = 'translateX(0)';

            for (let i = 0; i < 5; i++) {
                btns[i].style.transition = 'none';
                btns[i].classList.add('no-icon-trans'); // 아이콘(재생/일시정지) 트랜지션도 일시 차단
                btns[i].classList.remove('is-active');
                btns[i].classList.remove('is-paused');
                btns[i].style.opacity = '1';
            }
            updateThumbs();
            btns[0].classList.add('is-active');
            btns[3].style.opacity = '0';
            btns[4].style.opacity = '0';

            // 두 프레임 기다린 후 트랜지션 복구 — 그래야 점프가 애니메이션 없이 처리됨.
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    track.style.transition = '';
                    for (let i = 0; i < 5; i++) {
                        btns[i].style.transition = '';
                        btns[i].classList.remove('no-icon-trans');
                    }
                    control.classList.remove('is-animating');
                    isAnimating = false;
                });
            });
        }, TRANSITION_MS + 50); // +50ms: 트랜지션이 확실히 끝난 뒤 정리하기 위한 여유
    }

    init();
})();
