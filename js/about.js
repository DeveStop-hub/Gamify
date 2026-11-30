const paginationEl = document.querySelector('.custom-swiper .slider-pagination');

const customSwiper = new Swiper('.custom-swiper', {
  loop: true,
  speed: 600,
  grabCursor: true,
  keyboard: {
    enabled: true,
  },
  navigation: {
    nextEl: '.custom-swiper .next-btn',
    prevEl: '.custom-swiper .prev-btn',
  },
  on: {
    init: function () {
      updateFraction(this);
    },
    slideChange: function () {
      updateFraction(this);
    }
  }
});

function updateFraction(swiperInstance) {
  const current = swiperInstance.realIndex + 1;
  const total = swiperInstance.slides.length;
  paginationEl.textContent = `${current} of ${total}`;
}