/* ==========================================================================
   support.js — 고객 지원 바로가기 컴포넌트 (틀)

   페이지에서 사용:
     <ul class="support_grid"></ul>
   SUPPORT_ITEMS(support.data.js)를 순서대로 전부 렌더한다.

   의존성: SUPPORT_ITEMS(support.data.js) — 먼저 로드.
   ========================================================================== */
(function () {

    const ITEMS = (typeof SUPPORT_ITEMS !== 'undefined') ? SUPPORT_ITEMS : null;
    if (!ITEMS) return;


    function itemMarkup(item, i) {
        const num = String(i + 1).padStart(2, '0');
        return `
                <li class="support_box">
                    <a href="${item.href}">
                        <span class="ph support_ph" aria-hidden="true">${num}</span>
                        <span class="contents_title_xsmall">${item.label}</span>
                    </a>
                </li>`;
    }


    document.querySelectorAll('.support_grid').forEach(root => {
        root.innerHTML = ITEMS.map(itemMarkup).join('');
    });

})();
