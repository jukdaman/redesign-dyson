/* ==========================================================================
   bestseller.data.js — 베스트셀러 제품 카드 정의

   "제품 문서" — 각 제품을 이름표(번호 key)로 정의한다.
   HTML 은 어떤 제품을 어떤 순서로 쓸지만 고른다:
     <ul class="bestseller_grid" data-slides="01,02,03,04"></ul>
   렌더링은 js/bestseller.js 가 담당한다 (슬라이더 아님 — 4개 고정 그리드).

   ※ 제품 이미지 에셋 미입고 → color(임시 색상 박스)로 자리·크기만 표시.
     실제 에셋 입고 시 각 제품에 image 필드(경로)를 더하고 렌더를 <img>로 교체한다.
     key(번호)가 교체할 에셋의 식별자다.

   제품 필드:
     - category    : 상단 카테고리 라벨
     - name        : 제품명
     - rating      : 평점 (숫자)
     - reviewCount : 리뷰 수 (숫자)
     - desc        : 설명 (텍스트, <br> 가능)
     - price       : 정가 (숫자)
     - benefitPrice: 최대혜택가 (숫자)
     - coupon      : 쿠폰 뱃지 문구 (없으면 생략 → 뱃지 미표시)
     - color       : 임시 placeholder 박스 색 (에셋 입고 시 제거)
   ========================================================================== */
const BESTSELLER_PRODUCTS = {

    '01': {
        category: '무선 진공 청소기',
        name: '다이슨 V15 오리진 플러피',
        rating: 5.0, reviewCount: 1284,
        desc: '다이슨의 강력한 무선 청소기<br>오랜 청소에도 변치 않는 흡입력',
        price: 549000, benefitPrice: 444690,
        coupon: '10% 더블 쿠폰',
        color: '#c0392b'
    },

    '02': {
        category: '무선 진공 청소기',
        name: '다이슨 V15 오리진 플러피',
        rating: 5.0, reviewCount: 1284,
        desc: '다이슨의 강력한 무선 청소기<br>오랜 청소에도 변치 않는 흡입력',
        price: 549000, benefitPrice: 444690,
        coupon: '10% 더블 쿠폰',
        color: '#2c2c2c'
    },

    '03': {
        category: '무선 진공 청소기',
        name: '다이슨 V15 오리진 플러피',
        rating: 5.0, reviewCount: 1284,
        desc: '다이슨의 강력한 무선 청소기<br>오랜 청소에도 변치 않는 흡입력',
        price: 549000, benefitPrice: 444690,
        coupon: '10% 더블 쿠폰',
        color: '#b8860b'
    },

    '04': {
        category: '무선 진공 청소기',
        name: '다이슨 V15 오리진 플러피',
        rating: 5.0, reviewCount: 1284,
        desc: '다이슨의 강력한 무선 청소기<br>오랜 청소에도 변치 않는 흡입력',
        price: 549000, benefitPrice: 444690,
        coupon: '10% 더블 쿠폰',
        color: '#6a4fb5'
    }

};
