
// ==========================================
// BALQIS - LIGHT AND DARK MODE
// ORIGINAL WEBSITE DESIGN PRESERVED
// ==========================================

(function () {

    const logo = document.querySelector(".logo");

    if (!logo) {
        return;
    }

    // ======================================
    // DARK MODE COLOURS ONLY
    // ======================================

    const style = document.createElement("style");

    style.textContent = `

        /* ORIGINAL LOGO */

        .logo {
            cursor: pointer;
        }


        /* DARK MODE COLOUR VARIABLES */

        body.dark-mode {

            --dark-blue: #E1ECF3;
            --medium-blue: #B5CAD9;
            --steel-blue: #91B4CA;
            --light-blue: #354E63;

            --dark: #E1ECF3;
            --primary: #B5CAD9;
            --accent: #91B4CA;
            --light: #354E63;

            --background: #182630;
            --white: #263849;

            background-color: var(--background);
            color: #E1ECF3;

        }


        /* NAVIGATION BAR */

        body.dark-mode header {

            background-color: #263849;

        }


        /* HERO SECTION GRADIENT */

        body.dark-mode .page-hero,
        body.dark-mode .about-hero {

            background-image: linear-gradient(
                135deg,
                #182630,
                #263849
            );

        }


        /* ABOUT ME CARDS */

        body.dark-mode .intro-card,
        body.dark-mode .biodata-card,
        body.dark-mode .feature-card,
        body.dark-mode .hobby-card {

            background-color: #263849;

        }


        /* EXPERIENCES CARDS */

        body.dark-mode .experience-card,
        body.dark-mode .skill-card {

            background-color: #263849;

        }


        /* ACHIEVEMENTS CARDS */

        body.dark-mode .certificate-card,
        body.dark-mode .reflection {

            background-color: #263849;

        }


        /* PORTFOLIO CARDS */

        body.dark-mode .project-card,
        body.dark-mode .skills-box {

            background-color: #263849;

        }


        /* CONTACT CARDS */

        body.dark-mode .contact-card {

            background-color: #263849;

        }


        /* ORIGINAL DARK COLOUR SECTIONS */

        body.dark-mode .education-card,
        body.dark-mode .goal-card,
        body.dark-mode .overview,
        body.dark-mode .contact-message {

            background-color: #263849;
            color: #FFFFFF;

        }

        body.dark-mode .overview-number {

            color: #A8C5D8;

        }


        /* TAGS AND MEDIA BACKGROUNDS */

        body.dark-mode .interest-tag,
        body.dark-mode .role-tag,
        body.dark-mode .certificate-date,
        body.dark-mode .certificate-image,
        body.dark-mode .project-category,
        body.dark-mode .project-media,
        body.dark-mode .skill-tags span,
        body.dark-mode .gallery a {

            background-color: #354E63;

        }

        body.dark-mode .project-media video {

            background-color: #101B24;

        }


        /* BOTTOM SECTIONS */

        body.dark-mode .bottom-section,
        body.dark-mode .page-actions {

            background-color: #263849;

        }


        /* ORIGINAL BUTTON COLOURS */

        body.dark-mode .btn {

            border-color: #7396AC;

        }

        body.dark-mode .btn-primary,
        body.dark-mode .project-link {

            background-color: #466780;
            color: #FFFFFF;

        }

        body.dark-mode .btn-primary:hover,
        body.dark-mode .project-link:hover {

            background-color: #354E63;
            border-color: #91B4CA;

        }

        body.dark-mode .btn-outline {

            color: #E1ECF3;

        }

        body.dark-mode .btn-outline:hover {

            background-color: #354E63;
            color: #FFFFFF;

        }


        /* FOOTER */

        body.dark-mode footer {

            background-color: #101B24;
            color: #FFFFFF;

        }


        /* BACKGROUND MUSIC BUTTON */

        body.dark-mode .music-button {

            background-color: #466780;
            color: #FFFFFF;

        }

        body.dark-mode .music-button:hover {

            background-color: #354E63;

        }

        body.dark-mode .music-button.playing {

            background-color: #7396AC;
            color: #101B24;

        }


        /* CLOCK AND LIVE WEATHER TEXT */

        body.dark-mode #clockWeather,
        body.dark-mode #liveWeather {

            border-color: #466780;

        }

        body.dark-mode #clockPeriod,
        body.dark-mode #weatherTemperature {

            color: #E1ECF3;

        }

        body.dark-mode #weatherDescription,
        body.dark-mode .clock-period small {

            color: #B5CAD9;

        }

    `;

    document.head.appendChild(style);


    // ======================================
    // APPLY LIGHT OR DARK MODE
    // ======================================

    function applyTheme(theme) {

        const isDark = theme === "dark";

        document.body.classList.toggle(
            "dark-mode",
            isDark
        );

        logo.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        logo.title = isDark
            ? "Switch to Light Mode"
            : "Switch to Dark Mode";

    }


    // ======================================
    // SAVE THEME PREFERENCE
    // ======================================

    function saveTheme(theme) {

        try {

            localStorage.setItem(
                "balqisWebsiteTheme",
                theme
            );

        } catch (error) {

            console.warn("Theme storage unavailable.");

        }

    }


    // ======================================
    // LOAD SAVED THEME
    // ======================================

    function loadTheme() {

        try {

            return localStorage.getItem(
                "balqisWebsiteTheme"
            ) || "light";

        } catch (error) {

            return "light";

        }

    }


    // ======================================
    // SWITCH THEME
    // ======================================

    function toggleTheme() {

        const isDark =
            document.body.classList.contains("dark-mode");

        const newTheme = isDark
            ? "light"
            : "dark";

        applyTheme(newTheme);

        saveTheme(newTheme);

    }


    // ======================================
    // BALQIS LOGO AS THEME SWITCH
    // ======================================

    logo.removeAttribute("href");

    logo.removeAttribute("target");

    logo.setAttribute("role", "button");

    logo.setAttribute("tabindex", "0");

    logo.setAttribute(
        "aria-label",
        "Toggle dark mode"
    );

    logo.addEventListener("click", function (event) {

        event.preventDefault();

        toggleTheme();

    });


    // KEYBOARD SUPPORT

    logo.addEventListener("keydown", function (event) {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            logo.click();

        }

    });


    // ======================================
    // SYNC THEME BETWEEN TABS
    // ======================================

    window.addEventListener("storage", function (event) {

        if (event.key === "balqisWebsiteTheme") {

            applyTheme(event.newValue || "light");

        }

    });


    // ======================================
    // START WITH SAVED THEME
    // ======================================

    applyTheme(loadTheme());

})();
