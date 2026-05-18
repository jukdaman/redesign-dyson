const gnb = document.querySelector('.gnb');
const mainImg = document.querySelector('.main_img video');

window.addEventListener('scroll', () => {
    gnb.classList.toggle('gnb--compact', window.scrollY > mainImg.offsetHeight);
});

// Category segment sliding indicator
(function () {
    const indicator = document.querySelector('.cate_segment_indicator');
    const segment = document.querySelector('.cate_segment');
    const btns = document.querySelectorAll('.cate_segment_btn');
    const cateBoxWrap = document.querySelector('.cate_box_wrap');
    const cateSub = document.querySelector('.cate_sub');

    const categoryData = {
        vacuum: {
            title: '청소기',
            mainImage: 'images/category_main_img_vacuum.jpg',
            description: '강력한 흡입력과 지능형 먼지 감지 기술로 집 안 곳곳을 더 위생적으로 청소하세요.',
            products: [
                {
                    image: 'images/product_vacuum_gen5detect_01.png',
                    logo: 'images/logo_gen5detect.svg',
                    logoAlt: 'Gen5detect',
                    description: '다이슨의 가장 강력한 무선 청소기. 보이지 않는 먼지까지 감지합니다.',
                    tag: '*레이저 먼지 감지 기술<br>*카드사 최대 12개월 무이자 할부 혜택',
                    bluetooth: false
                },
                {
                    image: 'images/product_vacuum_v15_detect_01.png',
                    logo: 'images/logo_v15_detect.svg',
                    logoAlt: 'V15 Detect',
                    description: '먼지의 양과 크기를 실시간으로 측정해 청소 결과를 보여줍니다.',
                    tag: '*헤파 필터레이션<br>*무료 배송 및 반품 혜택',
                    bluetooth: false
                },
                {
                    image: 'images/product_vacuum_v12_detect_slim_01.png',
                    logo: 'images/logo_v12_detect_slim.svg',
                    logoAlt: 'V12 Detect Slim',
                    description: '가벼운 무게와 강력한 성능으로 매일의 청소를 더 편하게.',
                    tag: '*간편한 버튼식 작동<br>*카드사 최대 12개월 무이자 할부 혜택',
                    bluetooth: false
                }
            ],
            subCategories: [
                { title: '모든 제품 보기', image: 'images/cate_sub_vacuum_all.jpg' },
                { title: '무선 청소기', image: 'images/cate_sub_vacuum_cordless.jpg' },
                { title: '물 청소기', image: 'images/cate_sub_vacuum_wet.jpg' },
                { title: '로봇 청소기', image: 'images/cate_sub_vacuum_robot.jpg' },
                { title: '펫 케어', image: 'images/cate_sub_vacuum_pet.jpg' },
                { title: '액세서리', image: 'images/cate_sub_vacuum_accessories.jpg' }
            ]
        },
        haircare: {
            title: '헤어케어',
            mainImage: 'images/category_main_img_haircare.jpg',
            description: '헤어 드라이어, 스타일러, 스트레이트너, 헤어 에센셜 케어 제품과 액세서리로 구성된 전체 제품군을 구매하세요.',
            products: [
                {
                    image: 'images/product_airwrap_coanda2x_01.png',
                    logo: 'images/logo_airwrap_coanda2x.svg',
                    logoAlt: 'Airwrap Coanda2x',
                    description: '완벽한 컬, 더 빠른 드라이, 이제는 스트레이트까지.<br>과도한 열 손상 없이.',
                    tag: '*스페셜 각인 서비스<br>*카드사 최대 12개월 무이자 할부 혜택',
                    bluetooth: true
                },
                {
                    image: 'images/product_airwrap_id_01.png',
                    logo: 'images/logo_airwrap_id.svg',
                    logoAlt: 'Airwrap i.d.',
                    description: '나만의 모발 프로필에 맞춰 자동으로 완성하는 맞춤 스타일링.',
                    tag: '*MyDyson 앱 연동<br>*카드사 최대 12개월 무이자 할부 혜택',
                    bluetooth: true
                },
                {
                    image: 'images/product_airwrap_origin_01.png',
                    logo: 'images/logo_airwrap_origin.svg',
                    logoAlt: 'Airwrap Origin',
                    description: '코안다 효과로 다양한 스타일을 완성하는 오리지널 멀티 스타일러.',
                    tag: '*스페셜 각인 서비스<br>*무료 배송 및 반품 혜택',
                    bluetooth: false
                }
            ],
            subCategories: [
                { title: '모든 제품 보기', image: 'images/cate_sub_haircare_all.jpg' },
                { title: '드라이어', image: 'images/cate_sub_haircare_dryer.jpg' },
                { title: '스트레이트너', image: 'images/cate_sub_haircare_straightener.jpg' },
                { title: '스타일러', image: 'images/cate_sub_haircare_styler.jpg' },
                { title: '에센셜 케어', image: 'images/cate_sub_haircare_essential.jpg' },
                { title: '액세서리', image: 'images/cate_sub_haircare_accesories.jpg' },
                { title: '프로페셔널', image: 'images/cate_sub_haircare_pro.jpg' }
            ]
        },
        airpurifier: {
            title: '공기청정기',
            mainImage: 'images/category_main_img_airpurifier.jpg',
            description: '실내 공기질을 자동으로 감지하고 정화해 사계절 내내 쾌적한 환경을 유지하세요.',
            products: [
                {
                    image: 'images/product_airpurifier_big_quiet_01.png',
                    logo: 'images/logo_big_quiet.svg',
                    logoAlt: 'Big+Quiet',
                    description: '넓은 공간을 조용하고 강력하게 정화하는 대형 공기청정기.',
                    tag: '*포름알데히드 감지 및 분해<br>*카드사 최대 12개월 무이자 할부 혜택',
                    bluetooth: true
                },
                {
                    image: 'images/product_airpurifier_hot_cool_01.png',
                    logo: 'images/logo_purifier_hot_cool.svg',
                    logoAlt: 'Purifier Hot+Cool',
                    description: '공기청정, 온풍, 선풍 기능을 하나로 갖춘 사계절 솔루션.',
                    tag: '*헤파 H13 등급 필터<br>*무료 배송 및 반품 혜택',
                    bluetooth: true
                },
                {
                    image: 'images/product_airpurifier_cool_01.png',
                    logo: 'images/logo_purifier_cool.svg',
                    logoAlt: 'Purifier Cool',
                    description: '깨끗하게 정화된 공기를 방 안 전체로 순환시킵니다.',
                    tag: '*실시간 공기질 LCD 표시<br>*카드사 최대 12개월 무이자 할부 혜택',
                    bluetooth: true
                }
            ],
            subCategories: [
                { title: '모든 제품 보기', image: 'images/cate_sub_airpurifier_all.jpg' },
                { title: '공기청정기', image: 'images/cate_sub_airpurifier_purifier.jpg' },
                { title: '온풍 공기청정기', image: 'images/cate_sub_airpurifier_hot_cool.jpg' },
                { title: '가습 공기청정기', image: 'images/cate_sub_airpurifier_humidify.jpg' },
                { title: '필터', image: 'images/cate_sub_airpurifier_filter.jpg' }
            ]
        },
        headphone: {
            title: '헤드폰',
            mainImage: 'images/category_main_img_headphone.jpg',
            description: '몰입감 있는 사운드와 액티브 노이즈 캔슬링으로 음악을 더 깊게 경험하세요.',
            products: [
                {
                    image: 'images/product_headphone_ontrac_01.png',
                    logo: 'images/logo_ontrac.svg',
                    logoAlt: 'OnTrac',
                    description: '고음질 오디오와 강력한 노이즈 캔슬링을 갖춘 무선 헤드폰.',
                    tag: '*최대 55시간 재생<br>*카드사 최대 12개월 무이자 할부 혜택',
                    bluetooth: true
                },
                {
                    image: 'images/product_headphone_zone_01.png',
                    logo: 'images/logo_zone.svg',
                    logoAlt: 'Zone',
                    description: '다이슨 오디오 기술로 선명하고 균형 잡힌 사운드를 제공합니다.',
                    tag: '*액티브 노이즈 캔슬링<br>*무료 배송 및 반품 혜택',
                    bluetooth: true
                },
                {
                    image: 'images/product_headphone_accessory_01.png',
                    logo: 'images/logo_headphone_accessory.svg',
                    logoAlt: 'Headphone Accessories',
                    description: '이어 쿠션과 캡으로 나만의 헤드폰 스타일을 완성하세요.',
                    tag: '*커스터마이징 액세서리<br>*공식몰 단독 구성',
                    bluetooth: false
                }
            ],
            subCategories: [
                { title: '모든 제품 보기', image: 'images/cate_sub_headphone_all.jpg' },
                { title: '무선 헤드폰', image: 'images/cate_sub_headphone_wireless.jpg' },
                { title: '노이즈 캔슬링', image: 'images/cate_sub_headphone_noise_canceling.jpg' },
                { title: '이어 쿠션', image: 'images/cate_sub_headphone_ear_cushion.jpg' },
                { title: '케이스', image: 'images/cate_sub_headphone_case.jpg' }
            ]
        },
        lighting: {
            title: '조명',
            mainImage: 'images/category_main_img_lighting.jpg',
            description: '작업, 휴식, 집중에 맞춰 자연광에 가까운 빛을 제공하는 다이슨 조명을 만나보세요.',
            products: [
                {
                    image: 'images/product_lighting_solarcycle_morph_01.png',
                    logo: 'images/logo_solarcycle_morph.svg',
                    logoAlt: 'Solarcycle Morph',
                    description: '시간대에 따라 색온도와 밝기를 지능적으로 조절하는 조명.',
                    tag: '*자연광 추적 알고리즘<br>*카드사 최대 12개월 무이자 할부 혜택',
                    bluetooth: true
                },
                {
                    image: 'images/product_lighting_lightcycle_desk_01.png',
                    logo: 'images/logo_lightcycle_desk.svg',
                    logoAlt: 'Lightcycle Desk',
                    description: '눈의 피로를 줄이고 집중을 돕는 데스크 조명.',
                    tag: '*정밀한 밝기 조절<br>*무료 배송 및 반품 혜택',
                    bluetooth: true
                },
                {
                    image: 'images/product_lighting_lightcycle_floor_01.png',
                    logo: 'images/logo_lightcycle_floor.svg',
                    logoAlt: 'Lightcycle Floor',
                    description: '공간 전체에 맞춘 편안한 빛으로 생활 패턴을 지원합니다.',
                    tag: '*간접 조명 모드<br>*카드사 최대 12개월 무이자 할부 혜택',
                    bluetooth: true
                }
            ],
            subCategories: [
                { title: '모든 제품 보기', image: 'images/cate_sub_lighting_all.jpg' },
                { title: '데스크 조명', image: 'images/cate_sub_lighting_desk.jpg' },
                { title: '플로어 조명', image: 'images/cate_sub_lighting_floor.jpg' },
                { title: '액세서리', image: 'images/cate_sub_lighting_accessories.jpg' }
            ]
        }
    };

    function moveIndicator(btn) {
        const segmentRect = segment.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        indicator.style.left = (btnRect.left - segmentRect.left) + 'px';
        indicator.style.width = btnRect.width + 'px';
    }

    function createProductBox(product) {
        const bluetoothIcon = product.bluetooth
            ? '<img src="images/icon_bluetooth_blue.svg" alt="블루투스" class="cate_box_bluetooth">'
            : '';

        return `
            <div class="cate_box">
                <div class="cate_box_product">
                    <a href="#" class="overlay_click"></a>

                    ${bluetoothIcon}

                    <img src="${product.image}" alt="${product.logoAlt}" class="cate_box_img">
                </div>


                <div class="cate_box_contents">
                    <a href="#"><img src="${product.logo}" alt="${product.logoAlt}" class="cate_box_logo"></a>

                    <p class="contents_article_medium">
                        ${product.description}
                    </p>

                    <p class="contents_article_small category_box_tag">
                        ${product.tag}
                    </p>
                </div>

                <span class="cate_box_corner"></span>
            </div>
        `;
    }

    function renderCategory(categoryKey) {
        const category = categoryData[categoryKey];

        if (!category || !cateBoxWrap) return;

        cateBoxWrap.innerHTML = `
            <div class="cate_box_main" style="background-image: url(${category.mainImage});">
                <a href="#" class="overlay_click"></a>

                <p class="cate_box_main_title">
                    ${category.title}<span class="chevron"></span>
                </p>

                <p class="contents_article_medium">
                    ${category.description}
                </p>
            </div>

            ${category.products.map(createProductBox).join('')}
        `;

        renderSubCategories(category.subCategories);
    }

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

    const FADE_DURATION = 100;
    let fadeTimer = null;

    function switchCategory(categoryKey) {
        if (!cateBoxWrap) {
            renderCategory(categoryKey);
            return;
        }

        if (fadeTimer) clearTimeout(fadeTimer);

        cateBoxWrap.classList.add('is-fading');
        if (cateSub) cateSub.classList.add('is-fading');

        fadeTimer = setTimeout(() => {
            renderCategory(categoryKey);
            cateBoxWrap.classList.add('is-fading-in');
            if (cateSub) cateSub.classList.add('is-fading-in');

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

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('is-active')) return;
            btns.forEach(b => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            moveIndicator(btn);
            switchCategory(btn.dataset.category);
        });
    });

    const activeBtn = document.querySelector('.cate_segment_btn.is-active');
    if (activeBtn) {
        moveIndicator(activeBtn);
        renderCategory(activeBtn.dataset.category);
    }
})();


// Event segment control (video + banner slider)
(function () {
    var ITEMS = [
        {
            title: '다이슨 블라썸 위크: 에어랩 i.d.',
            desc: '다이슨 스타일리스트와 함께하는 블라썸 위크 마지막 라이브.<br>59만원대 에어랩 i.d. 사은품 2종과 스타일링 꿀팁까지!',
            date: '5일 후 • 2026년 4월 13일 오후 8:00'
        },
        {
            title: '에어랩 코안다 2.0 라이브 시연',
            desc: '코안다 2.0 신기능을 다이슨 엔지니어가 직접 시연합니다.<br>실시간 Q&A 진행.',
            date: '12일 후 • 2026년 4월 20일 오후 7:00'
        },
        {
            title: '다이슨 V15 청소기 신제품 발표',
            desc: '레이저 디텍트 기술의 새로운 진화.<br>국내 최초 공개 데모.',
            date: '19일 후 • 2026년 4월 27일 오후 6:00'
        }
    ];

    var GAP = 8;
    var W_ACTIVE = 210;
    var W_INACTIVE = 91;
    var TRANSITION_MS = 500;

    var control = document.getElementById('eventControl');
    if (!control) return;

    var videoEls = document.querySelectorAll('.event_01_video');
    var titleEl = document.querySelector('.event_title');
    var descEl  = document.querySelector('.event_desc');
    var dateEl  = document.querySelector('.event_date');
    var activeVideoIdx = 0;

    // 5개 슬롯: [0]=활성, [1][2]=비활성(보임), [3][4]=유령(숨김)
    var order = [0, 1, 2, 0, 1];
    var isAnimating = false;
    var track, btns;

    function fillTail() {
        order[3] = order[0];
        order[4] = order[1];
    }

    // src 교체 없이 opacity로만 전환 — 비활성 영상은 처음으로 되돌림
    function switchVideo(itemIdx) {
        videoEls[activeVideoIdx].classList.remove('is-active');
        videoEls[activeVideoIdx].pause();
        videoEls[activeVideoIdx].currentTime = 0;
        videoEls[activeVideoIdx].preload = 'none';
        videoEls[itemIdx].preload = 'auto';
        videoEls[itemIdx].classList.add('is-active');
        videoEls[itemIdx].play().catch(function () {});
        activeVideoIdx = itemIdx;
    }

    function updateBanner(itemIdx) {
        var item = ITEMS[itemIdx];
        titleEl.textContent = item.title;
        descEl.innerHTML = item.desc;
        dateEl.textContent = item.date;
    }

    function togglePlayPause() {
        var v = videoEls[activeVideoIdx];
        if (v.paused) {
            v.play().catch(function () {});
            btns[0].classList.remove('is-paused');
        } else {
            v.pause();
            btns[0].classList.add('is-paused');
        }
    }

    var THUMBS = [
        'images/event_01_thumb_01.jpg',
        'images/event_01_thumb_02.jpg',
        'images/event_01_thumb_03.jpg'
    ];

    // 썸네일 사전 디코딩 — src 교체 시 빈 프레임 방지
    THUMBS.forEach(function (src) {
        var pre = new Image();
        pre.src = src;
    });

    function makeBtn() {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'event_01_segment_btn';
        var img = document.createElement('img');
        img.className = 'event_01_segment_thumb';
        img.alt = '';
        btn.appendChild(img);
        return btn;
    }

    function updateThumbs() {
        for (var i = 0; i < 5; i++) {
            var img = btns[i].querySelector('.event_01_segment_thumb');
            img.src = THUMBS[order[i]];
        }
    }

    function init() {
        fillTail();
        control.innerHTML = '';
        track = document.createElement('div');
        track.className = 'event_01_segment_track';

        for (var i = 0; i < 5; i++) {
            var btn = makeBtn();
            // 유령 슬롯은 처음부터 보이지 않도록, 초기 트랜지션도 차단
            if (i >= 3) {
                btn.style.transition = 'none';
                btn.style.opacity = '0';
            }
            track.appendChild(btn);
        }

        control.appendChild(track);
        btns = track.querySelectorAll('.event_01_segment_btn');

        // 첫 로드 시 width 트랜지션 방지
        btns[0].style.transition = 'none';
        btns[0].classList.add('is-active');
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                btns[0].style.transition = '';
                btns[3].style.transition = '';
                btns[4].style.transition = '';
            });
        });

        btns[0].onclick = function () { if (!isAnimating) togglePlayPause(); };
        btns[1].onclick = function () { if (!isAnimating) slide(1); };
        btns[2].onclick = function () { if (!isAnimating) slide(2); };

        updateThumbs();
        updateBanner(order[0]);
    }

    function slide(clickedPos) {
        isAnimating = true;
        control.classList.add('is-animating');

        for (var i = 0; i < clickedPos; i++) {
            btns[i].style.opacity = '0';
        }
        btns[0].classList.remove('is-active');
        btns[clickedPos].classList.add('is-active');

        var shift = clickedPos * (W_INACTIVE + GAP);
        track.style.transform = 'translateX(-' + shift + 'px)';

        switchVideo(order[clickedPos]);
        updateBanner(order[clickedPos]);

        // 이동 후 슬롯 1~2 위치로 진입하는 유령버튼만 fade in
        for (var j = 3; j < 5; j++) {
            var destSlot = j - clickedPos;
            if (destSlot === 1 || destSlot === 2) {
                btns[j].style.opacity = '1';
            }
        }

        setTimeout(function () {
            var removed = order.splice(0, clickedPos);
            order = order.concat(removed);
            fillTail();

            track.style.transition = 'none';
            track.style.transform = 'translateX(0)';

            for (var i = 0; i < 5; i++) {
                btns[i].style.transition = 'none';
                btns[i].classList.add('no-icon-trans');
                btns[i].classList.remove('is-active');
                btns[i].classList.remove('is-paused');
                btns[i].style.opacity = '1';
            }
            updateThumbs();
            btns[0].classList.add('is-active');
            btns[3].style.opacity = '0';
            btns[4].style.opacity = '0';

            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    track.style.transition = '';
                    for (var i = 0; i < 5; i++) {
                        btns[i].style.transition = '';
                        btns[i].classList.remove('no-icon-trans');
                    }
                    control.classList.remove('is-animating');
                    isAnimating = false;
                });
            });
        }, TRANSITION_MS + 50);
    }

    init();
})();

