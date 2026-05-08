import { useState, useEffect } from "react"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"
import { Spinner } from "react-bootstrap"
import SearchBar from "./components/SearchBar"
import WeatherCard from "./components/WeatherCard"
import ForecastCard from "./components/ForecastCard"

const API_KEY = "ba34375fd9bf4551c4c3de118b34ee40"

function App() {
  const [search, setSearch] = useState("")
  const [city, setCity] = useState("Modena")
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMess, Error] = useState(null)

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
    )
      .then((res) => {
        if (!res.ok) throw new Error("𝐓𝐑𝐘 𝐀𝐆𝐀𝐈𝐍 ﹕↻")
        return res.json()
      })
      .then((data) => {
        setWeather(data)
        Error(null)
        setIsLoading(false)
      })
      .catch((err) => {
        Error(err.message)
        setWeather(null)
        setIsLoading(false)
      })

    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&cnt=40&lang=it`,
    )
      .then((res) => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then((data) => setForecast(data))
      .catch(() => setForecast(null))
  }, [city])

  const Search = () => {
    if (search.trim()) {
      setIsLoading(true)
      Error(null)
      setWeather(null)
      setForecast(null)
      setCity(search.trim())
      setSearch("")
    }
  }

  return (
    <div className="container mt-5 text-center" style={{ maxWidth: "500px" }}>
      <h1 className="text-center mb-4">🌤️Billylaf's Meteo</h1>

      <SearchBar search={search} setSearch={setSearch} onSearch={Search} />

      {isLoading && (
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      )}
      {errorMess && (
        <div className="alert alert-danger text-center">
          <div
            class="tenor-gif-embed"
            data-postid="16861164512175847659"
            data-share-method="host"
            data-aspect-ratio="1"
            data-width="100%"
          >
            <a href="https://tenor.com/view/blub-blub-coin-avalanche-memecoin-error-gif-16861164512175847659">
              Blub Blub Coin Sticker
            </a>
            from{" "}
            <a href="https://tenor.com/search/blub-stickers">Blub Stickers</a>
          </div>{" "}
          <script
            type="text/javascript"
            async
            src="https://tenor.com/embed.js"
          ></script>
          Città non trovata
        </div>
      )}
      {weather && !isLoading && <WeatherCard weather={weather} />}
      {forecast && !isLoading && <ForecastCard forecast={forecast} />}
    </div>
  )
}

export default App
