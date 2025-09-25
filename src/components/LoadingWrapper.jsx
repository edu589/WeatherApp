import { Skeleton, Box } from "@mui/material";

function LoadingWrapper({ loading, children, height = 200 }) {
  if (loading) {
    return (
      <Box sx={{ width: "100%", my: 2 }}>
        <Skeleton variant="rectangular" width="100%" height={height} />
      </Box>
    );
  }
  return children;
}

export default LoadingWrapper;
