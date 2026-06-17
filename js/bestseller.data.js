/* ==========================================================================
   bestseller.data.js — 베스트셀러 슬롯 정의

   제품 메타데이터(이름·가격·별점·이미지·desc 등)는 catalog.data.js가 출처.
   이 파일은 "어떤 제품을 어떤 순서로, 어떤 섹션 전용 표현으로" 만 정의한다.

   HTML 사용법:
     <ul class="bestseller_grid" data-slides="01,02,03,04"></ul>

   슬롯 필드:
     - catalogKey : CATALOG_PRODUCTS 키 (필수)
     - category   : 카드 상단 표시용 제품 타입 라벨 — catalog의 categoryLabel과
                    달리 제품 타입 단위 표기(예: "헤어 스타일러")라 섹션 전용으로 유지
     - coupon     : 쿠폰/혜택 뱃지 문구 (없으면 null)
   ========================================================================== */
const BESTSELLER_PRODUCTS = {

    '01': {
        catalogKey: 'haircare-airwrap-id-multi-styler-dryer-straight-wavy-ceramic-pink',
        category:   '헤어 스타일러',
        coupon:     '무이자 12개월',
    },

    '02': {
        catalogKey: 'vacuum-dyson-digital-slim-nickel',
        category:   '무선 청소기',
        coupon:     '무이자 12개월',
    },

    '03': {
        catalogKey: 'haircare-supersonic-nural-ceramic-pink-with-case',
        category:   '헤어드라이어',
        coupon:     null,
    },

    '04': {
        catalogKey: 'airpurifier-am07-tower-fan-white',
        category:   '선풍기',
        coupon:     '무이자 12개월',
    },

};
