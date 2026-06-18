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

   products[] 항목 필드 — 두 가지 방식 중 택1:
     (A) catalogKey 방식 (실제 제품, 단일 출처): catalog.data.js의 제품을 참조.
         main.js가 image·name·desc를 catalog에서 resolve하고, 로고 SVG 대신 제품명을 노출.
       - catalogKey : CATALOG_PRODUCTS 키 (필수)
       - tag        : 카드 혜택 태그 (slot에서 직접 작성, <br> 가능)
       - bluetooth  : 블루투스 아이콘 노출 여부
     (B) 리터럴 방식 (로고 SVG가 있는 제품, 예: 헤어케어): 아래 필드를 직접 작성.
       - image       : 제품 이미지 경로 (PNG 권장, 누끼컷)
       - logo        : 제품 로고 SVG 경로 (없으면 name 텍스트로 대체)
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
            { catalogKey: 'vacuum-piston-animal-ds60-cordless-vacuum-matte-black-copper',
              tag: '*315W 흡입력, 최대 70분 사용<br>*카드사 최대 12개월 무이자 할부 혜택', bluetooth: false },
            { catalogKey: 'vacuum-dyson-v12s-detect-slim-submarine-yellow-nickel',
              tag: '*진공+물청소 올인원<br>*공식몰 단독 구성', bluetooth: false },
            { catalogKey: 'vacuum-fluffycones-black',
              tag: '*가장 슬림한 무선 청소기<br>*카드사 최대 12개월 무이자 할부 혜택', bluetooth: false }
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
            { catalogKey: 'airpurifier-purifier-big-quiet-formaldehyde-blue-gold',
              tag: '*포름알데히드 감지 및 분해<br>*카드사 최대 12개월 무이자 할부 혜택', bluetooth: true },
            { catalogKey: 'airpurifier-purifier-hot-cool-hp2-de-nox-white-gold',
              tag: '*공기청정·온풍·선풍 올인원<br>*카드사 최대 12개월 무이자 할부 혜택', bluetooth: true },
            { catalogKey: 'airpurifier-find-follow-purifier-cool-white-gold',
              tag: '*Find+Follow™ 추적 기술<br>*카드사 최대 12개월 무이자 할부 혜택', bluetooth: true }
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
            { catalogKey: 'headphone-ontrac-headphones-ceramic-cinnabar',
              tag: '*최대 55시간 재생<br>*카드사 최대 12개월 무이자 할부 혜택', bluetooth: true },
            { catalogKey: 'headphone-ontrac-headphones-cnc-copper',
              tag: '*업계 최고 수준 노이즈 캔슬링<br>*CNC 가공 알루미늄 이어컵', bluetooth: true },
            { catalogKey: 'headphone-ontrac-headphones-cnc-aluminium',
              tag: '*맞춤형 컬러 조합<br>*공식몰 단독 구성', bluetooth: true }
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
            { catalogKey: 'lighting-dyson-solarcycle-morph-floor-light-black-black',
              tag: '*자연광 추적 알고리즘<br>*카드사 최대 12개월 무이자 할부 혜택', bluetooth: true },
            { catalogKey: 'lighting-dyson-solarcycle-morph-desk-light-black-black',
              tag: '*눈부심 없는 정밀 조명<br>*카드사 최대 12개월 무이자 할부 혜택', bluetooth: true },
            { catalogKey: 'lighting-dyson-solarcycle-morph-floor-light-white-silver',
              tag: '*4가지 조명을 하나로<br>*무료 배송 및 반품 혜택', bluetooth: true }
        ],
        subCategories: [
            { title: '모든 제품 보기', image: 'images/cate_sub_lighting_all.jpg' },
            { title: '데스크 조명',    image: 'images/cate_sub_lighting_desk.jpg' },
            { title: '플로어 조명',    image: 'images/cate_sub_lighting_floor.jpg' },
            { title: '액세서리',       image: 'images/cate_sub_lighting_accessories.jpg' }
        ]
    }
};
