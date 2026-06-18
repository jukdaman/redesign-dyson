/* ==========================================================================
   catalog.js — 제품 카탈로그 접근 레이어

   catalog.data.js(CATALOG_PRODUCTS)는 "원본 데이터"만 담고, 그 데이터를
   화면용으로 꺼내는 공통 동작은 전부 이 파일의 Catalog 로 모은다.
   각 컴포넌트(category.js·bestseller.js)가 CATALOG_PRODUCTS 를 직접 만지지 않게 해서
   조회·이미지 변환 같은 규칙을 한 곳에서 관리한다.

   의존성: CATALOG_PRODUCTS(catalog.data.js) — 먼저 로드.
   ========================================================================== */
const Catalog = (function () {
    const DB = (typeof CATALOG_PRODUCTS !== 'undefined') ? CATALOG_PRODUCTS : {};

    return {
        // 키로 제품 한 건 조회 (없으면 null)
        get(key) {
            return DB[key] || null;
        },

        // CDN 썸네일 폭 교체 — 원본 imageUrl 은 wid=200, 카드는 보통 wid=400 사용
        image(c, width = 400) {
            return c && c.imageUrl
                ? c.imageUrl.replace('wid=200', 'wid=' + width)
                : null;
        },
    };
})();
