// API Key - Replace with your own OpenWeatherMap API key
const API_KEY = "da4f2f1ecfcbb6b41b4fa9d9d492433c";

// DOM Elements
const searchBar = document.querySelector(".search-bar");
const searchBtn = document.querySelector(".search-btn");
const locationBtn = document.querySelector(".location-btn");
const cityName = document.querySelector(".city-name");
const dateElement = document.querySelector(".date");
const temperature = document.querySelector(".temperature");
const weatherIcon = document.querySelector(".weather-icon img");
const weatherDescription = document.querySelector(".weather-description");
const feelsLike = document.querySelector(".feels-like");
const humidity = document.querySelector(".humidity");
const windSpeed = document.querySelector(".wind-speed");
const pressure = document.querySelector(".pressure");
const unitBtns = document.querySelectorAll(".unit-btn");
const forecastContainer = document.querySelector(".forecast-items");

// Current unit (metric or imperial)
let currentUnit = "metric";

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  // Check if user has a preferred unit in localStorage
  const savedUnit = localStorage.getItem("weatherUnit");
  if (savedUnit) {
    currentUnit = savedUnit;
    updateUnitButtons();
  }

  // Try to get user's location
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      (error) => {
        console.error("Error getting location:", error);
        // Default to London if location access is denied
        fetchWeatherByCity("London");
      }
    );
  } else {
    // Default to London if geolocation is not supported
    fetchWeatherByCity("London");
  }
});

// Event Listeners
searchBtn.addEventListener("click", () => {
  const city = searchBar.value.trim();
  if (city) {
    fetchWeatherByCity(city);
  }
});

searchBar.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = searchBar.value.trim();
    if (city) {
      fetchWeatherByCity(city);
    }
  }
});

locationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      (error) => {
        alert(
          "Unable to retrieve your location. Please enable location services or search for a city."
        );
      }
    );
  } else {
    alert("Geolocation is not supported by your browser.");
  }
});

unitBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentUnit = btn.dataset.unit;
    localStorage.setItem("weatherUnit", currentUnit);
    updateUnitButtons();

    // Get the current city and fetch weather with new unit
    const currentCity = cityName.textContent;
    if (currentCity && currentCity !== "Loading...") {
      fetchWeatherByCity(currentCity);
    }
  });
});

// Functions
function updateUnitButtons() {
  unitBtns.forEach((btn) => {
    if (btn.dataset.unit === currentUnit) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function fetchWeatherByCity(city) {
  const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${currentUnit}&appid=${API_KEY}`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${currentUnit}&appid=${API_KEY}`;

  // Show loading state
  cityName.textContent = "Loading...";
  temperature.textContent = "- °C";

  Promise.all([fetch(currentWeatherUrl), fetch(forecastUrl)])
    .then((responses) => Promise.all(responses.map((res) => res.json())))
    .then((data) => {
      const [currentData, forecastData] = data;

      if (currentData.cod === 200 && forecastData.cod === "200") {
        updateCurrentWeather(currentData);
        updateForecast(forecastData);
      } else {
        throw new Error(currentData.message || "City not found");
      }
    })
    .catch((error) => {
      console.error("Error fetching weather data:", error);
      cityName.textContent = "Error: City not found";
      temperature.textContent = "- °C";
      alert("Error: " + error.message);
    });
}

function fetchWeatherByCoords(lat, lon) {
  const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${currentUnit}&appid=${API_KEY}`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${currentUnit}&appid=${API_KEY}`;

  // Show loading state
  cityName.textContent = "Loading...";
  temperature.textContent = "- °C";

  Promise.all([fetch(currentWeatherUrl), fetch(forecastUrl)])
    .then((responses) => Promise.all(responses.map((res) => res.json())))
    .then((data) => {
      const [currentData, forecastData] = data;
      updateCurrentWeather(currentData);
      updateForecast(forecastData);
    })
    .catch((error) => {
      console.error("Error fetching weather data:", error);
      cityName.textContent = "Error getting weather";
      temperature.textContent = "- °C";
    });
}

function updateCurrentWeather(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;

  const now = new Date();
  dateElement.textContent = formatDate(now);

  const temp = Math.round(data.main.temp);
  temperature.textContent = `${temp} °${currentUnit === "metric" ? "C" : "F"}`;

  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  weatherIcon.alt = data.weather[0].main;

  weatherDescription.textContent = data.weather[0].description;

  const feelsLikeTemp = Math.round(data.main.feels_like);
  feelsLike.textContent = `${feelsLikeTemp} °${
    currentUnit === "metric" ? "C" : "F"
  }`;

  humidity.textContent = `${data.main.humidity} %`;

  const wind =
    currentUnit === "metric"
      ? `${data.wind.speed} m/s`
      : `${(data.wind.speed * 2.237).toFixed(1)} mph`;
  windSpeed.textContent = wind;

  pressure.textContent = `${data.main.pressure} hPa`;
}

function updateForecast(data) {
  // Clear previous forecast
  forecastContainer.innerHTML = "";

  // Group forecast by day
  const dailyForecast = {};
  data.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const day = date.toLocaleDateString("en-US", { weekday: "short" });

    if (!dailyForecast[day]) {
      dailyForecast[day] = {
        temp_max: item.main.temp_max,
        temp_min: item.main.temp_min,
        icon: item.weather[0].icon,
        description: item.weather[0].description,
      };
    } else {
      // Update max and min temps for the day
      if (item.main.temp_max > dailyForecast[day].temp_max) {
        dailyForecast[day].temp_max = item.main.temp_max;
      }
      if (item.main.temp_min < dailyForecast[day].temp_min) {
        dailyForecast[day].temp_min = item.main.temp_min;
      }
    }
  });

  // Display forecast for next 5 days
  const days = Object.keys(dailyForecast).slice(0, 5);
  days.forEach((day) => {
    const forecast = dailyForecast[day];

    const forecastItem = document.createElement("div");
    forecastItem.className = "forecast-item";

    forecastItem.innerHTML = `
            <div class="forecast-day">${day}</div>
            <div class="forecast-icon">
                <img src="https://openweathermap.org/img/wn/${
                  forecast.icon
                }.png" alt="${forecast.description}">
            </div>
            <div class="forecast-temp">
                <span class="forecast-temp-max">${Math.round(
                  forecast.temp_max
                )}°</span>
                <span class="forecast-temp-min">${Math.round(
                  forecast.temp_min
                )}°</span>
            </div>
        `;

    forecastContainer.appendChild(forecastItem);
  });
}

function formatDate(date) {
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  return date.toLocaleDateString("en-US", options);
}
