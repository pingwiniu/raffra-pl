import { animate } from "./animate.js";
import { showBackground } from "./background.js";

const SERVICES = [
    "OBSŁUGA NIERUCHOMOŚCI",
    "ZARZĄDZANIE WYNAJMEM",
    "SERWIS SPRZĄTAJĄCY",
    "ZARZĄDZANIE MIESZKANIEM",
    "NAJEMCA ONLINE",
    "DORADZTWO I WYPOSAŻENIE",
    "USŁUGI REMONTOWE",
];

const BACKGROUNDS = [25, 19, 23, 20, 27, 30].map((id) => `assets/backgrounds/DJI_00${id}.webp`);

const SERVICE_INTERVAL = 3000;
const BACKGROUND_INTERVAL = 15000;

const home = document.querySelector('[data-section="home"]');
const service = home.querySelector("[data-rotator]");

let serviceIndex = 0;
let backgroundIndex = 0;

async function showNextService() {
    serviceIndex = (serviceIndex + 1) % SERVICES.length;

    await animate(service, { opacity: [1, 0], transform: ["none", "translateX(50px)"] }, 500);
    service.textContent = SERVICES[serviceIndex];
    await animate(service, { opacity: [0, 1], transform: ["translateX(-50px)", "none"] }, 500);
}

function showNextBackground() {
    backgroundIndex = (backgroundIndex + 1) % BACKGROUNDS.length;
    showBackground(BACKGROUNDS[backgroundIndex], 800);
}

/** Rotates the service name and the background image while the home section is visible. */
export function startHomeRotation() {
    const whileHome = (callback) => () => {
        if (!home.hidden) callback();
    };

    setInterval(whileHome(showNextService), SERVICE_INTERVAL);
    setInterval(whileHome(showNextBackground), BACKGROUND_INTERVAL);
}
