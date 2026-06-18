/* ==========================================================================
   category.js — 카테고리 세그먼트 컴포넌트 (청소기/헤어케어/공기청정기/헤드폰/조명)

   콘텐츠 데이터는 js/category.data.js 의 CATEGORY_DATA 에 분리돼 있다.
   이 파일은 "데이터를 어떻게 화면에 그리고 움직일 것인가" 만 담당한다.

   동작 요약:
     1) 탭 버튼(.cate_segment_btn) 클릭 → 인디케이터 바를 해당 버튼 위치/너비로 이동
     2) 페이드 아웃 → CATEGORY_DATA 로 메인/제품/서브카테고리 슬롯 갱신 → 페이드 인
     3) 메인 카드는 카테고리별 modifier 클래스(cate_box_main--vacuum 등)로
        배경 이미지 같은 카테고리별 스타일을 적용한다.

   HTML 의존성:
     - 버튼:        <button class="cate_segment_btn" data-category="vacuum">
     - 메인 카드:   <div class="cate_box_main">
                      <... data-cate-title>, <... data-cate-desc>
     - 제품 카드:   <li class="cate_box"> × 3 (data-product-img / -logo / -name / -desc / -tag / -bluetooth)
     - 서브 리스트: <ul class="cate_sub"> (innerHTML 으로 통째로 갈아끼움)

   의존성: CATEGORY_DATA(category.data.js), Catalog(catalog.js) — 둘 다 먼저 로드.
   ========================================================================== */
(function () {

    if (typeof CATEGORY_DATA === 'undefined' || typeof Catalog === 'undefined') return;

    /* ---------- DOM 캐싱 ---------- */
    const indicator   = document.querySelector('.cate_segment_indicator'); // 탭 하단 슬라이딩 바
    const segment     = document.querySelector('.cate_segment');           // 탭 컨테이너 (좌표 기준점)
    const btns        = document.querySelectorAll('.cate_segment_btn');    // 탭 버튼들
    const cateBoxWrap = document.querySelector('.cate_box_wrap');          // 메인+제품카드 묶음
    const cateSub     = document.querySelector('.cate_sub');               // 서브 카테고리 리스트(ul)

    const categoryData = CATEGORY_DATA;

    // 메인 카드의 카테고리별 modifier 후보 — CATEGORY_DATA 의 key 에서 그대로 파생.
    // (카테고리를 추가/삭제해도 별도 동기화가 필요 없다.)
    const CATE_MAIN_MODIFIERS = Object.keys(categoryData);


    /* ---------- 인디케이터 ---------- */
    // 클릭된 버튼의 가로 위치·너비를 인디케이터에 그대로 복사 (CSS transition 으로 슬라이딩)
    function moveIndicator(btn) {
        const segmentRect = segment.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        indicator.style.left = (btnRect.left - segmentRect.left) + 'px';
        indicator.style.width = btnRect.width + 'px';
    }


    /* ---------- 제품 슬롯 정규화 ----------
       catalogKey 가 있으면 catalog 데이터를 base 로 깔고, 슬롯에 적힌 필드가 그 위를 덮어쓴다.
       → catalogKey 만 적은 슬롯, override 를 곁들인 슬롯, catalogKey 없는 순수 리터럴 슬롯이
         전부 같은 경로로 처리된다. */

    // 카드 로고 자리에 넣을 짧은 표시명: "다이슨/NEW" 접두어와 끝의 색상 괄호 제거
    function shortName(name) {
        return name
            .replace(/^(NEW\s+)?다이슨\s*/, '')
            .replace(/\s*\([^)]*\)\s*$/, '')
            .trim();
    }

    function resolveProduct(slot) {
        if (!slot) return null;
        const c = slot.catalogKey ? Catalog.get(slot.catalogKey) : null;
        if (slot.catalogKey && !c) return null;          // 잘못된 키 방어

        return {
            image:       slot.image       || (c ? Catalog.image(c, 400) : null),
            logo:        slot.logo        || (c && c.motifUrl) || null, // 로고 없으면 name 텍스트로 폴백
            name:        slot.name        || (c ? shortName(c.name) : ''),
            logoAlt:     slot.logoAlt     || (c ? c.name : ''),
            description: slot.description  || (c ? c.desc : '') || '',
            tag:         slot.tag || '',
            bluetooth:   slot.bluetooth,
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
            // 로고(SVG/motif)가 있으면 로고를, 없으면 제품명 텍스트를 노출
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
