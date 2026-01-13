const WindSpeedCard = ({ windSpeed }) => {
  return (
    <div className="bg-white/10 rounded-xl p-4 mb-3">
      <div className="flex items-center space-x-2 mb-2">
        {/* Wind emoji */}
        <span className="text-xl">🌬️</span>

        {/* Label */}
        <span className="text-blue-100 text-sm">Wind Speed</span>
      </div>

      {/* Wind speed value */}
      <div className="text-white font-bold text-lg">{windSpeed} km/h</div>
    </div>
  );
};

export default WindSpeedCard;