jQuery(function() {
  new Swiper('.swiper', {
    slidesPerView: "auto",
    breakpoints: {
      990: {
        slidesPerView: "auto",
      },
      1200: {
        slidesPerView: 5,
      }
    }
  });
})