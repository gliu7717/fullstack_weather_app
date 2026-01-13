import { getWeatherIcon, getConditionLabel } from "../utils/weather";
import HumidityCard from "./HumidityCard";
import WindSpeedCard from "./WindSpeedCard";

const CurrentWeather = ({ weather }) => {
  // Get the corresponding weather icon based on the weather code
  const icon = getWeatherIcon(weather.weatherCode);

  // Get the descriptive weather condition label based on the weather code
  const conditionLabel = getConditionLabel(weather.weatherCode);

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 shadow-lg mb-8">
      {/* Top section: city, country, temperature and range */}
      <div className="flex items-center justify-between mb-6">
        <div>
          {/* Display city name */}
          <h2 className="text-2xl font-bold text-white">{weather.city}</h2>

          {/* Display country name */}
          <p className="text-blue-100">{weather.country}</p>
        </div>
        <div className="text-right">
          {/* Display current temperature */}
          <div className="text-4xl font-bold text-white">
            {weather.temperature}°
          </div>

          {/* Display min/max temperature */}
           <div className="text-blue-100">
            {weather.minTemp}° / {weather.maxTemp}°
          </div>
        </div>
        
      </div>

      {/* Middle section: weather icon, condition label, feels like temp */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          {/* Display the weather icon */}
          <span className="text-3xl">{icon}</span>

          {/* Display the condition label */}
          <span className="text-white font-medium">{conditionLabel}</span>
        </div>

        {/* Display feels like temperature */}
        <div className="text-blue-100">Feels like {weather.feelsLike}°</div>
      </div>

      {/* Bottom section: humidity and wind speed cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Humidity card */}
        <HumidityCard humidity={weather.humidity} />

        {/* Wind Speed card */}
        <WindSpeedCard windSpeed={weather.windSpeed} />
      </div>
      
    </div>
  );
};

export default CurrentWeather;