import { getWeatherIcon } from "../utils/weather";
import HourlyForecastCard from "./HourlyForecastCard";

const HourlyForecast = ({ hourlyData }) => {
  return (
    <div className="mb-8">
      {/* Section title */}
      <h2 className="text-2xl font-bold text-white mb-4">
        Today&apos;s Weather
      </h2>

      {/* Container for the horizontal scrollable hourly forecast cards */}
      <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 shadow-lg">
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {/* Render an HourlyForecastCard for each hour of data */}
          {hourlyData.map((hour, index) => (
            <HourlyForecastCard
              key={index} // Unique key for each item
              hour={hour} // Hourly weather data
              icon={getWeatherIcon(hour.weatherCode)} // Corresponding weather icon
            />  
          ))}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;