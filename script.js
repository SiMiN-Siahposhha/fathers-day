(() => {
  const openButton = document.getElementById('openMessage');
  const letterCard = document.getElementById('letterCard');
  const messageSection = document.getElementById('message');

  openButton.addEventListener('click', () => {
    letterCard.classList.add('is-open');
    messageSection.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
    openButton.setAttribute('aria-expanded', 'true');
  });

  // Reveal the letter when it enters the viewport, while keeping it readable without JS.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          letterCard.classList.add('is-open');
          observer.disconnect();
        }
      });
    }, { threshold: 0.18 });
    observer.observe(letterCard);
  } else {
    letterCard.classList.add('is-open');
  }
})();
