const apiKey = "fe43d43d1be52de8528ee266136a59d6";
const cityInput = document.getElementById("cityInput");
const weatherBtn = document.getElementById("weatherBtn");
const weatherResult = document.getElementById("weatherResult");
const errorMessage = document.getElementById("errorMessage");
async function getWeather() {
    const city = cityInput.value.trim();
 
    if (city === "") {
        errorMessage.textContent = "Voer een stad in.";
        weatherResult.innerHTML = "";
        return;
    }
 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=nl`;
 
    try {
 
        const response = await fetch(url);
 
        if (!response.ok) {
            throw new Error("Locatie niet gevonden");
        }
 
        const data = await response.json();
 
        const temperature = data.main.temp;
        const humidity = data.main.humidity;
        const description = data.weather[0].description;
 
        weatherResult.innerHTML = `
            <p><strong>Temperatuur:</strong> ${temperature} °C</p>
            <p><strong>Luchtvochtigheid:</strong> ${humidity}%</p>
            <p><strong>Weer:</strong> ${description}</p>
        `;
 
        errorMessage.textContent = "";
 
    } catch (error) {
        errorMessage.textContent = error.message;
        weatherResult.innerHTML = "";
    }
}
 
weatherBtn.addEventListener("click", getWeather);

const darkBtn = document.getElementById("donkeremode"); darkBtn.addEventListener("click", () => { document.body.classList.toggle("dark"); });

