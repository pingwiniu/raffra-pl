const OPENING_DURATION = 500;
const CLOSING_DURATION = 250;

const root = document.documentElement;
const toggle = document.querySelector(".menu-toggle");
const items = document.querySelector(".menu-items");

// Styles for each state live in css/styles.css.
function setState(state) {
    root.dataset.menu = state;
}

function open() {
    if (root.dataset.menu !== "closed") return;

    toggle.setAttribute("aria-expanded", "true");
    setState("opening");
    setTimeout(setState, OPENING_DURATION, "open");
}

function close() {
    if (root.dataset.menu !== "open") return;

    // Don't leave keyboard focus on a link that is about to disappear.
    if (items.contains(document.activeElement)) toggle.focus();

    toggle.setAttribute("aria-expanded", "false");
    setState("closing");
    setTimeout(setState, CLOSING_DURATION, "closed");
}

export function initMenu() {
    setState("closed");

    toggle.addEventListener("click", () => {
        if (root.dataset.menu === "open") close();
        else open();
    });

    items.addEventListener("click", (event) => {
        if (event.target.closest(".menu-item")) close();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") close();
    });
}
