$(function () {
  // Best seller carousel
  $('.recommend_box_wrap').owlCarousel({
    items: 4,
    margin: 28,
    nav: true,
    dots: false,
    loop: false,
    responsive: {
      0:    { items: 1 },
      768:  { items: 2 },
      1200: { items: 3 },
      1400: { items: 4 }
    }
  });

  // Category segment toggle
  $('.category_segment_btn').on('click', function () {
    $('.category_segment_btn').removeClass('is-active');
    $(this).addClass('is-active');
  });
});
