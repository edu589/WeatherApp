import { Card, CardContent, Typography, LinearProgress, Box, Grid,Tooltip  } from "@mui/material";

const aqiLevels = [
  { max: 50, color: "#00CED1", label: "Bueno" }, 
  { max: 100, color: "#4CAF50", label: "Moderado" }, 
  { max: 150, color: "#FFEB3B", label: "Dañino para sensibles" }, 
  { max: 200, color: "#FF9800", label: "Dañino" }, 
  { max: 300, color: "#F44336", label: "Muy dañino" }, 
  { max: 500, color: "#7B1FA2", label: "Peligroso" }, 
];

const pollutantsInfo = {
pm2_5: "Partículas finas menores a 2.5 µm. Pueden penetrar profundamente en los pulmones y causar problemas respiratorios.",
pm10: "Partículas menores a 10 µm. Pueden causar irritación en ojos, nariz y garganta.",
ozone: "Ozono. A niveles altos puede causar dificultad para respirar y problemas respiratorios.",
nitrogen_dioxide: "Dióxido de nitrógeno. Irrita las vías respiratorias y puede agravar enfermedades pulmonares.",
sulphur_dioxide: "Dióxido de azufre. Puede causar tos, irritación de garganta y empeorar asma.",
carbon_monoxide: "Monóxido de carbono. Reduce la capacidad de la sangre para transportar oxígeno.",
};


function getAqiInfo(aqi) {
  return aqiLevels.find((level) => aqi <= level.max) || aqiLevels[aqiLevels.length - 1];
}

function AirQualityCard({ airQuality, location, localTime, loading }) {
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

  if (!airQuality) return null;

  const { us_aqi, pm10, pm2_5, ozone, nitrogen_dioxide, sulphur_dioxide, carbon_monoxide, pollen } = airQuality;

  const aqiInfo = getAqiInfo(us_aqi);

  return (
    <Card
      sx={{
        mt: 2,
        p: 2,
        borderRadius: 4,
        background: "rgba(255, 255, 255, 0.7)", 
        backdropFilter: "blur(12px)", 
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          🌍 Calidad del aire
        </Typography>

        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" sx={{ color: aqiInfo.color }}>
            AQI: {us_aqi} - {aqiInfo.label}
          </Typography>

          <Box sx={{ position: "relative", mt: 2 }}>
            <LinearProgress
              variant="determinate"
              value={100}
              sx={{
                height: 14,
                borderRadius: 8,
                background: "#eee",
                "& .MuiLinearProgress-bar": {
                  background:
                    "linear-gradient(to right, #00CED1, #4CAF50, #FFEB3B, #FF9800, #F44336, #7B1FA2)",
                },
              }}
            />

            <Box
              sx={{
                position: "absolute",
                top: -3,
                left: `${(us_aqi / 500) * 100}%`,
                transform: "translateX(-50%)",
                width: 3,
                height: 20,
                backgroundColor: "black",
                borderRadius: 1,
              }}
            />
          </Box>
        </Box>

        <Typography variant="subtitle1" gutterBottom>
          💨 Contaminantes principales
        </Typography>
        <Grid container spacing={2}>
          {[
            { label: "PM2.5", value: pm2_5, info: pollutantsInfo.pm2_5 },
            { label: "PM10", value: pm10, info: pollutantsInfo.pm10 },
            { label: "O₃", value: ozone, info: pollutantsInfo.ozone },
            { label: "NO₂", value: nitrogen_dioxide, info: pollutantsInfo.nitrogen_dioxide },
            { label: "SO₂", value: sulphur_dioxide, info: pollutantsInfo.sulphur_dioxide },
            { label: "CO", value: carbon_monoxide, info: pollutantsInfo.carbon_monoxide },
          ].map((pollutant, i) => (
            <Grid item xs={6} sm={4} key={i}>
              <Tooltip title={pollutant.info} arrow>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 3,
                    textAlign: "center",
                    backgroundColor: "rgba(255,255,255,0.5)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  }}
                >
                  <Typography variant="subtitle2">{pollutant.label}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {pollutant.value} µg/m³
                  </Typography>
                </Box>
              </Tooltip>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 3 }}>
          <Typography variant="body2" color="text.secondary">
            {aqiInfo.label === "Bueno"
              ? "✅ El aire es saludable, disfruta actividades al aire libre."
              : aqiInfo.label === "Moderado"
              ? "⚠️ El aire es aceptable, pero personas sensibles deben tener precaución."
              : "🚫 La calidad del aire no es buena, se recomienda reducir actividades al aire libre."}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default AirQualityCard;
