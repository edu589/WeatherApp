import { Card, CardContent, Typography, LinearProgress, Box, Alert } from "@mui/material";

function UVCard({ uvIndex, loading }) {

  const hasData = uvIndex !== undefined && uvIndex !== null;
  
  if (loading) {
    return (
      <Card sx={{ mt: 2 }}>
        <CardContent>
          <Typography variant="h6">Índice UV</Typography>
          <LinearProgress variant="indeterminate" />
        </CardContent>
      </Card>
    );
  }


  if (!hasData) {
    return null;
  }

  let level = "", color = "";
  if (uvIndex <= 2) { level = "Bajo"; color = "#4fc3f7"; }       
  else if (uvIndex <= 5) { level = "Moderado"; color = "#ffeb3b"; } 
  else if (uvIndex <= 7) { level = "Alto"; color = "#ff9800"; }  
  else if (uvIndex <= 10) { level = "Muy alto"; color = "#f44336"; }
  else { level = "Extremo"; color = "#9c27b0"; }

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
          🌞 Índice UV
        </Typography>

        <Box sx={{ display: "flex", alignItems: "baseline", mb: 2 }}>
          <Typography variant="h3" sx={{ fontWeight: "bold", mr: 1, color }}>
            {uvIndex}
          </Typography>
          <Typography variant="h6" sx={{ color }}>
            {level}
          </Typography>
        </Box>

        <Box sx={{ position: "relative", mb: 2 }}>
          <LinearProgress
            variant="determinate"
            value={(uvIndex / 11) * 100}
            sx={{
              height: 14,
              borderRadius: 8,
              background: "#eee",
              "& .MuiLinearProgress-bar": { backgroundColor: color },
            }}
          />

          <Box
            sx={{
              position: "absolute",
              top: -4,
              left: `${(uvIndex / 11) * 100}%`,
              transform: "translateX(-50%)",
              width: 3,
              height: 20,
              backgroundColor: color,
              borderRadius: 1,
            }}
          />
        </Box>

        <Typography
          variant="body2"
          sx={{
            mt: 1,
            p: 1.5,
            borderRadius: 3,
            textAlign: "center",
            backgroundColor: "rgba(255,255,255,0.5)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          {uvIndex >= 6
            ? "⚠️ Usa protector solar, sombrero y gafas de sol."
            : "🌤️ Disfruta el sol con precaución."}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default UVCard;