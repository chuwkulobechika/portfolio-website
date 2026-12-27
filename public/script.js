const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const revealItems = document.querySelectorAll(".reveal-item");
if (reducedMotion.matches) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.22 }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
}

const caseSections = [...document.querySelectorAll("[data-case-section]")];
const caseLinks = [...document.querySelectorAll("[data-case-link]")];

function setActiveCaseChapter(chapter) {
  caseLinks.forEach((link) => {
    const isActive = link.dataset.caseLink === chapter;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

if (caseSections.length && caseLinks.length) {
  setActiveCaseChapter(caseSections[0].dataset.caseSection);
  const caseObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveCaseChapter(visible.target.dataset.caseSection);
    },
    { rootMargin: "-18% 0px -62% 0px", threshold: [0.05, 0.2, 0.5] }
  );
  caseSections.forEach((section) => caseObserver.observe(section));
}

const typeAxis = document.querySelector("[data-type-axis]");
const typeSample = document.querySelector("[data-type-sample]");
if (typeAxis && typeSample) {
  const updateTypeSample = () => {
    const progress = Number(typeAxis.value) / 100;
    const weight = Math.round(420 + progress * 340);
    const tracking = -0.035 - progress * 0.045;
    typeSample.style.setProperty("--sample-weight", weight);
    typeSample.style.setProperty("--sample-tracking", `${tracking.toFixed(3)}em`);
    typeAxis.setAttribute("aria-valuetext", `${Math.round(progress * 100)} percent expressive`);
  };
  typeAxis.addEventListener("input", updateTypeSample);
  updateTypeSample();
}

const stateTabs = [...document.querySelectorAll("[data-state-tab]")];
const stateDemo = document.querySelector("[data-state-demo]");
const stateCopy = document.querySelector("[data-state-copy]");
const componentStates = {
  rest: "Quiet until the interaction needs attention.",
  hover: "A small directional cue makes the next action clear.",
  press: "Immediate compression confirms the input before release.",
};

if (stateTabs.length && stateDemo && stateCopy) {
  stateTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextState = tab.dataset.stateTab;
      stateTabs.forEach((item) => item.setAttribute("aria-pressed", String(item === tab)));
      stateDemo.dataset.componentState = nextState;
      stateCopy.textContent = componentStates[nextState];
    });
  });
}

const scrollStatement = document.querySelector("[data-scroll-statement]");
if (scrollStatement) {
  const words = [...scrollStatement.querySelectorAll("[data-scroll-word]")];
  words.forEach((word, index) => {
    word.style.setProperty("--word-index", index);
    word.style.setProperty("--word-start", `${10 + index * 1.7}%`);
    word.style.setProperty("--word-end", `${16 + index * 1.7}%`);
  });

  if (!CSS.supports("animation-timeline: view()")) {
    const statementObserver = new IntersectionObserver(
      ([entry]) => scrollStatement.classList.toggle("is-lit", entry.isIntersecting),
      { rootMargin: "-28% 0px -28% 0px", threshold: 0.15 }
    );
    statementObserver.observe(scrollStatement);
  }
}

const tiltSurface = document.querySelector("[data-tilt]");
if (tiltSurface && !reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  let frameId = 0;
  let targetX = 0;
  let targetY = 0;

  const updateTilt = () => {
    tiltSurface.style.setProperty("--tilt-x", `${targetX.toFixed(2)}deg`);
    tiltSurface.style.setProperty("--tilt-y", `${targetY.toFixed(2)}deg`);
    frameId = 0;
  };

  tiltSurface.addEventListener("pointermove", (event) => {
    const bounds = tiltSurface.getBoundingClientRect();
    const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5;
    targetX = normalizedX * 3;
    targetY = normalizedY * -3;
    if (!frameId) frameId = requestAnimationFrame(updateTilt);
  });

  tiltSurface.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    if (!frameId) frameId = requestAnimationFrame(updateTilt);
  });
}
