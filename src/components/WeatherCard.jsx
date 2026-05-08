function getEmoji(id) {
  if (id >= 200 && id < 300) return "⛈️"
  if (id >= 300 && id < 400) return "🌦️"
  if (id >= 500 && id < 600) return "🌧️"
  if (id >= 600 && id < 700) return "❄️"
  if (id >= 700 && id < 800) return "🌫️"
  if (id === 800) return "☀️"
  if (id === 801) return "🌤️"
  if (id >= 802) return "☁️"
}

function WeatherCard({ weather }) {
  const city = weather.name
  const state = weather.sys.country
  const temp = Math.round(weather.main.temp)
  const humidity = weather.main.humidity
  const wind = weather.wind.speed
  const feels = weather.main.feels_like
  const emoji = getEmoji(weather.weather[0].id)

  return (
    <div
      className="card text-center p-3 mb-3"
      style={{
        background: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        color: "white",
      }}
    >
      <h2 className="card-title">
        {city}, {state}
      </h2>
      <p className="display-2">{emoji}</p>
      <p className="display-4">
        <i class="bi bi-thermometer-half"></i>
        {temp}°C
      </p>
      <hr style={{ borderColor: "rgba(252, 245, 245, 0.97)" }} />
      <div className="row text-center">
        <div className="col">
          <small className="text-light">Umidità</small>
          <p>{humidity}%</p>
        </div>
        <div className="col">
          <small className="text-light">Vento</small>
          <p>{wind} km/h</p>
        </div>
        <div className="col">
          <small className="text-light">Percepita</small>
          <p>{feels}°C</p>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
