import { Card, CardContent, Typography, Skeleton, Box } from "@mui/material";
import { getWeatherInfo } from "../utils/weatherUtils";


function getWindDirection(deg) {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return directions[Math.round(deg / 45) % 8];
}

function getFeelsLike(temp, wind) {
  if (temp <= 10 && wind > 4.8) {
    return Math.round(
      13.12 + 0.6215 * temp - 11.37 * Math.pow(wind, 0.16) + 0.3965 * temp * Math.pow(wind, 0.16)
    );
  }
  return temp;
}

function WeatherCard({ weather, loading, location }) {
  if (loading) {
    return (
      <Card sx={{ mt: 2, p: 2 }}>
        <CardContent>
          <Skeleton variant="text" width={120} />
          <Skeleton variant="text" width={80} />
          <Skeleton variant="rectangular" height={40} />
        </CardContent>
      </Card>
    );
  }

  if (!weather) return null;

  const info = getWeatherInfo(weather.weathercode);

  return (
    <Card
      sx={{
        mt: 2,
        borderRadius: "20px",
        background: info.bg,
        color: "white",
        backdropFilter: "blur(10px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        overflow: "hidden",
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">
            📍 {location ? `${location.name}, ${location.country}` : "Ubicación desconocida"}
          </Typography>
          <Typography variant="body2">
            🕒 {new Date(weather.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </Typography>
        </Box>

        <Box textAlign="center" mb={2}>
          <Typography variant="h1" sx={{ fontSize: "4rem" }}>
            {info.icon}
          </Typography>
          <Typography variant="h3" fontWeight="bold">
            {weather.temperature}°C
          </Typography>
          <Typography variant="h6">{info.label}</Typography>
        </Box>

        <Box display="flex" justifyContent="space-around" mt={2} flexWrap="wrap">
          <Box textAlign="center" mb={1}>
            <Typography>💧 Humedad</Typography>
            <Typography>{weather.humidity}%</Typography>
          </Box>
          <Box textAlign="center" mb={1}>
            <Typography>💨 Viento</Typography>
            <Typography>
              {weather.windspeed} km/h {getWindDirection(weather.winddirection)}
            </Typography>
          </Box>
          <Box textAlign="center" mb={1}>
            <Typography>🌡 Sensación</Typography>
            <Typography>{getFeelsLike(weather.temperature, weather.windspeed)}°C</Typography>
          </Box>
          <Box textAlign="center" mb={1}>
            <Typography>🏔 Altitud</Typography>
            <Typography>{weather.elevation} m</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default WeatherCard;
