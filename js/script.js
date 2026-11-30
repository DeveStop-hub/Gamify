(() => {
  const track = document.getElementById('sliderTrack');
  const cards = Array.from(document.querySelectorAll('.testimonial-card'));
  const dotsContainer = document.getElementById('dotsContainer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!track || !cards.length) return;

  let currentIndex = 0;

  cards.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

  function updateSlider() {
    cards.forEach((card, i) => card.classList.toggle('active', i === currentIndex));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));

    const cardWidth = cards[0].offsetWidth;
    const gap = 24;
    const visibleCards = Math.round(track.parentElement.offsetWidth / cardWidth);
    const maxIndex = Math.max(0, cards.length - visibleCards);
    const slideOffset = Math.min(currentIndex, maxIndex);

    track.style.transform = `translateX(-${slideOffset * (cardWidth + gap)}px)`;
  }

  function goToSlide(index) {
    currentIndex = index;
    updateSlider();
  }

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cards.length;
    updateSlider();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    updateSlider();
  });

  cards.forEach((card, index) => {
    card.addEventListener('click', () => goToSlide(index));
  });

  window.addEventListener('resize', updateSlider);
})();