const HourlyForecastCard = ({ hour, icon }) => {
  return (
    // Container for the card with styles for layout, background, and hover effect
    <div className="flex-shrink-0 bg-white/10 rounded-xl p-4 min-w-[120px] text-center hover:bg-white/20 transition-colors duration-200">
      {/* Display the hour's time */}
      <div className="text-blue-100 text-sm mb-2">{hour.time}</div>

      {/* Display the weather icon */}
      <div className="text-2xl mb-3">{icon}</div>

      {/* Display the temperature */}
      <div className="text-white font-bold text-lg mb-2">{hour.temp}°</div>

      {/* Display the humidity with an emoji */}
      <div className="text-blue-100 text-xs mb-1">💧 {hour.humidity}%</div>

      {/* Display the wind speed with an emoji */}
      <div className="text-blue-100 text-xs">💨 {hour.wind} km/h</div>
      
    </div>
  );
};

export default HourlyForecastCard;