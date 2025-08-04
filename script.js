function getWeather() {
  const city = document.getElementById('cityInput').value || 'London';
  const apiKey = 'a2e50f99b43743808a095405250408';

  fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
    .then(response => response.json())
    .then(data => {
      const weatherCard = `
        <h2>Weather in ${data.location.name}, ${data.location.country}</h2>
        <p>Temperature: ${data.current.temp_c}°C</p>
        <p>Condition: ${data.current.condition.text}</p>
        <img src="https:${data.current.condition.icon}" alt="Weather Icon" />
      `;
      document.getElementById('weatherResult').innerHTML = weatherCard;
    })
    .catch(error => {
      document.getElementById('weatherResult').innerHTML = `<p>Error: City not found.</p>`;
    });
}

