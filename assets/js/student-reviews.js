(() => {
  const carousel = document.querySelector("[data-review-carousel]");
  if (!carousel) return;

  const cards = Array.from(carousel.querySelectorAll("[data-review-card]"));
  const controls = carousel.querySelector("[data-review-controls]");
  const previous = carousel.querySelector("[data-review-previous]");
  const next = carousel.querySelector("[data-review-next]");
  const toggle = carousel.querySelector("[data-review-toggle]");
  const count = carousel.querySelector("[data-review-count]");
  const progress = carousel.querySelector("[data-review-progress]");
  const progressBar = carousel.querySelector("[role='progressbar']");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!cards.length || !controls || !previous || !next || !toggle) return;

  let current = 0;
  let isPlaying = !reducedMotion;
  let timer;
  const visibleCount = 3;
  const groupCount = Math.ceil(cards.length / visibleCount);

  carousel.classList.add("is-enhanced");
  controls.hidden = false;

  const show = (index) => {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, cardIndex) => {
      const offset = (cardIndex - current + cards.length) % cards.length;
      const isVisible = offset < Math.min(visibleCount, cards.length);
      card.hidden = !isVisible;
      card.classList.toggle("is-current", offset === 0);
    });
    const groupNumber = Math.floor(current / visibleCount) + 1;
    const groupEnd = Math.min(current + visibleCount, cards.length);
    count.textContent = `${current + 1}–${groupEnd}`;
    progress.style.transform = `scaleX(${groupNumber / groupCount})`;
    progressBar.setAttribute("aria-valuemax", String(groupCount));
    progressBar.setAttribute("aria-valuenow", String(groupNumber));
  };

  const stopTimer = () => window.clearInterval(timer);
  const startTimer = () => {
    stopTimer();
    if (isPlaying && !document.hidden && !carousel.matches(":hover") && !carousel.contains(document.activeElement)) {
      timer = window.setInterval(() => show(current + visibleCount), 7000);
    }
  };

  previous.addEventListener("click", () => show(current - visibleCount));
  next.addEventListener("click", () => show(current + visibleCount));
  toggle.addEventListener("click", () => {
    isPlaying = !isPlaying;
    toggle.setAttribute("aria-label", isPlaying ? "Pause automatic rotation" : "Resume automatic rotation");
    toggle.querySelector("span").textContent = isPlaying ? "Pause" : "Play";
    toggle.firstChild.textContent = isPlaying ? "Ⅱ " : "▶ ";
    startTimer();
  });

  carousel.addEventListener("mouseenter", stopTimer);
  carousel.addEventListener("mouseleave", startTimer);
  carousel.addEventListener("focusin", stopTimer);
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) startTimer();
  });
  document.addEventListener("visibilitychange", startTimer);

  show(0);
  startTimer();
})();
