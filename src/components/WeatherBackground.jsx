import React from "react";
import "../index.css";

function WeatherBackground({ weathercode }) {
  let weatherClass = "clear";

  if ([61, 63, 65].includes(weathercode)) weatherClass = "rain";
  else if ([1, 2, 3].includes(weathercode)) weatherClass = "cloudy";
  else if ([71, 73, 75].includes(weathercode)) weatherClass = "snow";

  return <div className={`weather-bg ${weatherClass}`} />;
}

export default WeatherBackground;