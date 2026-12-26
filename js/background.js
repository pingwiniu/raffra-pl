import { animate } from "./animate.js";

const image = document.querySelector(".background");

let current = image.getAttribute("src");
let latestRequest = 0;

async function preload(src) {
    const next = new Image();
    next.src = src;
    await next.decode();
}

/** Cross-fades the background to another image. A newer call supersedes one still in progress. */
export async function showBackground(src, duration) {
    if (src === current) return;

    const request = ++latestRequest;
    current = src;

    try {
        await preload(src);
    } catch (error) {
        console.error(`Could not load background ${src}`, error);
        if (request === latestRequest) current = image.getAttribute("src");
        return;
    }
    if (request !== latestRequest) return;

    await animate(image, { opacity: 0 }, duration);
    if (request !== latestRequest) return;

    image.src = src;
    await animate(image, { opacity: 1 }, duration);
}
