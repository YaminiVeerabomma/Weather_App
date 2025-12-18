const apiKey = "aa4d94563e1ba243d4e3fc217a870609";

// Show today's date
document.getElementById("date").innerText = new Date().toDateString();

function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");
    const loading = document.getElementById("loading");

    if (!city) {
        result.innerHTML = `<p class="error">⚠️ Please enter a city name</p>`;
        return;
    }

    // Show loading
    loading.style.display = "block";
    result.innerHTML = "";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            loading.style.display = "none"; // hide loading

            if (data.cod !== 200) {
                result.innerHTML = `<p class="error">⚠️ ${data.message}</p>`;
                return;
            }

            // Change background based on weather
            changeBackground(data.weather[0].main);

            result.innerHTML = `
                <div class="weather-info">
                    <p>${data.name}</p>
                    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
                    <h1>${Math.round(data.main.temp)}°C</h1>
                    <p>${data.weather[0].description}</p>

                    <div class="stats">
                        <div>💧 ${data.main.humidity}%</div>
                        <div>🌬 ${data.wind.speed} km/h</div>
                    </div>
                </div>
            `;
        })
        .catch(() => {
            loading.style.display = "none";
            result.innerHTML = `<p class="error">⚠️ Error fetching data</p>`;
        });
}

// Reset the app
function resetApp() {
    document.getElementById("city").value = "";
    document.getElementById("result").innerHTML = "";
    document.body.style.background = "linear-gradient(135deg, #667eea, #764ba2)";
}

// Change background based on weather
// function changeBackground(weather) {
//     if (weather.includes("Cloud")) {
//         document.body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50)";
//     } else if (weather.includes("Rain")) {
//         document.body.style.background = "linear-gradient(135deg, #4e54c8, #8f94fb)";
//     } else if (weather.includes("Clear")) {
//         document.body.style.background = "linear-gradient(135deg, #f6d365, #fda085)";
//     } else if (weather.includes("Snow")) {
//         document.body.style.background = "linear-gradient(135deg, #e0eafc, #cfdef3)";
//     } else {
//         document.body.style.background = "linear-gradient(135deg, #667eea, #764ba2)";
//     }
// }
function changeBackground(weather) {
    let imageUrl = "";

    if (weather.includes("Cloud")) {
        imageUrl = "https://images.unsplash.com/photo-1505483531331-2c9a5f1d1c3b?auto=format&fit=crop&w=1350&q=80"; // cloudy
    } else if (weather.includes("Rain")) {
        imageUrl = "https://images.unsplash.com/photo-1527766833261-b09c3163a791?auto=format&fit=crop&w=1350&q=80"; // rainy
    } else if (weather.includes("Clear")) {
        imageUrl = "https://images.unsplash.com/photo-1501973801540-537f08ccae7f?auto=format&fit=crop&w=1350&q=80"; // sunny
    } else if (weather.includes("Snow")) {
        imageUrl = "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=1350&q=80"; // snow
    } else if (weather.includes("Thunderstorm")) {
        imageUrl = "https://images.unsplash.com/photo-1505678261036-a3fcc5e884ee?auto=format&fit=crop&w=1350&q=80"; // thunder
    } else {
        imageUrl = "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1350&q=80"; // default
    }

    document.body.style.backgroundImage = `url('${imageUrl}')`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.transition = "background 0.8s ease";
}


