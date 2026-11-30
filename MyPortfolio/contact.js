// ==========================================
// INTERACTIVE CONTACT PAGE
// ==========================================

(function () {

    // ======================================
    // COPY EMAIL AND PHONE NUMBER
    // ======================================

    document.querySelectorAll(".contact-copy")
        .forEach(function (button) {

            const originalText = button.innerHTML;
            let resetTimer;

            button.addEventListener("click", async function () {

                const card = button.closest(".contact-card");

                const link = card.querySelector(".contact-link");

                const value = link.textContent.trim();

                clearTimeout(resetTimer);

                try {

                    if (navigator.clipboard &&
                        window.isSecureContext) {

                        await navigator.clipboard.writeText(value);

                    } else {

                        const temp = document.createElement("textarea");

                        temp.value = value;
                        temp.style.position = "fixed";
                        temp.style.opacity = "0";

                        document.body.appendChild(temp);

                        temp.select();

                        const copied = document.execCommand("copy");

                        temp.remove();

                        if (!copied) {
                            throw new Error("Copy failed");
                        }

                    }

                    button.innerHTML =
                        '<i class="fa-solid fa-check"></i> Copied!';

                    button.classList.add("copied");

                } catch (error) {

                    button.textContent = "Please copy manually";

                }

                resetTimer = setTimeout(function () {

                    button.innerHTML = originalText;

                    button.classList.remove("copied");

                }, 2000);

            });

        });


    // ======================================
    // CONTACT FORM
    // ======================================

    const form = document.getElementById("contactForm");

    const subject = document.getElementById("contactSubject");

    const otherField = document.getElementById("otherSubjectField");

    const otherSubject = document.getElementById("otherSubject");

    const message = document.getElementById("contactText");

    const counter = document.getElementById("characterCount");

    const feedback = document.getElementById("contactFeedback");


    // ======================================
    // SHOW OTHERS SUBJECT
    // ======================================

    function updateSubject() {

        const isOther = subject.value === "Others";

        otherField.hidden = !isOther;

        otherSubject.required = isOther;

        otherSubject.disabled = !isOther;

        if (!isOther) {

            otherSubject.value = "";

        }

    }

    subject.addEventListener("change", updateSubject);

    updateSubject();


    // ======================================
    // CHARACTER COUNTER
    // ======================================

    function updateCounter() {

        const length = message.value.length;

        counter.textContent = length + " / 1000";

    }

    message.addEventListener("input", updateCounter);

    updateCounter();


    // ======================================
    // PREPARE EMAIL
    // ======================================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document
            .getElementById("contactName").value.trim();

        const email = document
            .getElementById("contactEmail").value.trim();

        const selectedSubject =
            subject.value === "Others"
                ? otherSubject.value.trim()
                : subject.value;

        const messageText = message.value.trim();

        if (!name || !email || !selectedSubject || !messageText) {

            feedback.hidden = false;

            feedback.textContent =
                "Please complete all required fields.";

            return;

        }

        const recipientLink =
            document.querySelector(
                '.contact-upgrade a[href^="mailto:"]'
            );

        if (!recipientLink) {

            feedback.hidden = false;

            feedback.textContent =
                "Email address is currently unavailable.";

            return;

        }

        const recipient = recipientLink
            .getAttribute("href")
            .substring(7);

        const emailBody =
            "Hello,\n\n" +
            messageText +
            "\n\n" +
            "From: " + name +
            "\n" +
            "Email: " + email;

        const mailtoLink =
            "mailto:" + recipient +
            "?subject=" + encodeURIComponent(selectedSubject) +
            "&body=" + encodeURIComponent(emailBody);

        feedback.hidden = false;

        feedback.textContent =
            "Your email draft is ready. " +
            "Please send it through your email application. " +
            "If the application does not open, use the email address above.";

        window.location.href = mailtoLink;

    });


    // ======================================
    // RESET FORM
    // ======================================

    form.addEventListener("reset", function () {

        setTimeout(function () {

            updateSubject();

            updateCounter();

            feedback.hidden = true;

            feedback.textContent = "";

        }, 0);

    });


    // ======================================
    // SCROLL REVEAL ANIMATION
    // ======================================

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        !reducedMotion &&
        "IntersectionObserver" in window
    ) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "contact-visible"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.08
            }

        );

        document.querySelectorAll(".contact-reveal")
            .forEach(function (section) {

                section.classList.add("contact-waiting");

                observer.observe(section);

            });

    }

})();