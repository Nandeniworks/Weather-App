const apiKey = "4aa23e63a95c430f9f852012262002"; 

async function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = " Please enter a city name";
        return;
    }

    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`
        );

        const data = await response.json();

        if (data.error) {
            result.innerHTML = " City not found";
            return;
        }

        result.innerHTML = `
            <h3>Weather in ${data.location.name}</h3>
            🌡 Temperature: ${data.current.temp_c} °C <br>
            💧 Humidity: ${data.current.humidity}% <br>
            🌥 Condition: ${data.current.condition.text}
        `;
    } 
    catch (error) {
        result.innerHTML = "⚠ Error fetching data";
        console.log(error);
    }
}