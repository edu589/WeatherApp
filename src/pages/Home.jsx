import { useEffect, useState } from "react";
import { Container, Typography, Grid } from "@mui/material";
import WeatherCard from "../components/WeatherCard";
import ForecastChart from "../components/ForecastChart";
import AirQualityCard from "../components/AirQualityCard";
import UVCard from "../components/UVCard";
import LoadingWrapper from "../components/LoadingWrapper";
import { getWeather, getAirQuality , getLocationName } from "../api/weatherApi";

function Home() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const { current, forecast } = await getWeather(latitude, longitude);
          setWeather(current);
          setForecast(forecast);

          const aq = await getAirQuality(latitude, longitude);
          setAirQuality(aq);

          const loc = await getLocationName(latitude, longitude);
          setLocation(loc);

        } catch (err) {
          console.error("Error cargando datos:", err);
        } finally {
          setLoading(false);
        }
      });
    }
  }, []);

  return (
    
    <Container sx={{ mt: 10, mb: 10 }}>
      <Typography variant="h4" gutterBottom>
        🌍 Tu clima actual 
      </Typography>

      <LoadingWrapper loading={loading} height={180}>
        <WeatherCard weather={weather} location={location} />
      </LoadingWrapper>

      <LoadingWrapper loading={loading} height={300}>
        <ForecastChart forecast={forecast} />
      </LoadingWrapper>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <LoadingWrapper loading={loading} height={200}>
            <AirQualityCard
              airQuality={airQuality}
              location="Tu ubicación"
              localTime={weather?.time}
            />
          </LoadingWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <LoadingWrapper loading={loading} height={200}>
            <UVCard uvIndex={weather?.uv_index} />
          </LoadingWrapper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Home;
