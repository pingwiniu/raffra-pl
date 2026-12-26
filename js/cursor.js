const EASING = 8;

const cursor = document.querySelector("#cursor");
const border = document.querySelector("#cursor-border");

const pointer = { x: 0, y: 0 };
const trail = { x: 0, y: 0 };

function moveTo(element, { x, y }) {
    element.style.transform = `translate(${x}px, ${y}px)`;
}

function followPointer() {
    trail.x += (pointer.x - trail.x) / EASING;
    trail.y += (pointer.y - trail.y) / EASING;
    moveTo(border, trail);
    requestAnimationFrame(followPointer);
}

/** Replaces the native cursor with a dot and a ring that trails behind it. */
export function initCursor() {
    document.addEventListener("mousemove", (event) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        moveTo(cursor, pointer);
        border.classList.toggle("hovering", event.target.closest?.("[data-cursor]") != null);
    });

    requestAnimationFrame(followPointer);
}
