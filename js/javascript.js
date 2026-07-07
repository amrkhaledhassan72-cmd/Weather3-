var cityInput = document.querySelector(".city-input");
var searchBtn = document.querySelector(".search-btn");

var countryTxt = document.querySelector(".country-txt");
var tempTxt = document.querySelector(".temp-txt");
var conditionTxt = document.querySelector(".condition-txt");
var humidityValueTxt = document.querySelector(".humidity-value-txt");
var windValueTxt = document.querySelector(".wind-value-txt");
var weatherSummaryImg = document.querySelector(".weather-summary-img");
var currentDateTxt = document.querySelector(".current-date-txt");

var forecastItemsContainer = document.getElementById(
  "forecast-items-container",
);
var weatherInfoSection = document.getElementById("weather-info");

const apiKey = "3d0b013b92cba7d83a8195f58ffecea1";

// --- البحث بالضغط على زر البحث ---
searchBtn.addEventListener("click", () => {
  if (cityInput.value.trim() !== "") {
    updateWeatherInfo(cityInput.value);
    cityInput.value = "";
  }
});

// --- البحث عند الضغط على Enter ---
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && cityInput.value.trim() !== "") {
    updateWeatherInfo(cityInput.value);
    cityInput.value = "";
    cityInput.blur();
  }
});

async function getFetchData(endPoint, city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`;
  const response = await fetch(apiUrl);
  return response.json();
}

function getWeatherIcon(id) {
  if (id <= 232) return "thunderstorm.svg";
  if (id <= 321) return "drizzle.svg";
  if (id <= 531) return "rain.svg";
  if (id <= 622) return "snow.svg";
  if (id <= 781) return "atmosphere.svg";
  if (id === 800) return "clear.svg";
  return "clouds.svg";
}

function getCurrentDate() {
  return new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
}

async function updateWeatherInfo(city) {
  const data = await getFetchData("weather", city);
  if (data.cod !== 200) return;

  countryTxt.textContent = data.name;
  tempTxt.textContent = Math.round(data.main.temp) + "°C";
  conditionTxt.textContent = data.weather[0].main;
  humidityValueTxt.textContent = data.main.humidity + "%";
  windValueTxt.textContent = data.wind.speed + " M/s";
  currentDateTxt.textContent = getCurrentDate();
  weatherSummaryImg.src = `assets/weather/${getWeatherIcon(data.weather[0].id)}`;

  updateForecastsInfo(city);
  showDisplaySection(weatherInfoSection);
}

// --- التوقعات 3 أيام فقط ---
async function updateForecastsInfo(city) {
  const data = await getFetchData("forecast", city);
  forecastItemsContainer.innerHTML = "";

  let count = 0; // عداد الأيام

  data.list.forEach((item) => {
    if (item.dt_txt.includes("12:00:00") && count < 3) {
      forecastItemsContainer.innerHTML += `
                <div class="forecast-items">
                    <h5>${new Date(item.dt_txt).toLocaleDateString("en-US", { day: "2-digit", month: "short" })}</h5>
                    <img src="assets/weather/${getWeatherIcon(item.weather[0].id)}">
                    <h5>${Math.round(item.main.temp)}°C</h5>
                </div>
            `;
      count++;
    }
  });
}

/* ✅ التصحيح الوحيد هنا */
function showDisplaySection(section) {
  section.style.display = "block";
}
