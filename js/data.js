/* ==========================================================================
   data.js — 페이지에 표시되는 콘텐츠 데이터

   여기에 정의된 값은 main.js 의 렌더링 로직이 읽어서 화면에 그립니다.
   문구/이미지/순서만 바꾸고 싶다면 이 파일만 수정하세요.
   (HTML 구조나 CSS 클래스를 추가/변경할 일이 아닐 때는 main.js 를 열 필요가 없습니다.)

   ※ 이 파일은 main.js 보다 먼저 로드되어야 합니다. (index.html 의 <script> 순서 참고)
   ========================================================================== */


/* ==========================================================================
   CATEGORY_DATA — 카테고리 세그먼트(청소기/헤어케어/공기청정기/헤드폰/조명) 데이터

   key (vacuum, haircare, ...) 는 HTML 의 버튼 data-category 속성과 1:1로 매칭됩니다.
     예) <button class="cate_segment_btn" data-category="haircare"> ... </button>
   새 카테고리를 추가하려면:
     1) 아래 객체에 새 key 를 추가하고
     2) index.html 의 .cate_segment 안에 동일한 data-category 값을 가진 버튼을 추가하고
     3) CATE_MAIN_MODIFIERS 배열(main.js)에도 같은 key 를 추가해야 합니다.

   각 카테고리 필드:
     - title         : 메인 카드 상단 제목 (텍스트)
     - description   : 메인 카드 본문 설명 (텍스트, 줄바꿈 불가)
     - products      : 우측 3개 제품 카드 (배열 길이는 반드시 3 — 레이아웃 고정)
     - subCategories : 하단 서브 카테고리 리스트 (길이 가변)

   products[] 항목 필드:
     - image       : 제품 이미지 경로 (PNG 권장, 누끼컷)
     - logo        : 제품 로고 SVG 경로
     - logoAlt     : 이미지/로고 alt 텍스트 (스크린리더용)
     - description : 카드 설명 — 줄바꿈은 <br> 사용 가능 (innerHTML 로 주입됨)
     - tag         : 혜택 태그 — 줄바꿈 <br> 사용 가능
     - bluetooth   : true 면 카드 우상단에 블루투스 아이콘 노출, false 면 숨김

   subCategories[] 항목 필드:
     - title : 텍스트 라벨
     - image : 썸네일 배경 이미지 경로 (JPG)
   ========================================================================== */
const CATEGORY_DATA = {

    /* ---------- 청소기 ---------- */
    vacuum: {
        title: '청소기',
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
            { title: '무선 청소기',     image: 'images/cate_sub_vacuum_cordless.jpg' },
            { title: '물 청소기',       image: 'images/cate_sub_vacuum_wet.jpg' },
            { title: '로봇 청소기',     image: 'images/cate_sub_vacuum_robot.jpg' },
            { title: '펫 케어',         image: 'images/cate_sub_vacuum_pet.jpg' },
            { title: '액세서리',        image: 'images/cate_sub_vacuum_accessories.jpg' }
        ]
    },

    /* ---------- 헤어케어 ---------- */
    haircare: {
        title: '헤어케어',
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
            { title: '드라이어',       image: 'images/cate_sub_haircare_dryer.jpg' },
            { title: '스트레이트너',   image: 'images/cate_sub_haircare_straightener.jpg' },
            { title: '스타일러',       image: 'images/cate_sub_haircare_styler.jpg' },
            { title: '에센셜 케어',    image: 'images/cate_sub_haircare_essential.jpg' },
            { title: '액세서리',       image: 'images/cate_sub_haircare_accesories.jpg' },
            { title: '프로페셔널',     image: 'images/cate_sub_haircare_pro.jpg' }
        ]
    },

    /* ---------- 공기청정기 ---------- */
    airpurifier: {
        title: '공기청정기',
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
            { title: '모든 제품 보기',   image: 'images/cate_sub_airpurifier_all.jpg' },
            { title: '공기청정기',       image: 'images/cate_sub_airpurifier_purifier.jpg' },
            { title: '온풍 공기청정기',  image: 'images/cate_sub_airpurifier_hot_cool.jpg' },
            { title: '가습 공기청정기',  image: 'images/cate_sub_airpurifier_humidify.jpg' },
            { title: '필터',             image: 'images/cate_sub_airpurifier_filter.jpg' }
        ]
    },

    /* ---------- 헤드폰 ---------- */
    headphone: {
        title: '헤드폰',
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
            { title: '무선 헤드폰',    image: 'images/cate_sub_headphone_wireless.jpg' },
            { title: '노이즈 캔슬링',  image: 'images/cate_sub_headphone_noise_canceling.jpg' },
            { title: '이어 쿠션',      image: 'images/cate_sub_headphone_ear_cushion.jpg' },
            { title: '케이스',         image: 'images/cate_sub_headphone_case.jpg' }
        ]
    },

    /* ---------- 조명 ---------- */
    lighting: {
        title: '조명',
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
            { title: '데스크 조명',    image: 'images/cate_sub_lighting_desk.jpg' },
            { title: '플로어 조명',    image: 'images/cate_sub_lighting_floor.jpg' },
            { title: '액세서리',       image: 'images/cate_sub_lighting_accessories.jpg' }
        ]
    }
};


/* ==========================================================================
   EVENT_ITEMS — 이벤트 영상 배너(상단 큰 비디오 배너) 슬라이드 데이터

   배열 길이는 반드시 3 (썸네일 슬롯이 3개로 고정되어 있음).
   배열 순서 = 화면 표시 순서 = 영상(<video class="banner_01_video">)의 DOM 순서.
   즉, EVENT_ITEMS[0] 은 첫 번째 <video> 와 짝지어집니다.

   각 항목 필드:
     - title  : 배너 큰 제목 (텍스트)
     - desc   : 배너 본문 — 줄바꿈 <br> 사용 가능 (innerHTML 로 주입됨)
     - date   : 일정 텍스트 (그대로 출력)
     - color  : 글자 색상 오버라이드
                  'dark'  → 어두운 글자 (밝은 배경 영상일 때)
                  'light' → 밝은 글자  (어두운 배경 영상일 때)
                  null    → 기본값 유지
     - shadow : 텍스트 그림자 오버라이드
                  'dark'  → 어두운 그림자 (밝은 글자 보조)
                  'light' → 밝은 그림자  (어두운 글자 보조)
                  null    → 그림자 없음
     - scrim  : 영상 위에 깔리는 그래디언트 오버레이
                  'dark'  → 어두운 스크림
                  'light' → 밝은 스크림
                  null    → 스크림 없음
     - logo   : 배너 좌상단 제품/이벤트 로고 SVG 경로
   ========================================================================== */
const EVENT_ITEMS = [
    {
        title:  '다이슨 블라썸 위크: 에어랩 i.d.',
        desc:   '다이슨 스타일리스트와 함께하는 블라썸 위크 마지막 라이브. <br>59만원대 에어랩 i.d. 사은품 2종과 스타일링 꿀팁까지!',
        date:   '5일 후 • 2026년 4월 13일 오후 8:00',
        color:  null,
        shadow: 'light',
        scrim:  null,
        logo:   'images/logo_dyson_live.svg'
    },
    {
        title:  '완전히 새로워진 멀티 스타일러',
        desc:   '완벽한 컬. 더 빠른 드라이. 이제는 스트레이트까지. <br>과도한 열 손상 없이.¹',
        date:   '¹ 다이슨 에어랩 i.d.™ 멀티 스타일러 앤 드라이어 대비',
        color:  'dark',
        shadow: 'light',
        scrim:  'light',
        logo:   'images/logo_airwrap_coanda2x.svg'
    },
    {
        title:  'NEW 슈퍼소닉 트래블 출시',
        desc:   '작고 가벼워도 강력함은 그대로. <br>전세계 어디서나 사용 가능한 프리볼트 드라이어.',
        date:   '구매 시 전원 5만원 상당의 보관용 파우치 증정',
        color:  'supersonic-travel',
        shadow: 'dark',
        scrim:  'dark',
        logo:   'images/logo_supersonic_travel.svg'
    }
];


/* ==========================================================================
   EVENT_THUMBS — 이벤트 배너 하단 썸네일 이미지

   인덱스는 EVENT_ITEMS 와 1:1로 대응됩니다.
   (EVENT_THUMBS[0] 은 EVENT_ITEMS[0] 의 썸네일)
   배열 길이는 3으로 고정.
   ========================================================================== */
const EVENT_THUMBS = [
    'images/banner_01_thumb_01.jpg',
    'images/banner_01_thumb_02.jpg',
    'images/banner_01_thumb_03.jpg'
];
