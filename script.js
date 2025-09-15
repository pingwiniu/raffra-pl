document.Animate = true;

document.addEventListener("DOMContentLoaded", function() {
    var h1Timeline = anime.timeline({
        easing: 'easeOutExpo',
        duration: 750
    });
    h1Timeline
        .add({
            targets: 'h1',
            translateX: [-100, 0],
            opacity: [0, 1],
        });
    var h2Timeline = anime.timeline({
        easing: 'easeOutExpo',
        duration: 750
    });
    h2Timeline
        .add({
            targets: 'h2',
            translateX: [-100, 0],
            opacity: [0, 1],
        });

    var pTimeline = anime.timeline({
        easing: 'easeOutExpo',
        duration: 750
    });
    pTimeline
        .add({
            targets: 'p',
            translateX: [-100, 0],
            opacity: [0, 1],
        });

    var masterTimeline = anime.timeline();
    masterTimeline
        .add(h1Timeline)
        .add(h2Timeline)
        .add(pTimeline)

    var socialIcons = document.querySelectorAll('.social-icon');

    socialIcons.forEach(function(icon, index) {
        anime({
            targets: icon,
            opacity: [0, 1],
            easing: 'easeOutExpo',
            duration: 240,
            delay: 140 * (index + 1)
        });
    });

    var services = [
        "OBSŁUGA NIERUCHOMOŚCI",
        "ZARZĄDZANIE WYNAJMEM",
        "SERWIS SPRZĄTAJĄCY",
        "ZARZĄDZANIE MIESZKANIEM",
        "NAJEMCA ONLINE",
        "DORADZTWO I WYPOSAŻENIE",
        "USŁUGI REMONTOWE"
    ];

    var currentIndex = 0;

    setInterval(() => {
        if (document.Animate) {
            var nextIndex = (currentIndex + 1) % services.length;
            anime({
                targets: '#service',
                translateX: [0, 50],
                opacity: [1, 0],
                easing: 'easeInOutQuad',
                duration: 500,
                complete: function() {
                    document.getElementById('service').textContent = services[nextIndex];
                    anime({
                        targets: '#service',
                        translateX: [-50, 0],
                        opacity: [0, 1],
                        easing: 'easeInOutQuad',
                        duration: 500
                    });
                }
            });
        currentIndex = nextIndex;
    }
    }, 3000);

    // Background image rotation
    var backgroundImages = [
        "assets/img/DJI_0025.jpg",
        "assets/img/DJI_0019.jpg",
        "assets/img/DJI_0023.jpg",
        "assets/img/DJI_0020.jpg",
        "assets/img/DJI_0027.jpg",
        "assets/img/DJI_0030.jpg"
    ];

    var currentBgIndex = 0;
    var backgroundElement = document.querySelector('.background-video');

    setInterval(() => {
        if (document.Animate) {
            var nextBgIndex = (currentBgIndex + 1) % backgroundImages.length;
            
            anime({
                targets: backgroundElement,
                opacity: [1, 0],
                duration: 800,
                easing: 'easeInOutQuad',
                complete: function() {
                    backgroundElement.src = backgroundImages[nextBgIndex];
                    anime({
                        targets: backgroundElement,
                        opacity: [0, 1],
                        duration: 800,
                        easing: 'easeInOutQuad'
                    });
                }
            });
            currentBgIndex = nextBgIndex;
        }
    }, 15000); // Change background every 15 seconds

});