const wish = document.querySelector(".wish");
const portrait = wish.querySelector("figure");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const letterButton = document.querySelector(".letter-link");
const summary = wish.querySelector("summary");

letterButton.addEventListener("click", () => {
  wish.hidden = false;
  letterButton.setAttribute("aria-expanded", "true");
  summary.focus({ preventScroll: true });
  wish.scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth" });
});

let reveal;

wish.addEventListener("toggle", () => {
  reveal?.cancel();
  if (wish.open && !reducedMotion.matches && portrait.animate) {
    reveal = portrait.animate(
      [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
      { duration: 560, easing: "cubic-bezier(.25,.7,.3,1)" }
    );
  }
});
