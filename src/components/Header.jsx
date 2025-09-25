import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import Logo from "../assets/logo.png";

function Header() {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: "rgba(43, 42, 42, 0.85)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
      }}
    >
      <Toolbar sx={{ justifyContent: "center" }}> 
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1, 
          }}
        >
          <img src={Logo} alt="Logo" style={{ height: 40, width: 40 }} />
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Weather App
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
