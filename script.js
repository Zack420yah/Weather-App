const apiKey = "fd70419396fcd3192e8a30205baf40c9"; // <-- replace with your OpenWeatherMap API key

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (city === "") {
    alert("Please enter a city name!");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    document.getElementById("weatherInfo").innerHTML = `<p>❌ ${error.message}</p>`;
  }
}

function displayWeather(data) {
  const { name } = data;
  const { temp, humidity } = data.main;
  const { speed } = data.wind;
  const { description, icon, main } = data.weather[0];

  document.getElementById("weatherInfo").innerHTML = `
    <h2>${name}</h2>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
    <p><strong>${temp}°C</strong> - ${description}</p>
    <p>💧 Humidity: ${humidity}%</p>
    <p>💨 Wind: ${speed} m/s</p>
  `;

  // change background depending on weather
  changeBackground(main);
}

function changeBackground(weather) {
  const body = document.body;
  switch (weather.toLowerCase()) {
    case "clear":
      body.style.background = "linear-gradient(to bottom, #fbc2eb, #a6c1ee)";
      break;
    case "clouds":
      body.style.background = "linear-gradient(to bottom, #bdc3c7, #2c3e50)";
      break;
    case "rain":
      body.style.background = "linear-gradient(to bottom, #00c6fb, #005bea)";
      break;
    case "snow":
      body.style.background = "linear-gradient(to bottom, #e6dada, #274046)";
      break;
    default:
      body.style.background = "linear-gradient(to bottom, #4facfe, #00f2fe)";
  }
}
