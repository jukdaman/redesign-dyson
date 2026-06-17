/* ==========================================================================
   bestseller.js — 베스트셀러 제품 카드 컴포넌트 (틀)

   페이지에서 사용:
     <ul class="bestseller_grid" data-slides="01,02,03,04"></ul>
   data-slides 에 적은 이름표(쉼표 구분, 순서대로)를 bestseller.data.js 의
   BESTSELLER_PRODUCTS 에서 찾아 카드를 만든다. 슬라이더 아님 — 4열 고정 그리드.

   의존성: BESTSELLER_PRODUCTS(bestseller.data.js) — 먼저 로드.
   ========================================================================== */
(function () {

    const PRODUCTS = (typeof BESTSELLER_PRODUCTS !== 'undefined') ? BESTSELLER_PRODUCTS : null;
    if (!PRODUCTS) return;


    /* ---------- 부분 템플릿 ---------- */
    const won = n => '₩' + Number(n).toLocaleString('ko-KR');

    function couponMarkup(coupon) {
        if (!coupon) return '';
        return `<span class="bestseller_coupon" aria-hidden="true">${coupon}</span>\n\n                    `;
    }

    function ratingMarkup(rating, count) {
        const score = rating.toFixed(1);
        return `
                        <p class="bestseller_rating">
                            <span class="bestseller_score">${score}</span>
                            <span class="bestseller_stars" aria-hidden="true">★★★★★</span>
                            <span class="bestseller_review">리뷰 ${count}개</span>
                        </p>`;
    }

    function priceMarkup(price, benefit) {
        const main = `<p class="bestseller_price">${won(price)}</p>`;
        if (!benefit) return main;
        return main + `\n                        <p class="bestseller_benefit">최대혜택가 ${won(benefit)}</p>`;
    }

    function productVisual(num, p) {
        if (p.image) {
            return `<img src="${p.image}" alt="${p.name}" class="bestseller_img" loading="lazy" decoding="async">`;
        }
        return `<span class="ph bestseller_ph" aria-hidden="true" style="--ph: ${p.color}">${num}</span>`;
    }

    /* ---------- 카드 한 장 템플릿 ---------- */
    function cardMarkup(num, p) {
        return `
                <li class="bestseller_box">
                    ${couponMarkup(p.coupon)}<div class="bestseller_product">
                        <a href="#" class="overlay_click"></a>
                        ${productVisual(num, p)}
                    </div>

                    <div class="bestseller_contents">
                        <p class="contents_article_small bestseller_category">${p.category}</p>
                        <a href="#" class="contents_title_medium bestseller_name">${p.name}</a>
                        ${ratingMarkup(p.rating, p.reviewCount)}
                        <p class="contents_article_small bestseller_desc">${p.desc}</p>
                        ${priceMarkup(p.price, p.benefitPrice)}
                    </div>

                    <span class="bestseller_corner" aria-hidden="true"></span>
                </li>`;
    }


    /* ---------- 렌더 ---------- */
    document.querySelectorAll('.bestseller_grid[data-slides]').forEach(root => {
        const names = root.dataset.slides.split(',').map(s => s.trim()).filter(Boolean);
        root.innerHTML = names
            .map(name => PRODUCTS[name] ? cardMarkup(name, PRODUCTS[name]) : '')
            .join('');
    });

})();
