/* ==========================================================================
   bestseller.data.js — 베스트셀러 슬롯 정의

   제품 메타데이터(이름·가격·별점·이미지·desc·productType 등)는 catalog.data.js가 출처.
   이 파일은 "어떤 제품을 어떤 순서로, 어떤 섹션 전용 표현으로" 만 정의한다.

   HTML 사용법:
     <ul class="bestseller_grid" data-slides="01,02,03,04"></ul>

   슬롯 필드:
     - catalogKey : CATALOG_PRODUCTS 키 (필수)
     - coupon     : 쿠폰/혜택 뱃지 문구 (없으면 null)
   ========================================================================== */
const BESTSELLER_PRODUCTS = {

    '01': {
        catalogKey: 'haircare-airwrap-id-multi-styler-dryer-straight-wavy-ceramic-pink',
        coupon:     '무이자 12개월',
    },

    '02': {
        catalogKey: 'vacuum-dyson-digital-slim-nickel',
        coupon:     '무이자 12개월',
    },

    '03': {
        catalogKey: 'haircare-supersonic-nural-ceramic-pink-with-case',
        coupon:     null,
    },

    '04': {
        catalogKey: 'airpurifier-am07-tower-fan-white',
        coupon:     '무이자 12개월',
    },

};
