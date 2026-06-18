/* ==========================================================================
   index.js — 인덱스 페이지 자체 인터랙션 (GNB)

   데이터 기반 컴포넌트(카테고리·캐러셀·쇼케이스·베스트셀러·고객지원)는 각자
   <이름>.data.js + <이름>.js 로 분리돼 있다. 이 파일은 그 어디에도 속하지 않는
   "페이지 크롬" 동작만 담는다 — 현재는 GNB 압축뿐.
   ========================================================================== */


/* ==========================================================================
   GNB — 스크롤 위치에 따라 헤더 압축
   --------------------------------------------------------------------------
   다음 중 하나라도 해당하면 .gnb 에 gnb--compact 를 토글합니다.
     - 메인 비디오 영역(.main_img video)을 스크롤로 지나쳤을 때
     - 뷰포트 높이가 768px 미만이라 헤더에 쓸 세로 공간이 부족할 때
   compact 상태일 때의 스타일은 css/style.css 에 정의되어 있습니다.
   ========================================================================== */
(function () {
    const gnb = document.querySelector('.gnb');
    const mainImg = document.querySelector('.main_img video');
    if (!gnb || !mainImg) return; // 이 섹션이 없는 페이지에서는 즉시 종료

    const COMPACT_VIEWPORT_HEIGHT = 768;

    function updateGnbCompact() {
        const scrolledPast = window.scrollY > mainImg.offsetHeight;
        const shortViewport = window.innerHeight < COMPACT_VIEWPORT_HEIGHT;
        gnb.classList.toggle('gnb--compact', scrolledPast || shortViewport);
    }

    window.addEventListener('scroll', updateGnbCompact);
    window.addEventListener('resize', updateGnbCompact);
    updateGnbCompact();
})();
