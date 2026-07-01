const feelsLike = document.getElementById("feelsLike");
const apiKey = "d88f2c0047080095821bd170dd9ccefa";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const icon = document.getElementById("weatherIcon");
const locationBtn = document.getElementById("locationBtn");

async function getWeather(city) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert("City Not Found!");
            return;
        }

        cityName.innerHTML = data.name;
        temperature.innerHTML = Math.round(data.main.temp) + "°C";
        description.innerHTML = data.weather[0].description;
        humidity.innerHTML = data.main.humidity + "%";
        wind.innerHTML = data.wind.speed + " km/h";
        feelsLike.innerHTML = Math.round(data.main.feels_like) + "°C";

        icon.src =
            "https://openweathermap.org/img/wn/" +
            data.weather[0].icon +
            "@2x.png";

    } catch (error) {

        alert("Something went wrong!");

    }

}

async function getWeatherByLocation(lat, lon) {

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        cityName.innerHTML = data.name;
        temperature.innerHTML = Math.round(data.main.temp) + "°C";
        description.innerHTML = data.weather[0].description;
        humidity.innerHTML = data.main.humidity + "%";
        wind.innerHTML = data.wind.speed + " km/h";
        feelsLike.innerHTML = Math.round(data.main.feels_like) + "°C";

        icon.src =
        "https://openweathermap.org/img/wn/" +
        data.weather[0].icon +
        "@2x.png";

    } catch (error) {

        alert("Unable to fetch location weather.");

    }

}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city !== "") {
        getWeather(city);
    }

});

cityInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        searchBtn.click();
    }

});

locationBtn.addEventListener("click", () => {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(

            (position) => {

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                getWeatherByLocation(lat, lon);

            },

            () => {

                alert("Location permission denied.");

            }

        );

    } else {

        alert("Geolocation is not supported.");

    }

});