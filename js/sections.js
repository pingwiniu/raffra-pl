import { showBackground } from "./background.js";

const DEFAULT_SECTION = "home";

const sections = new Map(
    [...document.querySelectorAll("[data-section]")].map((section) => [section.dataset.section, section]),
);

function showSectionFromHash() {
    const id = location.hash.slice(1) || DEFAULT_SECTION;
    const active = sections.get(id);

    if (!active) {
        console.error(`Unknown section: ${id}`);
        return;
    }

    for (const section of sections.values()) {
        section.hidden = section !== active;
    }

    if (active.dataset.background) {
        showBackground(active.dataset.background, 500);
    }
}

/** Keeps the visible section in sync with the URL hash, including back/forward navigation. */
export function initSections() {
    showSectionFromHash();

    window.addEventListener("hashchange", () => {
        // The intro only plays on first load, not when returning to the home section.
        sections.get(DEFAULT_SECTION).classList.remove("intro");
        showSectionFromHash();
    });
}
