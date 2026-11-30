
// ==========================================
// RETRO FLIP CLOCK + LIVE WEATHER
// LOCATION PERMISSION - ASK ONLY ONCE
// ==========================================

(function () {

    // FIND WEBSITE LOGO

    const logo = document.querySelector(".logo");

    if (!logo) {
        return;
    }

    if (document.getElementById("clockWeather")) {
        return;
    }


    // ======================================
    // CREATE CLOCK AND WEATHER HTML
    // ======================================

    const widget = document.createElement("div");

    widget.id = "clockWeather";

    widget.innerHTML = `

        <div class="retro-clock">

            <div class="flip-unit" id="flipHour">00</div>

            <div class="flip-unit" id="flipMinute">00</div>

            <div class="flip-unit" id="flipSecond">00</div>

            <div class="clock-period">

                <span id="clockPeriod">AM</span>

                <small>MYT</small>

            </div>

        </div>

        <div id="liveWeather" hidden>

            <div id="weatherIcon"></div>

            <div class="weather-info">

                <div id="weatherTemperature"></div>

                <div id="weatherDescription"></div>

            </div>

        </div>

    `;


    // PLACE CLOCK BESIDE BALQIS LOGO

    const logoGroup = document.createElement("div");

    logoGroup.className = "logo-clock-group";

    logo.parentNode.insertBefore(logoGroup, logo);

    logoGroup.appendChild(logo);

    logoGroup.appendChild(widget);


    // ======================================
    // CLOCK AND WEATHER CSS DESIGN
    // ======================================

    const style = document.createElement("style");

    style.textContent = `

        .logo-clock-group {
            display: flex;
            align-items: center;
            gap: 18px;
            flex-shrink: 0;
        }

        #clockWeather {
            display: flex;
            align-items: center;
            gap: 15px;
            padding-left: 18px;
            border-left: 1px solid #C7D9E5;
            font-family: 'Montserrat', Arial, sans-serif;
        }

        .retro-clock {
            display: flex;
            align-items: center;
            gap: 4px;
        }

        .flip-unit {
            position: relative;
            width: 34px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(
                to bottom,
                #354E63 50%,
                #263849 50%
            );
            color: #FFFFFF;
            border-radius: 5px;
            font-family: monospace;
            font-size: 23px;
            font-weight: bold;
            font-variant-numeric: tabular-nums;
            box-shadow: 0 3px 6px rgba(0,0,0,0.12);
            overflow: hidden;
        }

        .flip-unit::after {
            content: "";
            position: absolute;
            top: 50%;
            left: 0;
            width: 100%;
            height: 1px;
            background: rgba(0,0,0,0.5);
        }

        .flip-unit.flipping {
            animation: retroFlip 0.35s ease;
        }

        @keyframes retroFlip {

            0% {
                transform: perspective(200px)
                           rotateX(0deg);
            }

            50% {
                transform: perspective(200px)
                           rotateX(-75deg);
            }

            100% {
                transform: perspective(200px)
                           rotateX(0deg);
            }

        }

        .clock-period {
            display: flex;
            flex-direction: column;
            margin-left: 4px;
            line-height: 1.4;
        }

        #clockPeriod {
            font-size: 10px;
            font-weight: 800;
            color: #263849;
        }

        .clock-period small {
            font-size: 8px;
            font-weight: 600;
            color: #7396AC;
        }

        /* LIVE WEATHER DESIGN */

        #liveWeather {
            display: flex;
            align-items: center;
            gap: 7px;
            border-left: 1px solid #C7D9E5;
            padding-left: 15px;
        }

        #liveWeather[hidden] {
            display: none !important;
        }

        #weatherIcon {
            font-size: 28px;
            line-height: 1;
        }

        .weather-info {
            display: flex;
            flex-direction: column;
            line-height: 1.4;
        }

        #weatherTemperature {
            font-size: 19px;
            font-weight: 800;
            color: #263849;
        }

        #weatherDescription {
            font-size: 9px;
            font-weight: 500;
            color: #466780;
            white-space: nowrap;
        }


        /* RESPONSIVE DESIGN */

        @media (max-width: 1200px) {

            .navbar {
                flex-wrap: wrap;
            }

            .logo-clock-group {
                gap: 12px;
            }

            #clockWeather {
                gap: 10px;
                padding-left: 12px;
            }

        }

        @media (max-width: 600px) {

            .logo-clock-group {
                flex-wrap: wrap;
                justify-content: center;
                flex-shrink: 1;
                gap: 10px;
            }

            #clockWeather {
                border-left: none;
                padding-left: 0;
                gap: 8px;
            }

            .flip-unit {
                width: 28px;
                height: 34px;
                font-size: 19px;
            }

            #weatherTemperature {
                font-size: 16px;
            }

            #weatherIcon {
                font-size: 23px;
            }

            #liveWeather {
                padding-left: 8px;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            .flip-unit.flipping {
                animation: none;
            }

        }

    `;

    document.head.appendChild(style);


    // ======================================
    // RETRO FLIP CLOCK FUNCTION
    // ======================================

    function updateFlip(id, value) {

        const element = document.getElementById(id);

        if (element.textContent !== value) {

            element.classList.remove("flipping");

            void element.offsetWidth;

            element.textContent = value;

            element.classList.add("flipping");

        }

    }


    function updateClock() {

        const now = new Date();

        const parts = new Intl.DateTimeFormat("en-US", {

            timeZone: "Asia/Kuala_Lumpur",

            hour: "2-digit",

            minute: "2-digit",

            second: "2-digit",

            hour12: true

        }).formatToParts(now);


        function getPart(type) {

            return parts.find(
                part => part.type === type
            ).value;

        }

        updateFlip("flipHour", getPart("hour"));

        updateFlip("flipMinute", getPart("minute"));

        updateFlip("flipSecond", getPart("second"));

        document.getElementById(
            "clockPeriod"
        ).textContent = getPart("dayPeriod");

    }

    updateClock();

    setInterval(updateClock, 1000);


    // ======================================
    // WEATHER ICON AND DESCRIPTION
    // ======================================

    function getWeatherInfo(code, isDay) {

        if (code === 0) {

            return isDay
                ? ["☀️", "Sunny"]
                : ["🌙", "Clear Night"];

        }

        if (code === 1 || code === 2) {

            return isDay
                ? ["⛅", "Partly Cloudy"]
                : ["☁️", "Partly Cloudy"];

        }

        if (code === 3) {
            return ["☁️", "Cloudy"];
        }

        if (code === 45 || code === 48) {
            return ["🌫️", "Foggy"];
        }

        if ([51, 53, 55, 56, 57].includes(code)) {
            return ["🌦️", "Drizzle"];
        }

        if ([61, 63, 65, 66, 67].includes(code)) {
            return ["🌧️", "Rainy"];
        }

        if ([71, 73, 75, 77, 85, 86].includes(code)) {
            return ["❄️", "Snow"];
        }

        if ([80, 81, 82].includes(code)) {
            return ["🌧️", "Rain Showers"];
        }

        if ([95, 96, 99].includes(code)) {
            return ["⛈️", "Thunderstorm"];
        }

        return ["🌡️", "Local Weather"];

    }


    // ======================================
    // WEATHER VARIABLES
    // ======================================

    const weatherBox = document.getElementById(
        "liveWeather"
    );

    let weatherTimer;

    let weatherAllowed = false;


    // ======================================
    // GET LIVE WEATHER FROM OPEN-METEO
    // ======================================

    async function updateWeather(latitude, longitude) {

        if (!weatherAllowed) {
            return;
        }

        try {

            latitude = Number(latitude.toFixed(2));

            longitude = Number(longitude.toFixed(2));

            const url =
                "https://api.open-meteo.com/v1/forecast" +
                "?latitude=" + latitude +
                "&longitude=" + longitude +
                "&current=temperature_2m,weather_code,is_day" +
                "&temperature_unit=celsius";

            const response = await fetch(url);

            if (!response.ok) {

                throw new Error("Weather request failed.");

            }

            const data = await response.json();

            if (!weatherAllowed) {
                return;
            }

            const temperature = data.current.temperature_2m;

            const weatherCode = data.current.weather_code;

            const isDay = data.current.is_day;

            const weather = getWeatherInfo(
                weatherCode,
                isDay
            );

            document.getElementById(
                "weatherIcon"
            ).textContent = weather[0];

            document.getElementById(
                "weatherTemperature"
            ).textContent = Math.round(temperature) + "°C";

            document.getElementById(
                "weatherDescription"
            ).textContent = weather[1];

            weatherBox.hidden = false;

        } catch (error) {

            weatherBox.hidden = true;

            console.error("Weather unavailable:", error);

        }

    }


    // ======================================
    // HIDE WEATHER
    // ======================================

    function hideWeather() {

        weatherAllowed = false;

        weatherBox.hidden = true;

        clearInterval(weatherTimer);

    }


    // ======================================
    // SAVE AND READ SESSION DATA
    // ======================================

    function saveSession(key, value) {

        try {

            sessionStorage.setItem(key, value);

        } catch (error) {

            console.warn("Session storage unavailable.");

        }

    }

    function readSession(key) {

        try {

            return sessionStorage.getItem(key);

        } catch (error) {

            return null;

        }

    }

    function removeSession(key) {

        try {

            sessionStorage.removeItem(key);

        } catch (error) {}

    }


    // ======================================
    // USE SAVED LOCATION
    // ======================================

    function useSavedLocation(latitude, longitude) {

        weatherAllowed = true;

        clearInterval(weatherTimer);

        updateWeather(latitude, longitude);

        // REFRESH WEATHER EVERY 15 MINUTES

        weatherTimer = setInterval(function () {

            updateWeather(latitude, longitude);

        }, 900000);

    }


    // ======================================
    // LOCATION PERMISSION - ASK ONLY ONCE
    // ======================================

    async function startWeather() {

        let permission = null;

        // CHECK BROWSER PERMISSION

        if (navigator.permissions) {

            try {

                permission =
                    await navigator.permissions.query({

                        name: "geolocation"

                    });

            } catch (error) {}

        }


        // IF LOCATION ACCESS IS BLOCKED

        if (permission && permission.state === "denied") {

            removeSession("weatherLocation");

            saveSession("weatherPermission", "denied");

            hideWeather();

            return;

        }


        // DETECT PERMISSION CHANGES

        if (permission) {

            permission.onchange = function () {

                if (permission.state !== "granted") {

                    removeSession("weatherLocation");

                    saveSession(
                        "weatherPermission", "denied"
                    );

                    hideWeather();

                }

            };

        }


        // CHECK PREVIOUS USER DECISION

        const savedPermission =
            readSession("weatherPermission");

        if (savedPermission === "denied") {

            hideWeather();

            return;

        }


        // CHECK SAVED LOCATION

        const savedLocation =
            readSession("weatherLocation");

        if (savedLocation) {

            try {

                const location = JSON.parse(savedLocation);

                if (
                    Number.isFinite(location.latitude) &&
                    Number.isFinite(location.longitude)
                ) {

                    useSavedLocation(
                        location.latitude,
                        location.longitude
                    );

                    return;

                }

            } catch (error) {

                removeSession("weatherLocation");

            }

        }


        // CHECK IF LOCATION WAS ALREADY REQUESTED

        if (savedPermission === "asked") {

            hideWeather();

            return;

        }


        // CHECK BROWSER SUPPORT

        if (!navigator.geolocation) {

            hideWeather();

            return;

        }


        // REMEMBER THAT LOCATION WAS REQUESTED

        saveSession("weatherPermission", "asked");


        // REQUEST LOCATION FOR THE FIRST TIME

        navigator.geolocation.getCurrentPosition(

            function (position) {

                if (
                    permission &&
                    permission.state === "denied"
                ) {

                    hideWeather();

                    return;

                }

                const latitude = Number(
                    position.coords.latitude.toFixed(2)
                );

                const longitude = Number(
                    position.coords.longitude.toFixed(2)
                );


                // SAVE USER LOCATION FOR THIS SESSION

                saveSession(
                    "weatherPermission", "allowed"
                );

                saveSession(

                    "weatherLocation",

                    JSON.stringify({

                        latitude: latitude,

                        longitude: longitude

                    })

                );


                // DISPLAY LIVE WEATHER

                useSavedLocation(latitude, longitude);

            },

            function (error) {

                // DO NOT ASK AGAIN DURING THIS SESSION

                saveSession(
                    "weatherPermission",
                    error.code === 1 ? "denied" : "asked"
                );

                removeSession("weatherLocation");

                hideWeather();

            },

            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 300000
            }

        );

    }

    startWeather();

})();
