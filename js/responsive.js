const gnb = document.querySelector('.gnb');
const mainImg = document.querySelector('.main_img video');

window.addEventListener('scroll', () => {
    gnb.classList.toggle('gnb--compact', window.scrollY > mainImg.offsetHeight);
});

// Category segment sliding indicator
(function () {
    const indicator = document.querySelector('.category_segment_indicator');
    const segment = document.querySelector('.category_segment');
    const btns = document.querySelectorAll('.category_segment_btn');

    function moveIndicator(btn) {
        const segmentRect = segment.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        indicator.style.left = (btnRect.left - segmentRect.left) + 'px';
        indicator.style.width = btnRect.width + 'px';
    }

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            moveIndicator(btn);
        });
    });

    const activeBtn = document.querySelector('.category_segment_btn.is-active');
    if (activeBtn) moveIndicator(activeBtn);
})();
