async function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const apiKey = "cbe5f1f2d8220ea81f7ea2935cec7017"; // Put your API key here
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    // If city not found
    if (data.cod === "404") {
        alert("City not found");
        return;
    }

    document.getElementById("city-name").innerText = data.name;
    document.getElementById("temperature").innerText = `Temperature: ${data.main.temp}°C`;
    document.getElementById("description").innerText = `Weather: ${data.weather[0].description}`;
}
