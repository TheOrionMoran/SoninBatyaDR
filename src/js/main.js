(() => {
  const root = document.documentElement;
  const REFERENCE_WIDTH = 360;
  const MAX_SCALE = 1.25;

  const fitPoster = () => {
    const width = document.documentElement.clientWidth || window.innerWidth;
    const scale = Math.min(width / REFERENCE_WIDTH, MAX_SCALE);
    root.style.setProperty("--scale", scale.toFixed(4));
  };

  fitPoster();
  window.addEventListener("resize", fitPoster, { passive: true });
  window.addEventListener("orientationchange", fitPoster, { passive: true });

  // Анимируем только декоративные элементы коллажа. Если пользователь просит
  // уменьшить движение или нет IntersectionObserver, всё остаётся статичным.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const revealItems = document.querySelectorAll("[data-reveal]");

  if (!reduceMotion.matches && "IntersectionObserver" in window && revealItems.length) {
    root.classList.add("has-motion");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
      // Большой верхний запас наблюдения нужен, если пользователь сразу
      // пролистал ниже декоративного элемента: он не должен остаться невидимым.
          const passedAbove = entry.boundingClientRect.bottom <= 0;
          if (!entry.isIntersecting && !passedAbove) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: "400% 0px -6% 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }
})();
