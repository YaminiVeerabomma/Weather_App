const apiKey = "aa4d94563e1ba243d4e3fc217a870609";


function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "Please enter city name";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod !== 200) {
                result.innerHTML = data.message;
                return;
            }

            result.innerHTML = `
                <h2>${data.name}</h2>
                <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
                <p><strong>Condition:</strong> ${data.weather[0].description}</p>
                <p><strong>Weather Icon:</strong></p>
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon">
            `;
        })
        .catch(() => {
            result.innerHTML = "Error fetching weather data";
        });
}
