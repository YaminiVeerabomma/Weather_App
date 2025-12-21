const apiKey = "aa4d94563e1ba243d4e3fc217a870609";



// 📅 Show today's date
const dateElement = document.getElementById("todayDate");
const today = new Date();
const options = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
dateElement.innerText = today.toLocaleDateString("en-IN", options);

// 🔍 Search weather
async function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");
    const icon = document.getElementById("weatherIcon");

    if (city === "") {
        result.innerHTML = "Please enter a city name";
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        const data = await response.json();

        if (data.cod !== 200) {
            result.innerHTML = "City not found";
            return;
        }

        const weather = data.weather[0].main.toLowerCase();
        icon.style.display = "block";

        if (weather.includes("clear")) icon.src = "icons/clear.png";
        else if (weather.includes("cloud")) icon.src = "icons/clouds.png";
        else if (weather.includes("rain")) icon.src = "icons/rain.png";
        else if (weather.includes("drizzle")) icon.src = "icons/drizzle.png";
        else if (weather.includes("snow")) icon.src = "icons/snow.png";
        else icon.src = "icons/mist.png";

        result.innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡 Temperature: ${data.main.temp} °C</p>
            <p>☁ Condition: ${data.weather[0].description}</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>💨 Wind Speed: ${data.wind.speed} km/h</p>
        `;
    } catch (error) {
        result.innerHTML = "Error fetching weather data";
    }
}

// ⌨️ Search on Enter key
function handleEnter(event) {
    if (event.key === "Enter") {
        getWeather();
    }
}

// 🔄 Reset app
function resetApp() {
    document.getElementById("city").value = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("weatherIcon").style.display = "none";
}
