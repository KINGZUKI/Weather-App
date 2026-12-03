import { Droplets, Wind } from "lucide-react";


function WeatherCard({ weather }) {
  

  return (
    <div className=" bg-linear-to-b from-blue-400 to-blue-500 text-white p-6 rounded-lg shadow-md ">
        <div className="flex items-center gap-2 justify-between">
         <div >
          <h2 className="text-3xl font-bold">{weather.city}</h2>
          <p className="text-slate-300">{weather.country}</p>
         </div>
         <img src={`http://openweathermap.org/img/wn/${weather.icon}.png`} alt={weather.description} />
        </div>
      
      
      
        <h3 className="text-6xl font-bold my-6">{weather.temp}°C</h3>
        <p className="text-xl capitalize mb-8">{weather.description}</p>
        <div className="space-y-6" >
          <div className="flex items-center justify-between">
            <span className="flex gap-2 items-center"><Droplets size={18}/> Humidity</span>
            <span>{weather.humidity}%</span>
          </div>
          <div className="flex items-center justify-between">
          <span> Feels Like</span>
          <span>{weather.feelslike}°C</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex gap-2 items-center"><Wind size={18}/> Wind Speed</span>
            <span>{weather.windSpeed} m/s</span>
          </div>
        </div>
        
        
        
        
    </div>
  );
}

export default WeatherCard;