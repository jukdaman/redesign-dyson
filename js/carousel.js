/* ==========================================================================
   carousel.js — 가로형 이미지 캐러셀 컴포넌트 (틀)

   페이지에서 사용:
     <section class="carousel" data-slides="supersonic,amino,omega"></section>
   data-slides 에 적은 이름표(쉼표 구분, 순서대로)를 carousel.data.js 의
   CAROUSEL_SLIDES 에서 찾아 슬라이드를 만들고 Swiper 를 띄운다.

   같은 페이지에 여러 개 둬도 되며(각자 data-slides), 인스턴스별로 독립 동작한다.

   의존성: Swiper(전역), CAROUSEL_SLIDES(carousel.data.js) — 둘 다 먼저 로드.
   ========================================================================== */
(function () {

    const SLIDES = (typeof CAROUSEL_SLIDES !== 'undefined') ? CAROUSEL_SLIDES : null;
    if (!SLIDES) return;


    /* ---------- 슬라이드 한 장 템플릿 ---------- */
    function logoMarkup(logo) {
        if (!logo) return '';
        if (logo.type === 'text') return `<p class="carousel_logo_text">${logo.text}</p>`;
        return `<img src="${logo.src}" class="logo_product" alt="${logo.alt || ''}">`;
    }

    function buttonsMarkup(buttons) {
        return (buttons || [])
            .map(b => `<a href="#" class="${b.kind}">${b.label}</a>`)
            .join('\n                            ');
    }

    function slideMarkup(name, s) {
        const date = s.date
            ? `<p class="contents_article_small banner_date">${s.date}</p>\n\n                            `
            : '';
        return `
                <div class="swiper-slide carousel_slide carousel_slide--${name}">
                    <div class="carousel_subject"></div>

                    <div class="banner_contents banner_contents--${s.variant}">
                        <div class="banner_title_wrap">
                            ${logoMarkup(s.logo)}
                            <p class="contents_title_xlarge banner_title">${s.title}</p>
                            <p class="contents_article_medium banner_desc">${s.desc}</p>
                        </div>

                        <div class="banner_lower_wrap">
                            ${date}<div class="banner_btn_wrap">
                            ${buttonsMarkup(s.buttons)}
                            </div>
                        </div>
                    </div>
                </div>`;
    }


    /* ---------- 렌더 + Swiper 초기화 ---------- */
    function renderCarousel(root, slideNames) {
        const slides = slideNames
            .map(name => SLIDES[name] ? slideMarkup(name, SLIDES[name]) : '')
            .join('');

        root.innerHTML = `
            <div class="swiper carousel_swiper">
                <div class="swiper-wrapper">${slides}
                </div>

                <div class="swiper-button-prev"><span class="chevron chevron--left"></span></div>
                <div class="swiper-button-next"><span class="chevron"></span></div>

                <div class="swiper-pagination"></div>
            </div>`;

        new Swiper(root.querySelector('.carousel_swiper'), {
            slidesPerView: 1,
            loop: true,
            speed: 400,
            navigation: {
                prevEl: root.querySelector('.swiper-button-prev'),
                nextEl: root.querySelector('.swiper-button-next')
            },
            pagination: {
                el: root.querySelector('.swiper-pagination'),
                clickable: true
            }
        });
    }


    /* ---------- 페이지의 모든 carousel 인스턴스 렌더 ---------- */
    document.querySelectorAll('.carousel[data-slides]').forEach(root => {
        const names = root.dataset.slides.split(',').map(s => s.trim()).filter(Boolean);
        renderCarousel(root, names);
    });

})();
