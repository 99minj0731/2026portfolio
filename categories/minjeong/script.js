const topButton = document.querySelector(".top-button");

if (topButton) {
  function updateTopButton() {
    const isVisible = window.scrollY > 300;

    topButton.classList.toggle("is-visible", isVisible);
  }

  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  window.addEventListener("scroll", updateTopButton, {
    passive: true,
  });

  updateTopButton();
}

// Reveal each chapter's content as it enters the viewport, once only.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -12px 0px' });
  document.querySelectorAll('.journey-chapter').forEach((chapter) => {
    const items = chapter.querySelectorAll(':scope > .journey-index, :scope > h3, :scope > .journey-description, :scope > .journey-gallery > img, .journey-work > .journey-index, .journey-work > h4, .journey-work .capability-item');
    items.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 65}ms`);
      item.classList.add('journey-reveal');
      observer.observe(item);
    });
  });
}
