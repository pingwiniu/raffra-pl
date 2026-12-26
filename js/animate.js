const EASE_IN_OUT_QUAD = "cubic-bezier(0.45, 0, 0.55, 1)";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/** Runs a Web Animation and resolves when it ends; instant if the user prefers reduced motion. */
export function animate(element, keyframes, duration) {
    return element.animate(keyframes, {
        duration: reducedMotion.matches ? 0 : duration,
        easing: EASE_IN_OUT_QUAD,
        fill: "forwards",
    }).finished;
}
