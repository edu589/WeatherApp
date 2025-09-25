export function getWeatherInfo(code) {
  if ([0].includes(code)) {
    return { label: "Soleado", icon: "☀️", bg: "linear-gradient(135deg, #fceabb, #f8b500)" };
  }
  if ([1, 2].includes(code)) {
    return { label: "Parcialmente nublado", icon: "⛅", bg: "linear-gradient(135deg, #d7d2cc, #304352)" };
  }
  if ([3].includes(code)) {
    return { label: "Nublado", icon: "☁️", bg: "linear-gradient(135deg, #757f9a, #d7dde8)" };
  }
  if ([51, 61, 63, 80].includes(code)) {
    return { label: "Lluvioso", icon: "🌧️", bg: "linear-gradient(135deg, #373b44, #4286f4)" };
  }
  if ([71, 73, 75].includes(code)) {
    return { label: "Nevando", icon: "❄️", bg: "linear-gradient(135deg, #83a4d4, #b6fbff)" };
  }
  return { label: "Desconocido", icon: "❔", bg: "linear-gradient(135deg, #bdc3c7, #2c3e50)" };
}
  
