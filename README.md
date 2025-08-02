# 🌦️ Weather App

A responsive, globally-accessible weather application built with HTML, CSS, and JavaScript that displays current weather conditions and 5-day forecasts using the OpenWeatherMap API.

![Weather App Screenshot]

<img width="1252" height="792" alt="Screenshot 2025-08-02 121535" src="https://github.com/user-attachments/assets/0bf5d183-fbf1-4a12-a205-6116e42d9dfd" />
<img width="1215" height="792" alt="Screenshot 2025-08-02 121553" src="https://github.com/user-attachments/assets/17dece31-5fe7-4819-a89f-44a19231536b" />



## Features
- 🌍 Search weather by city name
- 📍 Get weather for your current location
- 🔄 Toggle between Celsius (°C) and Fahrenheit (°F)
- 📅 5-day weather forecast
- 🌙 Automatic dark mode (follows system preference)
- 📱 Fully responsive design (works on mobile, tablet, and desktop)

## How to Use
1. **Search for a city**: Type a city name in the search bar and press Enter or click the search button.
2. **Use your location**: Click the location button to get weather for your current position (requires permission).
3. **Switch units**: Toggle between °C and °F using the buttons in the bottom-right corner.

## Setup Instructions

### 1. Get an API Key
- Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api)
- Create an account and get your API key from the [API Keys section](https://home.openweathermap.org/api_keys)

### 2. Configure the App
Replace the placeholder in `script.js` with your actual API key: javascript
const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key

3. Run Locally
Simply open index.html in your web browser - no server required for local testing.

4. Deploy Online
For production deployment, consider these options:

Netlify/Vercel: Hide your API key using environment variables

GitHub Pages: Simple static hosting (note: API key will be exposed)

Custom server: For better security with a backend proxy

API Rate Limits
The free OpenWeatherMap tier allows:

60 API calls per minute

1,000,000 calls per month

Technologies Used
HTML5, CSS3, JavaScript (ES6)

OpenWeatherMap API

Font Awesome icons

Responsive design with CSS Grid/Flexbox
