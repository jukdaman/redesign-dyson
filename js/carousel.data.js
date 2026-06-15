/* ==========================================================================
   carousel.data.js — 가로형 이미지 캐러셀(carousel) 슬라이드 정의

   "슬라이드 문서" — 각 슬라이드를 이름표(key)로 정의한다.
   HTML 은 어떤 슬라이드를 어떤 순서로 쓸지만 고른다:
     <section class="carousel" data-slides="supersonic,amino,omega"></section>
   렌더링은 js/carousel.js 가 담당한다.

   ※ 배경/주제(subject) 이미지는 CSS 의 .carousel_slide--{key} 클래스에 정의돼 있다
     (css/index.css). 여기 key 와 CSS modifier 이름이 1:1로 매칭된다.
   ※ 이 파일은 carousel.js 보다 먼저 로드돼야 한다 (index.html <script> 순서).

   슬라이드 필드:
     - variant : 'dark' | 'light'  — banner_contents--{variant} (글자 색 대비)
     - logo    : { type:'img', src, alt }  또는  { type:'text', text }
     - title   : 큰 제목 (텍스트, <br> 가능)
     - desc    : 설명 (텍스트, <br> 가능)
     - date    : 보조 캡션 (없으면 null)
     - buttons : [{ label, kind }]  — kind 는 적용할 클래스('btn' | 'btn btn--light' | 'btn_text')
   ========================================================================== */
const CAROUSEL_SLIDES = {

    supersonic: {
        variant: 'dark',
        logo: { type: 'img', src: 'images/logo_product_supersonic_black.svg', alt: 'supersonic travel' },
        title: 'NEW 슈퍼소닉 트래블 출시',
        desc: '작고 가벼워도 강력함은 그대로.<br>전세계 어디서나 사용 가능한 프리볼트 드라이어.',
        date: '구매 시 전원 5만원 상당의 보관용 파우치 증정',
        buttons: [
            { label: '더 알아보기', kind: 'btn' },
            { label: '장바구니 담기', kind: 'btn_text' }
        ]
    },

    amino: {
        variant: 'dark',
        logo: { type: 'text', text: 'a·mi·no' },
        title: 'NEW 다이슨 아미노 리브-인 스칼프<br>버블 트리트먼트',
        desc: '풍성하고 건강해 보이는 모발을 위한 두피 영양과 밸런스 케어<br>모든 두피 타입을 위한 밸런스·진정·보습 케어',
        date: null,
        buttons: [
            { label: '더 알아보기', kind: 'btn' },
            { label: '장바구니 담기', kind: 'btn_text' }
        ]
    },

    chitosan: {
        variant: 'light',
        logo: { type: 'img', src: 'images/logo_product_chitosan.png', alt: 'chitosan' },
        title: '다이슨 키토산 스타일링 라인',
        desc: '스타일링 그대로, 더 실제 두피를 위해<br>*제품군에 따라 이용 가능한 성분이 다를 수 있습니다',
        date: null,
        buttons: [
            { label: '더 알아보기', kind: 'btn btn--light' },
            { label: '장바구니 담기', kind: 'btn_text' }
        ]
    },

    omega: {
        variant: 'dark',
        logo: { type: 'text', text: 'o·me·ga' },
        title: '다이슨 오메가 나리싱 케어 라인',
        desc: '넉넉한 트리트먼트 영양감<br>손가락에 펴지는 간편함을 위한 바버',
        date: null,
        buttons: [
            { label: '더 알아보기', kind: 'btn' },
            { label: '장바구니 담기', kind: 'btn_text' }
        ]
    }

};
