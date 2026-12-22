// One IntersectionObserver for every animated element on the page.
// It only writes `data-seen` ("in" / "above", none while below the screen);
// motion.css turns that into movement.

const MAX_STAGGER = 8;
let observer;

const onIntersect = (entries) => {
  let order = 0;
  entries.forEach(({ target, isIntersecting, boundingClientRect: box }) => {
    if (isIntersecting) {
      // Elements that arrive together follow each other in page order
      target.style.setProperty("--order", Math.min(order++, MAX_STAGGER));
      target.dataset.seen = "in";
    } else if (box.height > 0 && box.top < 0) {
      target.dataset.seen = "above";
    } else {
      // Below the screen, or inside a closed tab: ready to play again
      delete target.dataset.seen;
    }
  });
};

export const observeReveal = (element) => {
  observer ??= new IntersectionObserver(onIntersect, {
    rootMargin: "0px 0px -10% 0px",
  });
  observer.observe(element);
  return () => observer.unobserve(element);
};
