document.Animate = true;

document.addEventListener    var services = [
        "OBSŁUGA NIERUCHOMOŚCI",
        "ZARZĄDZANIE WYNAJMEM",
        "SERWIS SPRZĄTAJĄCY",
        "ZARZĄDZANIE MIESZKANIEM",
        "NAJEMCA ONLINE",
        "DORADZTWO I WYPOSAŻENIE",
        "USŁUGI REMONTOWE"
    ];entLoaded", function() {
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
        "OBSÅUGA NIERUCHOMOÅšCI",
        "ZARZÄ„DZANIE WYNAJMEM",
        "SERWIS SPRZÄ„TAJÄ„CY",
        "ZARZÄ„DZANIE MIESZKANIEM",
        "NAJEMCA ONLINE",
        "DORADZTWO I WYPOSAÅ»ENIE",
        "USÅUGI REMONTOWE"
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
});



