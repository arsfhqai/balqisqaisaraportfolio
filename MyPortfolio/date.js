// ==========================================
// LIVE DATE - MALAYSIA TIME
// ==========================================

(function () {

    const footer = document.querySelector("footer");

    if (!footer) return;

    const dateDisplay = document.createElement("div");

    dateDisplay.id = "liveDate";

    footer.prepend(dateDisplay);

    // DATE DESIGN

    const style = document.createElement("style");

    style.textContent = `
        #liveDate {
            font-family: 'Montserrat', sans-serif;
            font-size: 16px;
            font-weight: 600;
            color: inherit;
            text-align: center;
            margin-bottom: 8px;
        }

        #liveDate sup {
            font-size: 10px;
            vertical-align: super;
        }
    `;

    document.head.appendChild(style);

    // DATE SUFFIX

    function getSuffix(day) {

        if (day >= 11 && day <= 13) {
            return "th";
        }

        switch (day % 10) {
            case 1: return "st";
            case 2: return "nd";
            case 3: return "rd";
            default: return "th";
        }
    }

    // UPDATE CURRENT DATE

    function updateDate() {

        const now = new Date();

        const parts = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Kuala_Lumpur",
            day: "numeric",
            month: "long",
            year: "numeric"
        }).formatToParts(now);

        const day = Number(
            parts.find(p => p.type === "day").value
        );

        const month =
            parts.find(p => p.type === "month").value;

        const year =
            parts.find(p => p.type === "year").value;

        dateDisplay.innerHTML =
            day + "<sup>" + getSuffix(day) + "</sup> "
            + month + " " + year;
    }

    updateDate();

    setInterval(updateDate, 1000);

})();