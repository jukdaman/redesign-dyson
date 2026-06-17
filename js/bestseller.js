/* ==========================================================================
   bestseller.js — 베스트셀러 제품 카드 컴포넌트

   페이지에서 사용:
     <ul class="bestseller_grid" data-slides="01,02,03,04"></ul>
   data-slides 에 적은 슬롯 키(쉼표 구분)를 BESTSELLER_PRODUCTS 에서 찾아
   CATALOG_PRODUCTS 데이터와 병합해 카드를 만든다. 슬라이더 아님 — 4열 고정 그리드.

   의존성: catalog.data.js → bestseller.data.js 순으로 먼저 로드.
           카드 상단 카테고리 라벨은 catalog의 productType을 그대로 사용.
   ========================================================================== */
(function () {

    const SLOTS   = (typeof BESTSELLER_PRODUCTS !== 'undefined') ? BESTSELLER_PRODUCTS : null;
    const CATALOG = (typeof CATALOG_PRODUCTS   !== 'undefined') ? CATALOG_PRODUCTS   : null;
    if (!SLOTS || !CATALOG) return;


    /* ---------- catalog 슬롯 병합 ---------- */
    function resolve(slot) {
        const c = CATALOG[slot.catalogKey];
        if (!c) return null;

        // benefitPrice: benefit(카드 최종가) > salePrice < price 순으로 선택
        const benefitPrice = c.benefit
            || (c.salePrice && c.salePrice < c.price ? c.salePrice : null);

        // dysonImageUrl의 wid=200 → wid=400
        const image = c.dysonImageUrl
            ? c.dysonImageUrl.replace('wid=200', 'wid=400')
            : null;

        return {
            category:    c.productType,
            coupon:      slot.coupon,
            url:         c.url,
            name:        c.name,
            rating:      c.rating,
            reviewCount: c.reviewCount,
            desc:        c.desc  || null,
            price:       c.price,
            benefitPrice,
            image,
        };
    }


    /* ---------- 부분 템플릿 ---------- */
    const won = n => '₩' + Number(n).toLocaleString('ko-KR');

    function couponMarkup(coupon) {
        if (!coupon) return '';
        return `<span class="bestseller_coupon" aria-hidden="true">${coupon}</span>\n\n                    `;
    }

    function ratingMarkup(rating, count) {
        if (!rating) return '';
        return `
                        <p class="bestseller_rating">
                            <span class="bestseller_score">${rating.toFixed(1)}</span>
                            <span class="bestseller_stars" aria-hidden="true">★★★★★</span>
                            <span class="bestseller_review">리뷰 ${count}개</span>
                        </p>`;
    }

    function priceMarkup(price, benefit) {
        const main = `<p class="bestseller_price">${won(price)}</p>`;
        if (!benefit) return main;
        return main + `\n                        <p class="bestseller_benefit">최대혜택가 ${won(benefit)}</p>`;
    }

    function productVisual(p) {
        if (p.image) {
            return `<img src="${p.image}" alt="${p.name}" class="bestseller_img" loading="lazy" decoding="async">`;
        }
        return `<span class="ph bestseller_ph" aria-hidden="true"></span>`;
    }


    /* ---------- 카드 한 장 템플릿 ---------- */
    function cardMarkup(p) {
        return `
                <li class="bestseller_box">
                    ${couponMarkup(p.coupon)}<div class="bestseller_product">
                        <a href="${p.url}" class="overlay_click"></a>
                        ${productVisual(p)}
                    </div>

                    <div class="bestseller_contents">
                        <p class="contents_article_small bestseller_category">${p.category}</p>
                        <a href="${p.url}" class="contents_title_medium bestseller_name">${p.name}</a>
                        ${ratingMarkup(p.rating, p.reviewCount)}
                        ${p.desc ? `<p class="contents_article_small bestseller_desc">${p.desc}</p>` : ''}
                        ${priceMarkup(p.price, p.benefitPrice)}
                    </div>

                    <span class="bestseller_corner" aria-hidden="true"></span>
                </li>`;
    }


    /* ---------- 렌더 ---------- */
    document.querySelectorAll('.bestseller_grid[data-slides]').forEach(root => {
        const keys = root.dataset.slides.split(',').map(s => s.trim()).filter(Boolean);
        root.innerHTML = keys
            .map(key => {
                const slot = SLOTS[key];
                if (!slot) return '';
                const p = resolve(slot);
                return p ? cardMarkup(p) : '';
            })
            .join('');
    });

})();
