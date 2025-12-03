async function getWeather() {
    let city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const apiKey = "f71686ff3f6f6e4f4f0c0ad8817987c1";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);
    let data = await response.json();

    if (data.cod === "404") {
        alert("City not found!");
        return;
    }

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText = "Temperature: " + data.main.temp + "°C";
    document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
    document.getElementById("description").innerText = "Conditions: " + data.weather[0].description;
}
