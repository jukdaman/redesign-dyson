/* ==========================================================================
   showcase.data.js — 영상 쇼케이스(showcase) 이벤트 정의

   "이벤트 문서" — 큰 영상 배너에 순서대로 들어갈 이벤트들.
   렌더링·썸네일 무한 슬라이드는 js/showcase.js 가 담당한다.

   ※ showcase 의 썸네일 슬라이드 알고리즘은 현재 항목 수 3개 고정에 맞춰져 있다.
     (5슬롯 트랙 + order 회전) 항목 수를 바꾸려면 showcase.js 의 슬롯/order 로직을
     함께 손봐야 한다 — carousel 처럼 임의 개수 data-slides 로 고르는 구조가 아니다.
   ※ 배열 순서 = 화면 표시 순서. 이 파일은 showcase.js 보다 먼저 로드돼야 한다.

   이벤트 필드:
     - video   : 배경 영상 경로 (배열 순서대로 <video> 로 렌더됨)
     - thumb   : 썸네일 선택 버튼 이미지
     - logo    : 좌상단 이벤트/제품 로고
     - logoAlt : 로고 대체 텍스트 (스크린리더)
     - title   : 큰 제목
     - desc    : 설명 (<br> 가능)
     - date    : 보조 캡션 (일정/각주 등)
     - color   : 글자 색 modifier (null | 'dark' | 'supersonic-travel' 등) — banner_contents--{color}
     - shadow  : 글자 그림자 modifier (null | 'dark' | 'light') — banner_contents--shadow-{shadow}
     - scrim   : 영상 위 오버레이 (null | 'dark' | 'light') — showcase--scrim-{scrim}
   ========================================================================== */
const SHOWCASE_EVENTS = [

    {
        video:   'videos/video_haircare_02.mp4',
        thumb:   'images/banner_01_thumb_01.jpg',
        logo:    'images/logo_dyson_live.svg',
        logoAlt: '다이슨 라이브',
        title:   '다이슨 블라썸 위크: 에어랩 i.d.',
        desc:    '다이슨 스타일리스트와 함께하는 블라썸 위크 마지막 라이브. <br>59만원대 에어랩 i.d. 사은품 2종과 스타일링 꿀팁까지!',
        date:    '5일 후 • 2026년 4월 13일 오후 8:00',
        color:   null,
        shadow:  'light',
        scrim:   null
    },

    {
        video:   'videos/video_haircare_01.mp4',
        thumb:   'images/banner_01_thumb_02.jpg',
        logo:    'images/logo_airwrap_coanda2x.svg',
        logoAlt: '에어랩 코안다 2x',
        title:   '완전히 새로워진 멀티 스타일러',
        desc:    '완벽한 컬. 더 빠른 드라이. 이제는 스트레이트까지. <br>과도한 열 손상 없이.¹',
        date:    '¹ 다이슨 에어랩 i.d.™ 멀티 스타일러 앤 드라이어 대비',
        color:   'dark',
        shadow:  'light',
        scrim:   'light'
    },

    {
        video:   'videos/video_haircare_03.mp4',
        thumb:   'images/banner_01_thumb_03.jpg',
        logo:    'images/logo_supersonic_travel.svg',
        logoAlt: '슈퍼소닉 트래블',
        title:   'NEW 슈퍼소닉 트래블 출시',
        desc:    '작고 가벼워도 강력함은 그대로. <br>전세계 어디서나 사용 가능한 프리볼트 드라이어.',
        date:    '구매 시 전원 5만원 상당의 보관용 파우치 증정',
        color:   'supersonic-travel',
        shadow:  'dark',
        scrim:   'dark'
    }

];
