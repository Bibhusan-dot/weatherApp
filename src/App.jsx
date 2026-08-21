import {useEffect, useState} from 'react'
import './App.css'

function WeatherCard({city,temperature,condition}){
    const weatherCodeMap = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Fog',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        71: 'Slight snow',
        80: 'Rain showers',
        96: 'Thunderstorm',
    };

  return(
      <div>
        <h2>{city}</h2>
        <p>{temperature}°C</p>
        <p>{weatherCodeMap[condition] || "unknown codition"}</p>
      </div>
  );
}

function App() {
  const [city, setCity] = useState(' ');
  const [temperature,setTemperature] = useState(null);
  const [weatherCode, setWeatherCode] = useState(null);
  const [searchedCity,setSearchedCity] = useState('');

    function handleSearch(e){
        e.preventDefault();
        setSearchedCity(city);
    }

  useEffect(() => {
      fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${searchedCity}&count=1`)
          .then((response)=>response.json())
          .then((geoOut) => {
              const lat = geoOut.results[0].latitude
              const lon = geoOut.results[0].longitude

              console.log(geoOut)

              fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`)
                  .then((response) => response.json())
                  .then((data) => {
                      setTemperature(data.current.temperature_2m);
                      setWeatherCode(data.current.weather_code);
                      console.log(data);
                  });
          });
  },[searchedCity])

  return (
      <div>
          <div class="weather-box">
              <h1 className="text-4xl font-bold">Weather App</h1>
          </div>
          <div class="information">
              <form onSubmit={handleSearch}>
                  <input
                      type="text"
                      value={city}
                      onChange={(e)=>{setCity(e.target.value)}}
                      placeholder="Enter a city"
                      className="border border-black"
                  />
                  <button type="submit">Search</button>
                  <WeatherCard city={city} temperature={temperature} condition={weatherCode}/>
              </form>
          </div>
      </div>
  )
}

export default App
