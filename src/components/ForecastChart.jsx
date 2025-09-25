import { Card, CardContent, Typography, Box } from "@mui/material";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { WiDaySunny, WiRain, WiCloudy } from "react-icons/wi";


const getWeatherIcon = (code) => {
  if ([0].includes(code)) return <WiDaySunny size={24} color="#facc15" />;
  if ([61, 63, 65].includes(code)) return <WiRain size={24} color="#3b82f6" />;
  if ([1, 2, 3].includes(code)) return <WiCloudy size={24} color="#9ca3af" />;
  return <WiCloudy size={24} color="#9ca3af" />;
};

const getUVLevel = (uv) => {
  if (uv < 3) return { label: "Bajo", color: "#22c55e" };  
  if (uv < 6) return { label: "Moderado", color: "#eab308" }; 
  if (uv < 8) return { label: "Alto", color: "#f97316" };  
  return { label: "Muy alto", color: "#ef4444" };  
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const { temperature, weathercode, uv_index } = payload[0].payload;
    const uvInfo = getUVLevel(uv_index);

    return (
      <Box sx={{ p: 1.5, bgcolor: "rgba(0,0,0,0.75)", color: "#fff", borderRadius: 2, minWidth: 120 }}>
        <Typography variant="body2" fontWeight="bold">{label}</Typography>
        <Typography variant="body2">🌡 {temperature}°C</Typography>

        <Box display="flex" alignItems="center" sx={{ mt: 0.5 }}>
          {getWeatherIcon(weathercode)}
          <Typography variant="body2" sx={{ ml: 1 }}>
            {weathercode === 0 ? "Soleado" : weathercode < 50 ? "Nublado" : "Lluvia"}
          </Typography>
        </Box>

        <Typography variant="body2" sx={{ color: uvInfo.color, mt: 0.5 }}>
          🌞 UV {uv_index} ({uvInfo.label})
        </Typography>
      </Box>
    );
  }
  return null;
};


function ForecastChart({ forecast, loading }) {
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

  if (!forecast || forecast.length === 0) return null;

  return (
    <Card
      sx={{
        mt: 2,
        backdropFilter: "blur(10px)",
        background: "rgba(255,255,255,0.15)",
        borderRadius: 4,
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)"
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Pronóstico (próximas horas)
        </Typography>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={forecast}>
            <XAxis dataKey="time" tick={{ fontSize: 10 }} />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />

            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#f97316"
              strokeWidth={2}
              dot={{ r: 3 }}
              name="Temperatura (°C)"
            />

            <Line
              type="monotone"
              dataKey="uv_index"
              stroke="#9333ea"
              strokeWidth={2}
              dot={{ r: 3 }}
              name="Índice UV"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export default ForecastChart;
