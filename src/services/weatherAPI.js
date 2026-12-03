const API_KEY="9232f995379cb726f0aea0b62680f5a0"
const BASE_URL="https://api.openweathermap.org/data/2.5"

async function fetchData(endPoint){
    const response =  await fetch(`${BASE_URL}${endPoint}&appid=${API_KEY}`)

    if (!response.ok){
        throw new Error("Something went wrong")
    }
    return response.json()
}
export function getCurrentWeather(city){
    return fetchData(`/weather?q=${city}`)

}
export function getForecast(city){
    return fetchData(`/forecast?q=${city}`)
}