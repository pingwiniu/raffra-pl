import { initCursor } from "./cursor.js";
import { startHomeRotation } from "./home.js";
import { initMenu } from "./menu.js";
import { initSections } from "./sections.js";

initMenu();
initSections();
startHomeRotation();

// Matches the breakpoint in css/styles.css below which the native cursor is used.
if (window.matchMedia("(width > 768px)").matches) {
    initCursor();
}
