const revealTargets = document.querySelectorAll(
  ".projects, .poetry-card, .website-card, .pubmat-card, .blogs, .introduce-card"
);
const footerRevealTarget = document.querySelector(".greeting");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealWhenVisible = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  };
  const revealMargin = Math.round(window.innerHeight * 0.4);
  const revealObserver = new IntersectionObserver(
    revealWhenVisible,
    {
      rootMargin: `-${revealMargin}px 0px -${revealMargin}px 0px`,
      threshold: 0.1,
    }
  );

  revealTargets.forEach((target) => {
    target.classList.add("scroll-reveal");
    revealObserver.observe(target);
  });

  if (footerRevealTarget) {
    footerRevealTarget.classList.add("scroll-reveal");
    const footerObserver = new IntersectionObserver(revealWhenVisible, {
      threshold: 0.1,
    });
    footerObserver.observe(footerRevealTarget);
  }
}

let activeTransitionOverlay = null;
const transitionColors = ["#09122C", "#1A2645", "#2E4540", "#09122C", "#2E4540", "#1A2645", "#09122C"];

function createTransitionOverlay(initialScale) {
  const overlay = document.createElement("div");
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:10000;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));pointer-events:none;";
  const panels = transitionColors.map((color) => {
    const panel = document.createElement("span");
    panel.style.backgroundColor = color;
    panel.style.transform = `scaleY(${initialScale})`;
    overlay.append(panel);
    return panel;
  });
  document.body.append(overlay);
  return { overlay, panels };
}

