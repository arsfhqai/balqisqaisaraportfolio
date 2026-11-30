// ==========================================
// CREATIVE HOMEPAGE ANIMATION
// ==========================================

(function () {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // ======================================
    // TYPING ANIMATION
    // ======================================

    const typing = document.getElementById("homeTyping");

    const words = [
        "Information Management Student",
        "Creative Thinker",
        "Digital Enthusiast",
        "Lifelong Learner"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeText() {

        if (!typing) return;

        const currentWord = words[wordIndex];

        typing.textContent =
            currentWord.substring(0, charIndex);

        if (!deleting) {

            if (charIndex < currentWord.length) {

                charIndex++;
                setTimeout(typeText, 80);

            } else {

                deleting = true;
                setTimeout(typeText, 1800);
            }

        } else {

            if (charIndex > 0) {

                charIndex--;
                setTimeout(typeText, 40);

            } else {

                deleting = false;

                wordIndex =
                    (wordIndex + 1) % words.length;

                setTimeout(typeText, 300);
            }
        }
    }

    if (typing && !reducedMotion) {
        typeText();
    }

    // ======================================
    // SCROLL REVEAL ANIMATION
    // ======================================

    if (
        !reducedMotion &&
        "IntersectionObserver" in window
    ) {

        const observer = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "home-visible"
                        );

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.08
            }
        );

        document.querySelectorAll(".home-reveal")
            .forEach(function (section) {

                section.classList.add("home-waiting");

                observer.observe(section);

            });
    }

    // ======================================
    // SMOOTH SCROLL
    // ======================================

    const scrollButton =
        document.querySelector(".home-scroll");

    if (scrollButton) {

        scrollButton.addEventListener(
            "click",
            function (event) {

                const target =
                    document.getElementById("exploreWorld");

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion
                        ? "auto"
                        : "smooth"
                });
            }
        );
    }

    // ======================================
    // PAUSE MOVING SKILLS BANNER
    // ======================================

    const pauseButton =
        document.getElementById("homePause");

    const marquee =
        document.querySelector(".home-marquee");

    if (pauseButton && marquee) {

        pauseButton.addEventListener("click", function () {

            const paused = marquee.classList.toggle(
                "home-paused"
            );

            pauseButton.textContent =
                paused ? "Resume Animation" : "Pause Animation";

            pauseButton.setAttribute(
                "aria-pressed",
                String(paused)
            );

        });
    }

})();