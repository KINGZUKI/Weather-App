import { useState } from 'react'
import SearchBar from './components/searchBar'
import WeatherCard from './components/WeatherCard'
import useWeather from './hooks/useWeather'

function App() {
  const { weather, loading, error, fetchWeatherData } = useWeather()

  return (
    
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-b from-blue-500 to-blue-300">
       <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">Weather App</h1>
        <SearchBar onSearch={fetchWeatherData} />
       {!loading && weather && ( <WeatherCard weather={weather} />)}
       </div>
    </div>
  )
}

export default App
