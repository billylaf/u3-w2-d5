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

const days = [
  "Domenica",
  "Lunedì",
  "Martedì",
  "Mercoledì",
  "Giovedì",
  "Venerdì",
  "Sabato",
]

function ForecastCard({ forecast }) {
  const grouped = {}

  forecast.list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0]
    if (!grouped[date]) grouped[date] = []
    grouped[date].push(item)
  })

  const nextDays = Object.entries(grouped).slice(1, 6)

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
      <h6 className="text-center mb-3">Previsioni prossimi 5 giorni:</h6>
      <div className="row text-center">
        {nextDays.map(([date, items]) => {
          const temps = items.map((i) => i.main.temp)
          const min = Math.round(Math.min(...temps))
          const max = Math.round(Math.max(...temps))
          const emoji = getEmoji(
            items[Math.floor(items.length / 2)].weather[0].id,
          )
          const dayName = days[new Date(date).getDay()]

          return (
            <div className="col" key={date}>
              <small className="d-block">{dayName}</small>
              <span className="fs-1">{emoji}</span>
              <p className="mb-0">
                <i class="bi bi-thermometer-high"></i>
                {max}°C
              </p>
              <small style={{ color: "rgba(255,255,255,0.6)" }}>
                <i class="bi bi-thermometer"></i>
                {min}°C
              </small>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ForecastCard
