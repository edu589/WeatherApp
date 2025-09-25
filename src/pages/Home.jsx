import { useEffect, useState } from "react";
import { Container, Typography, Grid, Box, Button } from "@mui/material";
import LocationPermissionModal from "../components/LocationPermissionModal";
import WeatherCard from "../components/WeatherCard";
import ForecastChart from "../components/ForecastChart";
import AirQualityCard from "../components/AirQualityCard";
import UVCard from "../components/UVCard";
import LoadingWrapper from "../components/LoadingWrapper";
import { getWeather, getAirQuality, getLocationName } from "../api/weatherApi";

function Home() {
  const [coords, setCoords] = useState(null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [airQuality, setAirQuality] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [error, setError] = useState(null);


  const getLocation = () => {
    return new Promise((resolve, reject) => {
      if (!("geolocation" in navigator)) {
        reject(new Error("Geolocalización no soportada"));
        return;
      }

      const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000 
      };

      navigator.geolocation.getCurrentPosition(resolve, reject, options);
    });
  };


  const loadWeatherData = async (latitude, longitude) => {
    setLoading(true);
    setError(null);
    try {
      const { current, forecast } = await getWeather(latitude, longitude);
      setWeather(current);
      setForecast(forecast);

      const aq = await getAirQuality(latitude, longitude);
      setAirQuality(aq);

      const loc = await getLocationName(latitude, longitude);
      setLocation(loc);

      setCoords({ latitude, longitude });
      setShowPermissionModal(false);
    } catch (err) {
      console.error("Error cargando datos:", err);
      setError("Error al cargar los datos del clima");
    } finally {
      setLoading(false);
    }
  };


  const retryLocation = async () => {
    setLoading(true);
    setError(null);
    try {
      const position = await getLocation();
      const { latitude, longitude } = position.coords;
      await loadWeatherData(latitude, longitude);
    } catch (error) {
      console.error("Error de geolocalización:", error);
      handleLocationError(error);
    }
  };

  const handleLocationError = (error) => {
    setLoading(false);
    switch (error.code) {
      case error.PERMISSION_DENIED:
        setShowPermissionModal(true);
        setError("Permiso de ubicación denegado");
        break;
      case error.POSITION_UNAVAILABLE:
        setError("Ubicación no disponible");
        break;
      case error.TIMEOUT:
        setError("Tiempo de espera agotado para obtener ubicación");
        break;
      default:
        setError("Error al obtener la ubicación");
    }
  };

  useEffect(() => {
    retryLocation();
  }, []);


  if (showPermissionModal && !loading) {
    return (
      <Container sx={{ mt: 10, mb: 10, textAlign: 'center' }}>
        <Box sx={{ py: 4 }}>
           <Typography variant="h5" gutterBottom>
            🌍 Weather App
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            Necesitamos tu ubicación para mostrar el clima
          </Typography>
          <Typography color="error" gutterBottom>
            {error}
          </Typography>
          <Button variant="outlined" onClick={retryLocation}>
            Reintentar
          </Button>
        </Box>

        <LocationPermissionModal
          open={showPermissionModal}
          onClose={() => setShowPermissionModal(false)}
          onRetry={retryLocation}
        />
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 10, mb: 10 }}>
      {/* Botón de reintento en caso de error */}
      {error && !loading && (
        
        <Box sx={{ mb: 2, textAlign: 'center' }}>
           <Typography variant="h5" gutterBottom>
            🌍 Weather App
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            Necesitamos tu ubicación para mostrar el clima
          </Typography>
          <Typography color="error" gutterBottom>
            {error}
          </Typography>
          <Button variant="outlined" onClick={retryLocation}>
            Reintentar
          </Button>
        </Box>
      )}

      {(loading || weather) && (
        <Typography variant="h4" gutterBottom>
          🌍 Tu clima actual
        </Typography>
      )}

      <LoadingWrapper loading={loading} height={180}>
        <WeatherCard weather={weather} location={location} loading={loading} />
      </LoadingWrapper>

      <LoadingWrapper loading={loading} height={300}>
        <ForecastChart forecast={forecast} />
      </LoadingWrapper>

      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <LoadingWrapper loading={loading} height={200}>
            <AirQualityCard
              airQuality={airQuality}
              location={location?.display || "Tu ubicación"}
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