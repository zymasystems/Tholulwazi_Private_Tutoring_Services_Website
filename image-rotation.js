(() => {
  const images = [
    'images/Collaborative%20Classroom%20Learning.png',
    'images/Collaborative%20Classroom%20Study%20Session.png',
    'images/Collaborative%20Software%20Development%20Classroom.png'
  ];

  function randomImageIndex() {
    return Math.floor(Math.random() * images.length);
  }

  const interiorHero = document.querySelector('.interior-hero');
  if (interiorHero) {
    interiorHero.style.setProperty('--interior-hero-image', `url("${images[randomImageIndex()]}")`);
  }

  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  if (slides.length !== 2) {
    return;
  }

  let currentImageIndex = randomImageIndex();
  let activeSlideIndex = 0;
  let isLoading = false;

  slides[activeSlideIndex].src = images[currentImageIndex];
  slides[activeSlideIndex].classList.add('is-active');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  function showNextImage() {
    if (isLoading) {
      return;
    }

    isLoading = true;
    const nextImageIndex = (currentImageIndex + 1) % images.length;
    const nextSlideIndex = 1 - activeSlideIndex;
    const imageLoader = new Image();

    imageLoader.onload = () => {
      const currentSlideIndex = activeSlideIndex;
      slides[nextSlideIndex].src = images[nextImageIndex];
      requestAnimationFrame(() => {
        slides[nextSlideIndex].classList.add('is-active');
        slides[currentSlideIndex].classList.remove('is-active');
        activeSlideIndex = nextSlideIndex;
        currentImageIndex = nextImageIndex;
        isLoading = false;
      });
    };

    imageLoader.onerror = () => {
      console.error(`Could not load hero image: ${images[nextImageIndex]}`);
      isLoading = false;
    };

    imageLoader.src = images[nextImageIndex];
  }

  const rotationTimer = window.setInterval(showNextImage, 7000);
  window.addEventListener('pagehide', () => window.clearInterval(rotationTimer), { once: true });
})();
