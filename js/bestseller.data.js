/* ==========================================================================
   bestseller.data.js — 베스트셀러 제품 카드 정의

   "제품 문서" — 각 제품을 이름표(번호 key)로 정의한다.
   HTML 은 어떤 제품을 어떤 순서로 쓸지만 고른다:
     <ul class="bestseller_grid" data-slides="01,02,03,04"></ul>
   렌더링은 js/bestseller.js 가 담당한다 (슬라이더 아님 — 4개 고정 그리드).

   제품 필드:
     - category    : 상단 카테고리 라벨
     - name        : 제품명
     - rating      : 평점 (숫자)
     - reviewCount : 리뷰 수 (숫자)
     - desc        : 설명 (텍스트, <br> 가능)
     - price       : 정가 (숫자)
     - benefitPrice: 최대혜택가 (숫자, null이면 미표시)
     - coupon      : 쿠폰 뱃지 문구 (없으면 생략 → 뱃지 미표시)
     - image       : 제품 이미지 URL (없으면 .ph 색상 박스 fallback)
     - color       : .ph fallback 박스 색 (image 없을 때만 사용)

   출처: dyson.co.kr BazaarVoice Statistics API + PLP XHR API (2026-06-17)
   ========================================================================== */
const BESTSELLER_PRODUCTS = {

    '01': {
        category:    '헤어 스타일러',
        name:        '다이슨 에어랩 i.d. 멀티 스타일러 앤 드라이어(세라믹 핑크/로즈 골드)',
        rating:      4.9, reviewCount: 16780,
        desc:        '다양한 컬로 매일 다른 무드 표현<br>퍼스널 i.d. curl™ 모드',
        price:       699000, benefitPrice: null,
        coupon:      '무이자 12개월',
        image:       'https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/leap-petite-global/dynamic-media/personal-care/308f/primary/WEB-308F_H-AW-PDP-Primary-SW.png?$responsive$&fit=stretch,1&wid=400',
        color:       '#e8a0a0'
    },

    '02': {
        category:    '무선 청소기',
        name:        '다이슨 디지털 슬림',
        rating:      4.8, reviewCount: 13048,
        desc:        '1.9kg의 가벼운 청소기<br>100W(Air Watt)의 강력한 흡입력',
        price:       599000, benefitPrice: null,
        coupon:      '무이자 12개월',
        image:       'https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/leap-petite-global/products/floorcare/sticks/dyson-digital-slim/variants/nickel/hero.png?$responsive$&fit=stretch,1&wid=400',
        color:       '#b0b8c0'
    },

    '03': {
        category:    '헤어드라이어',
        name:        '다이슨 슈퍼소닉 뉴럴 헤어드라이어(세라믹 핑크/로즈 골드)와 보관 케이스',
        rating:      4.9, reviewCount: 11013,
        desc:        '다이슨의 가장 스마트한 헤어드라이어<br>자동 온도 조절로 수분 손실 없이',
        price:       599000, benefitPrice: 499000,
        coupon:      null,
        image:       'https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/leap-petite-global/markets/singapore/products/hair-care/supersonic/605G-CeramicPink_Attachments-withCase.png?$responsive$&fit=stretch,1&wid=400',
        color:       '#e8c4b0'
    },

    '04': {
        category:    '선풍기',
        name:        '다이슨 쿨 선풍기 타워형 (화이트/실버)',
        rating:      4.8, reviewCount: 2485,
        desc:        '최대 15배까지 증폭된 공기 흐름<br>강력한 바람, 시원한 여름',
        price:       598000, benefitPrice: 398000,
        coupon:      '무이자 12개월',
        image:       'https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/leap-petite-global/hero/ec/AM07_WHTNK_Primary_withIcon.png?$responsive$&fit=stretch,1&wid=400',
        color:       '#d0d8e0'
    }

};
