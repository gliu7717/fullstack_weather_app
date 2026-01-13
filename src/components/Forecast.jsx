import ForecastCard from "./ForecastCard";

const Forecast = ({ forecastData }) => {
  return (
    <div>
      {/* Section title */}
      <h2 className="text-2xl font-bold text-white mb-4">6-Day Forecast</h2>

      {/* Grid layout for forecast cards: 1 column on small screens, 2 on medium, 3 on large */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Map through forecastData array and render a ForecastCard for each day */}
        {forecastData.map((day, index) => (
          <ForecastCard
            key={index} // Unique key for each child in the list
            forecast={day} // Pass individual forecast data as a prop
          />
        ))}
      </div>
    </div>
  );
};

export default Forecast;