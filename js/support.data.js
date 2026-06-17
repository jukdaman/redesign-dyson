/* ==========================================================================
   support.data.js — 고객 지원 바로가기 항목 정의

   고정 평면 리스트(7개) → 배열. 순서대로 전부 렌더한다(개수 가변 아님).
   렌더링은 js/support.js 가 담당한다.

   ※ 아이콘 에셋 미입고 → 색상 박스로 자리·크기만 표시(번호 = 교체할 에셋 식별자,
     배열 순서 01~07). 실제 단색 아이콘 입고 시 각 항목에 icon 필드(경로)를 더하고
     렌더를 mask 아이콘으로 교체한다(COMPONENTS.md mask 규칙).

   항목 필드:
     - label : 라벨 텍스트
     - href  : 링크 (미정 → '#')
   ========================================================================== */
const SUPPORT_ITEMS = [
    { icon: 'images/icon_support_location.svg',    label: '서비스 센터 찾기', href: '#' },
    { icon: 'images/icon_support_schedule.svg',    label: '서비스 방문예약', href: '#' },
    { icon: 'images/icon_support_tracking.svg',    label: '서비스 조회',     href: '#' },
    { icon: 'images/icon_support_accesories.svg',  label: '액세서리 및 부품', href: '#' },
    { icon: 'images/icon_support_manual.svg',      label: '매뉴얼 가이드',   href: '#' },
    { icon: 'images/icon_support_repair.svg',      label: '제품 지원',       href: '#' },
    { icon: 'images/icon_support_register.svg',    label: '제품 등록',       href: '#' }
];
