/* ==========================================================================
   main.js — 인덱스 페이지 인터랙션 로직

   콘텐츠 데이터(문구·이미지)는 js/data.js 에 분리되어 있습니다.
   이 파일은 "데이터를 어떻게 화면에 그리고 움직일 것인가" 를 담당합니다.

   구성:
     1. GNB                — 스크롤 시 헤더 줄어들기
     2. CATEGORY_SEGMENT   — 카테고리 탭 전환 (인디케이터 + 페이드 렌더링)

   ※ 영상 쇼케이스(showcase)는 컴포넌트로 분리됨 → js/showcase.data.js + js/showcase.js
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


    /* ---------- 제품 슬롯 정규화 ----------
       catalogKey 방식이면 catalog.data.js에서 image·name·desc를 resolve하고,
       리터럴 방식이면 그대로 반환한다. */
    const CATALOG = (typeof CATALOG_PRODUCTS !== 'undefined') ? CATALOG_PRODUCTS : null;

    // 카드 로고 자리에 넣을 짧은 표시명: "다이슨/NEW" 접두어와 끝의 색상 괄호 제거
    function shortName(name) {
        return name
            .replace(/^(NEW\s+)?다이슨\s*/, '')
            .replace(/\s*\([^)]*\)\s*$/, '')
            .trim();
    }

    function resolveProduct(slot) {
        if (!slot) return null;
        if (!slot.catalogKey) return slot;            // 리터럴 방식
        const c = CATALOG && CATALOG[slot.catalogKey];
        if (!c) return null;
        const image = c.dysonImageUrl
            ? c.dysonImageUrl.replace('wid=200', 'wid=400')
            : null;
        return {
            image,
            logo: c.motifUrl || null,                 // motif 로고가 있으면 사용, 없으면 제품명 텍스트
            name: shortName(c.name),                  // 로고 없을 때 폴백 (1줄)
            logoAlt: c.name,                          // 로고/이미지 alt는 전체 제품명
            description: c.desc || '',
            tag: slot.tag || '',
            bluetooth: slot.bluetooth,
        };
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
            const product = resolveProduct(category.products[idx]);
            if (!product) return;

            const imgEl    = card.querySelector('[data-product-img]');
            const logoEl   = card.querySelector('[data-product-logo]');
            const logoLink = logoEl ? logoEl.closest('a') : null;
            const nameEl   = card.querySelector('[data-product-name]');
            const descEl   = card.querySelector('[data-product-desc]');
            const tagEl    = card.querySelector('[data-product-tag]');
            const btEl     = card.querySelector('[data-product-bluetooth]');

            if (imgEl)  { imgEl.src  = product.image; imgEl.alt  = product.logoAlt; }
            // 로고 SVG가 있으면 로고를, 없으면(실제 catalog 제품) 제품명 텍스트를 노출
            if (product.logo) {
                if (logoLink) logoLink.hidden = false;
                if (logoEl)   { logoEl.src = product.logo; logoEl.alt = product.logoAlt; }
                if (nameEl)   nameEl.hidden = true;
            } else {
                if (logoLink) logoLink.hidden = true;
                if (nameEl)   { nameEl.hidden = false; nameEl.textContent = product.name || ''; }
            }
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
