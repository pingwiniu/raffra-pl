const menu = document.querySelector('.menu');
const icon = document.querySelector('.menu i');
const items = document.querySelector('.menu-items');
const menuItems = document.querySelectorAll('.menu-item');
const socialIcons = document.querySelectorAll('.social-icon');
const contactItems = document.querySelectorAll('.contact-item a');
const madeBy = document.querySelector('.madeby');
const copyright = document.querySelector('.copyright');
const cursor = document.querySelector('#cursor');
const cursorBorder = document.querySelector('#cursor-border');
const heroContainer = document.querySelector('.hero');
const contactInfo = document.querySelector('.contact-info');

const cursorPos = { x: 0, y: 0 };
const cursorBorderPos = { x: 0, y: 0 };

let isTransitioning = false;
let inMenu = false;
let isHoveringDataCursor = false;
let counter = 1;

document.addEventListener('mousemove', (e) => {
    cursorPos.x = e.clientX;
    cursorPos.y = e.clientY;
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    if (!isHoveringDataCursor) {
        cursorBorder.style.backgroundColor = 'rgba(0, 0, 0, 0)';
        cursorBorder.style.setProperty('--size', '50px');
    }
});

requestAnimationFrame(function loop() {
    const easing = 8;
    cursorBorderPos.x += (cursorPos.x - cursorBorderPos.x) / easing;
    cursorBorderPos.y += (cursorPos.y - cursorBorderPos.y) / easing;
    cursorBorder.style.transform = `translate(${cursorBorderPos.x}px, ${cursorBorderPos.y}px)`;
    requestAnimationFrame(loop);
});

document.querySelectorAll('[data-cursor]').forEach((item) => {
    item.addEventListener('mouseover', () => {
        isHoveringDataCursor = true;
        const cursorType = item.dataset.cursor;
        if (cursorType === 'pointer') {
            cursorBorder.style.backgroundColor = inMenu ? 'rgba(0, 0, 0, .6)' : 'rgba(255, 255, 255, .6)';
            cursorBorder.style.setProperty('--size', '30px');
        } else if (cursorType === 'pointer2') {
            cursorBorder.style.backgroundColor = 'white';
            cursorBorder.style.mixBlendMode = 'difference';
            cursorBorder.style.setProperty('--size', '80px');
        }
    });

    item.addEventListener('mouseout', () => {
        isHoveringDataCursor = false;
    });
});

icon.addEventListener('click', () => {
    if (isTransitioning) return;

    isTransitioning = true;
    inMenu = !menu.classList.contains('expand');

    if (inMenu) {
        expandMenu();
    } else {
        collapseMenu();
    }
});

function expandMenu() {
    contactInfo.style.transition = 'all 0.5s ease';
    items.classList.add('active');
    menu.classList.add('expand');
    icon.classList.replace('fa-bars', 'fa-xmark');
    icon.classList.add('rotate');
    copyright.classList.add('black');
    if (isMobile) {
        contactInfo.style.opacity = 1;
    }
    updateCursorStyles('black', 'rgba(0, 0, 0, .6)', '0 0 0 1px black');
    socialIcons.forEach(icon => icon.classList.add('black'));

    if (!isMobile) {
        madeBy.classList.add('black');
        contactItems.forEach(item => {
            item.classList.add('black');
        });
    }

    setTimeout(() => {
        items.style.opacity = 1;
        items.style.transition = 'all 0.5s ease';
        items.style.transform = 'translateY(0)';
        resetCursorTransition();
        isTransitioning = false;
    }, 500);
}

function collapseMenu() {
    items.style.opacity = 0;
    items.style.transition = 'all 0.25s ease';
    items.style.transform = 'translateY(-600px)';

    if (!isMobile) {
        madeBy.classList.remove('black');
        contactItems.forEach(item => {
            item.classList.remove('black');
        });
    }

    setTimeout(() => {
        contactInfo.style.transition = 'all 0.5s ease';
        if (isMobile) {
            contactInfo.style.opacity = 0;
        }
        menu.classList.remove('expand');
        icon.classList.replace('fa-xmark', 'fa-bars');
        icon.classList.remove('rotate');
        copyright.classList.remove('black');
        updateCursorStyles('white', 'rgba(255, 255, 255, .6)', '0 0 0 1px white');
        socialIcons.forEach(icon => icon.classList.remove('black'));
        items.classList.remove('active');
        resetCursorTransition();
        isTransitioning = false;
        inMenu = false;
    }, 250);
}

function updateCursorStyles(cursorBgColor, cursorBorderBgColor, cursorBorderShadow) {
    cursor.style.backgroundColor = cursorBgColor;
    cursorBorder.style.backgroundColor = cursorBorderBgColor;
    cursorBorder.style.boxShadow = cursorBorderShadow;
    cursorBorder.style.setProperty('transition', 'top 0.15s ease-out, left 0.15s ease-out, width 0.15s ease-out, height 0.15s ease-out, background-color 1s ease-out, box-shadow 1.2s ease');
}

function resetCursorTransition() {
    cursorBorder.style.setProperty('transition', 'top 0.15s ease-out, left 0.15s ease-out, width 0.15s ease-out, height 0.15s ease-out, background-color 0.15s ease-out, box-shadow 0.15s ease');
}

const isMobile = window.innerWidth <= 768;

if (isMobile) {
    cursor.style.display = 'none';
    cursorBorder.style.display = 'none';
}


menuItems.forEach(item => {
    item.addEventListener('click', () => {
        const sectionId = item.getAttribute('data-section-id');
        const sectionConfig = document.Config[sectionId];

        if (sectionConfig) {


            window.location.hash = sectionId;

            heroContainer.innerHTML = sectionConfig.htmlContent;

            // Change background image if specified
            if (sectionConfig.backgroundImage) {
                const backgroundElement = document.querySelector('.background-video');
                if (backgroundElement) {
                    anime({
                        targets: backgroundElement,
                        opacity: [1, 0],
                        duration: 500,
                        easing: 'easeInOutQuad',
                        complete: function() {
                            backgroundElement.src = sectionConfig.backgroundImage;
                            anime({
                                targets: backgroundElement,
                                opacity: [0, 1],
                                duration: 500,
                                easing: 'easeInOutQuad'
                            });
                        }
                    });
                }
            }

            if (sectionConfig.cssChanges) {
                for (const [selector, styles] of Object.entries(sectionConfig.cssChanges)) {
                    const elements = document.querySelectorAll(selector);
                    elements.forEach(element => {
                        for (const [property, value] of Object.entries(styles)) {
                            element.style[property] = value;
                        }
                    });
                }
            }

            document.Animate = sectionConfig.documentAble;

            if (sectionConfig.customCode) {
                sectionConfig.customCode();
            }

            let p = document.querySelector('.hero-content p');
            let h1 = document.querySelector('.hero-content h1');
            if (p) {
                p.style.opacity = "1";
            }
            if (h1) {
                h1.style.opacity = "1";
            }
            collapseMenu();
        } else {
            console.error(`No configuration found for section ID: ${sectionId}`);
        }
    });
});

window.addEventListener('load', () => {
    const sectionId = window.location.hash.substring(1);
    if (sectionId) {
        const sectionConfig = document.Config[sectionId];
        if (sectionConfig) {
            heroContainer.innerHTML = sectionConfig.htmlContent;

            if (sectionConfig.cssChanges) {
                for (const [selector, styles] of Object.entries(sectionConfig.cssChanges)) {
                    const elements = document.querySelectorAll(selector);
                    elements.forEach(element => {
                        for (const [property, value] of Object.entries(styles)) {
                            element.style[property] = value;
                        }
                    });
                }
            }

            document.Animate = sectionConfig.documentAble;

            if (sectionConfig.customCode) {
                sectionConfig.customCode();
            }

            let p = document.querySelector('.hero-content p');
            let h1 = document.querySelector('.hero-content h1');
            if (p) {
                p.style.opacity = "1";
            }
            if (h1) {
                h1.style.opacity = "1";
            }
        } else {
            console.error(`No configuration found for section ID: ${sectionId}`);
        }
    }
});

