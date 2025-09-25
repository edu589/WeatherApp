import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import { Box } from "@mui/material";
import Home from "./pages/Home";
import WeatherBackground from "./components/WeatherBackground";
import { useEffect, useState } from "react";
import { getWeather } from "./api/weatherApi";

function App() {
  const [weather, setWeather] = useState(null);
  
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const { current } = await getWeather(latitude, longitude);
          setWeather(current);
        } catch (err) {
          console.error("Error cargando clima:", err);
        }
      });
    }
  }, []);

  return (
    <Router>
      {weather && <WeatherBackground weathercode={weather.weathercode} />}
      <Header />
      <Box sx={{ mt: { xs: "56px", sm: "64px" } }}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Box>
    </Router>
  );
}

export default App;
