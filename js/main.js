/* ==========================================================================
   main.js — 인덱스 페이지 인터랙션 로직

   콘텐츠 데이터(문구·이미지)는 js/data.js 에 분리되어 있습니다.
   이 파일은 "데이터를 어떻게 화면에 그리고 움직일 것인가" 를 담당합니다.

   구성:
     1. GNB                — 스크롤 시 헤더 줄어들기
     2. CATEGORY_SEGMENT   — 카테고리 탭 전환 (인디케이터 + 페이드 렌더링)
     3. EVENT_BANNER       — 이벤트 영상 배너 (5슬롯 무한 슬라이드)
   ========================================================================== */


/* ==========================================================================
   GNB — 스크롤 위치에 따라 헤더 압축
   --------------------------------------------------------------------------
   다음 중 하나라도 해당하면 .gnb 에 gnb--compact 를 토글합니다.
     - 메인 비디오 영역(.main_img video)을 스크롤로 지나쳤을 때
     - 뷰포트 높이가 768px 미만이라 헤더에 쓸 세로 공간이 부족할 때
   compact 상태일 때의 스타일은 css/style.css 에 정의되어 있습니다.
   ========================================================================== */
(function () {
    const gnb = document.querySelector('.gnb');
    const mainImg = document.querySelector('.main_img video');
    if (!gnb || !mainImg) return; // 이 섹션이 없는 페이지에서는 즉시 종료

    const COMPACT_VIEWPORT_HEIGHT = 768;

    function updateGnbCompact() {
        const scrolledPast = window.scrollY > mainImg.offsetHeight;
        const shortViewport = window.innerHeight < COMPACT_VIEWPORT_HEIGHT;
        gnb.classList.toggle('gnb--compact', scrolledPast || shortViewport);
    }

    window.addEventListener('scroll', updateGnbCompact);
    window.addEventListener('resize', updateGnbCompact);
    updateGnbCompact();
})();


/* ==========================================================================
   CATEGORY_SEGMENT — 카테고리 탭 인터랙션
   --------------------------------------------------------------------------
   동작 요약:
     1) 탭 버튼(.cate_segment_btn) 클릭 → 인디케이터 바를 해당 버튼 위치/너비로 이동
     2) 페이드 아웃 → CATEGORY_DATA 로 메인/제품/서브카테고리 슬롯 갱신 → 페이드 인
     3) 메인 카드는 카테고리별 modifier 클래스(cate_box_main--vacuum 등)로
        배경 이미지 같은 카테고리별 스타일을 적용합니다.

   HTML 의존성:
     - 버튼:        <button class="cate_segment_btn" data-category="vacuum">
     - 메인 카드:   <div class="cate_box_main">
                      <... data-cate-title>, <... data-cate-desc>
     - 제품 카드:   <li class="cate_box"> × 3 (data-product-img / -logo / -desc / -tag / -bluetooth)
     - 서브 리스트: <ul class="cate_sub"> (innerHTML 으로 통째로 갈아끼움)
   ========================================================================== */
(function () {

    /* ---------- DOM 캐싱 ---------- */
    const indicator   = document.querySelector('.cate_segment_indicator'); // 탭 하단 슬라이딩 바
    const segment     = document.querySelector('.cate_segment');           // 탭 컨테이너 (좌표 기준점)
    const btns        = document.querySelectorAll('.cate_segment_btn');    // 탭 버튼들
    const cateBoxWrap = document.querySelector('.cate_box_wrap');          // 메인+제품카드 묶음
    const cateSub     = document.querySelector('.cate_sub');               // 서브 카테고리 리스트(ul)

    // 카테고리 컨텐츠 데이터는 js/data.js 의 CATEGORY_DATA 참고
    const categoryData = CATEGORY_DATA;

    // 메인 카드의 카테고리별 modifier 후보 — CATEGORY_DATA 의 key 와 일치해야 함
    // 카테고리 추가 시 이 배열도 같이 늘려주세요.
    const CATE_MAIN_MODIFIERS = ['vacuum', 'haircare', 'airpurifier', 'headphone', 'lighting'];


    /* ---------- 인디케이터 ---------- */
    // 클릭된 버튼의 가로 위치·너비를 인디케이터에 그대로 복사 (CSS transition 으로 슬라이딩)
    function moveIndicator(btn) {
        const segmentRect = segment.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        indicator.style.left = (btnRect.left - segmentRect.left) + 'px';
        indicator.style.width = btnRect.width + 'px';
    }


    /* ---------- 렌더링 ---------- */
    // 메인 카드 + 제품 카드 3개 + 서브 카테고리 리스트를 한 번에 갱신
    function renderCategory(categoryKey) {
        const category = categoryData[categoryKey];
        if (!category || !cateBoxWrap) return;

        // 1) 메인 카드: modifier 클래스 교체 + 텍스트 슬롯 채우기
        const mainBox = cateBoxWrap.querySelector('.cate_box_main');
        if (mainBox) {
            CATE_MAIN_MODIFIERS.forEach(key => {
                mainBox.classList.toggle(`cate_box_main--${key}`, key === categoryKey);
            });
            mainBox.querySelector('[data-cate-title]').textContent = category.title;
            mainBox.querySelector('[data-cate-desc]').textContent  = category.description;
        }

        // 2) 제품 카드 3개: data-* 슬롯에 이미지/로고/설명/태그 주입
        //    카드 개수와 products 배열 길이는 3개 고정으로 가정합니다.
        const cards = cateBoxWrap.querySelectorAll('.cate_box');
        cards.forEach((card, idx) => {
            const product = category.products[idx];
            if (!product) return;

            const imgEl  = card.querySelector('[data-product-img]');
            const logoEl = card.querySelector('[data-product-logo]');
            const descEl = card.querySelector('[data-product-desc]');
            const tagEl  = card.querySelector('[data-product-tag]');
            const btEl   = card.querySelector('[data-product-bluetooth]');

            if (imgEl)  { imgEl.src  = product.image; imgEl.alt  = product.logoAlt; }
            if (logoEl) { logoEl.src = product.logo;  logoEl.alt = product.logoAlt; }
            if (descEl) descEl.innerHTML = product.description; // <br> 포함 가능
            if (tagEl)  tagEl.innerHTML  = product.tag;         // <br> 포함 가능
            if (btEl)   btEl.style.display = product.bluetooth ? '' : 'none';
        });

        // 3) 서브 카테고리: 통째로 다시 그리기
        renderSubCategories(category.subCategories);
    }

    // 서브 카테고리 li 하나의 HTML 템플릿
    function createSubCategoryBox(subCategory) {
        return `
            <li class="cate_sub_box">
                <a href="#"><div class="cate_sub_box_img" style="background-image: url(${subCategory.image});"></div></a>
                <a href="#" class="contents_title_medium">${subCategory.title}</a>
            </li>
        `;
    }

    function renderSubCategories(subCategories) {
        if (!cateSub || !subCategories) return;
        cateSub.innerHTML = subCategories.map(createSubCategoryBox).join('');
    }


    /* ---------- 페이드 전환 ---------- */
    // FADE_DURATION 만큼 페이드 아웃 → 그 시점에 DOM 갱신 → 다음 프레임에 페이드 인
    // 핵심: 사용자가 빈 화면을 보지 않도록 "이전 콘텐츠가 사라진 직후"에 새 데이터를 그립니다.
    const FADE_DURATION = 200; // ms (CSS의 transition 시간과 맞춰야 함)
    let fadeTimer = null;

    function switchCategory(categoryKey) {
        // 초기 렌더(는 페이드 없이 즉시 그림)
        if (!cateBoxWrap) {
            renderCategory(categoryKey);
            return;
        }

        // 연타 방지: 진행 중인 페이드 타이머가 있으면 취소
        if (fadeTimer) clearTimeout(fadeTimer);

        // 1) 페이드 아웃 시작
        cateBoxWrap.classList.add('is-fading');
        if (cateSub) cateSub.classList.add('is-fading');

        // 2) 아웃이 끝나는 시점에 데이터 교체 + 페이드 인 준비
        fadeTimer = setTimeout(() => {
            renderCategory(categoryKey);
            cateBoxWrap.classList.add('is-fading-in');
            if (cateSub) cateSub.classList.add('is-fading-in');

            // 다음 프레임에 is-fading 제거 → 트랜지션이 자연스럽게 시작됨
            // (한 프레임 더 기다리는 이유: 브라우저가 DOM 변경을 한 프레임에 묶어 처리해
            //  바로 클래스를 빼면 transition 이 트리거되지 않을 수 있음)
            requestAnimationFrame(() => {
                cateBoxWrap.classList.remove('is-fading');
                if (cateSub) cateSub.classList.remove('is-fading');

                requestAnimationFrame(() => {
                    cateBoxWrap.classList.remove('is-fading-in');
                    if (cateSub) cateSub.classList.remove('is-fading-in');
                });
            });
        }, FADE_DURATION);
    }


    /* ---------- 이벤트 바인딩 & 초기화 ---------- */
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('is-active')) return; // 같은 탭 재클릭 무시
            btns.forEach(b => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            moveIndicator(btn);
            switchCategory(btn.dataset.category);
        });
    });

    // 페이지 로드 직후: HTML 에 미리 표시된 is-active 탭을 기준으로 첫 렌더
    const activeBtn = document.querySelector('.cate_segment_btn.is-active');
    if (activeBtn) {
        moveIndicator(activeBtn);
        renderCategory(activeBtn.dataset.category);
    }
})();


/* ==========================================================================
   EVENT_BANNER — 이벤트 영상 배너 (5슬롯 무한 슬라이드)
   --------------------------------------------------------------------------
   화면 구성:
     ┌──────────────┬───┬───┐ ┌───┬───┐
     │     [0]      │[1]│[2]│ │[3]│[4]│  ← .banner_01_segment_track 내부 5개 버튼
     │ 활성(큰 썸네일) │   │   │ │유령│유령│
     └──────────────┴───┴───┘ └───┴───┘
                보이는 영역          화면 밖(opacity: 0)

   슬롯 의미:
     - 0     : 활성 (현재 재생 중인 영상의 큰 썸네일, 클릭 시 재생/일시정지)
     - 1,2   : 비활성 (작은 썸네일, 클릭 시 그 슬롯이 0으로 슬라이드)
     - 3,4   : 유령 (다음 슬라이드 후 1,2 자리에 들어올 콘텐츠를 미리 배치)
              → 트랙이 왼쪽으로 밀려나도 빈자리가 보이지 않게 만드는 트릭

   순환 로직 (`order` 배열):
     - order[i] = 슬롯 i 에 표시 중인 EVENT_ITEMS 인덱스
     - 초기값:  [0, 1, 2, 0, 1]   ← 슬롯 3,4 는 슬롯 0,1 과 동일 (fillTail 이 보장)
     - 슬롯 1 클릭 시:
         a. 트랙을 (W_INACTIVE + GAP)px 왼쪽으로 translateX → 슬라이드 애니메이션
         b. 애니메이션 종료 후 order 를 1칸 회전 → transform 0 으로 리셋 → 썸네일 갱신
         c. 사용자 눈에는 "끝없이 이어지는" 슬라이드처럼 보임

   영상 전환:
     - HTML 에 미리 <video> 가 ITEMS 개수만큼 있고, src 교체 없이 opacity 로만 보여줍니다.
     - 비활성 영상은 currentTime = 0 + preload = 'none' 으로 리소스 절약.

   HTML 의존성:
     - #eventControl                    : 5개 버튼이 동적으로 주입될 컨테이너
     - .banner_01_video × ITEMS.length   : DOM 순서 = EVENT_ITEMS 인덱스
     - .banner_vid.banner_01             : 배너 섹션 (scrim modifier 적용)
     - .banner_contents                 : 배너 텍스트 박스 (color / shadow modifier 적용)
     - .logo_product / .banner_title / .banner_desc / .banner_date : 텍스트 슬롯
   ========================================================================== */
(function () {

    // 이벤트 배너 컨텐츠 데이터는 js/data.js 의 EVENT_ITEMS / EVENT_THUMBS 참고
    const ITEMS  = EVENT_ITEMS;
    const THUMBS = EVENT_THUMBS;

    /* ---------- 레이아웃 상수 ---------- */
    const GAP           = 8;    // 썸네일 사이 간격 (px) — css/index.css 와 동기화
    const W_INACTIVE    = 91;   // 비활성 썸네일 너비 (px) — 슬라이드 거리 계산에 사용
    const TRANSITION_MS = 500;  // 슬라이드 트랜지션 시간 (ms) — CSS와 일치

    /* ---------- DOM 캐싱 ---------- */
    const control = document.getElementById('eventControl');
    if (!control) return; // 이 섹션이 없는 페이지에서는 즉시 종료

    const videoEls   = document.querySelectorAll('.banner_01_video');
    const sectionEl  = document.querySelector('.banner_vid.banner_01');
    const contentsEl = document.querySelector('.banner_vid.banner_01 .banner_contents');
    const logoEl     = document.querySelector('.banner_vid.banner_01 .logo_product');
    const titleEl    = document.querySelector('.banner_title');
    const descEl     = document.querySelector('.banner_desc');
    const dateEl     = document.querySelector('.banner_date');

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

        // scrim: 영상 위 그래디언트 오버레이 (banner_vid--scrim-dark / --scrim-light)
        sectionEl.classList.remove('banner_vid--scrim-light', 'banner_vid--scrim-dark');
        if (item.scrim) sectionEl.classList.add('banner_vid--scrim-' + item.scrim);

        if (item.logo && logoEl) logoEl.src = item.logo;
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
        btn.className = 'banner_01_segment_btn';
        const img = document.createElement('img');
        img.className = 'banner_01_segment_thumb';
        img.alt = '';
        btn.appendChild(img);
        return btn;
    }

    // 5개 슬롯의 썸네일 src 를 현재 order 에 맞춰 한꺼번에 갱신.
    function updateThumbs() {
        for (let i = 0; i < 5; i++) {
            const img = btns[i].querySelector('.banner_01_segment_thumb');
            img.src = THUMBS[order[i]];
        }
    }


    /* ---------- 초기화 ---------- */
    function init() {
        fillTail();
        control.innerHTML = '';

        // 트랙: translateX 로 슬라이드되는 컨테이너 (버튼 5개를 가로로 담음)
        track = document.createElement('div');
        track.className = 'banner_01_segment_track';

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
        btns = track.querySelectorAll('.banner_01_segment_btn');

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


/* ==========================================================================
   BANNER_02 — Swiper 슬라이드 배너
   ========================================================================== */
new Swiper('.banner_02_carousel', {
    slidesPerView: 1,
    loop: true,
    speed: 400,
    navigation: {
        prevEl: '.banner_02 .swiper-button-prev',
        nextEl: '.banner_02 .swiper-button-next'
    },
    pagination: {
        el: '.banner_02 .swiper-pagination',
        clickable: true
    }
});
