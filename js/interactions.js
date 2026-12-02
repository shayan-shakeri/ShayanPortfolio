/**
 * Back-to-top via event delegation. Smooth scrolling is handled by CSS and disabled under reduced motion.
 */
export function initInteractions() {
  document.addEventListener("click", (event) => {
    const topButton = event.target.closest("[data-action='back-to-top']");
    if (!topButton) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}
