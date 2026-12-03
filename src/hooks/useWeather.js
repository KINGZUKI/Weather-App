import { useState, useEffect } from "react"
import { getCurrentWeather } from "../services/weatherAPI"


export default function useWeather() {
    const [city, setCity] = useState("Lagos")
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

   async function fetchWeatherData(searchcity){
    try {
        setLoading(true)
        setError("")
        const currentWeatherData = await getCurrentWeather(searchcity)
        console.log(currentWeatherData)
        
        setWeather({
            city: currentWeatherData.name,
            country: currentWeatherData.sys.country,
            temp: Math.round(currentWeatherData.main.temp),
            feelslike: Math.round(currentWeatherData.main.feels_like),
            humidity: currentWeatherData.main.humidity,
            windSpeed: Math.round(currentWeatherData.wind.speed),
            description: currentWeatherData.weather[0].description,
            icon: currentWeatherData.weather[0].icon,
        })
    } catch (err) {
        setError("City not found")
    } finally {
        setLoading(false)
    }
   }

   useEffect(() => {
    fetchWeatherData(city)
   }, [])
    return {weather,loading,error,fetchWeatherData,}
    

    
}
  