const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

// Replace with your OpenWeatherMap API Key
const API_KEY = "180f86c99fff3e04861de84f2b62e311";

async function getWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        if (data.cod !== 200) {
            weatherResult.innerHTML =
                `<p class="error">${data.message}</p>`;
            return;
        }

        displayWeather(data);

    } catch (error) {
        weatherResult.innerHTML =
            `<p class="error">Network Error</p>`;
    }
}

function displayWeather(data) {

    const cityName = data.name;
    const country = data.sys.country;
    const temperature = data.main.temp;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const description = data.weather[0].description;

    weatherResult.innerHTML = `
        <div class="weather-card">
            <h2>${cityName}, ${country}</h2>
            <p><strong>Temperature:</strong> ${temperature} °C</p>
            <p><strong>Humidity:</strong> ${humidity}%</p>
            <p><strong>Wind Speed:</strong> ${windSpeed} m/s</p>
            <p><strong>Condition:</strong> ${description}</p>
        </div>
    `;
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    getWeather(city);
});