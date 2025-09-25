import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from "@mui/material";

function LocationPermissionModal({ open, onClose, onRetry }) {
  const handleRetry = async () => {
    try {

      const permissionStatus = await navigator.permissions.query({ name: 'geolocation' });
      
      if (permissionStatus.state === 'prompt') {
       
        onRetry();
      } else if (permissionStatus.state === 'denied') {
      
        alert('Por favor, habilita los permisos de ubicación en la configuración de tu navegador y luego recarga la página.');
      }
    } catch (error) {
      onRetry();
    }
  };


  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Permiso de ubicación requerido</DialogTitle>
      <DialogContent>
        <Typography variant="body1" gutterBottom>
          Esta aplicación necesita acceder a tu ubicación para mostrar el clima actual.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Si has bloqueado los permisos anteriormente, puedes:
        </Typography>
        <ul>
          <li>Buscar el ícono de ubicación en la barra de direcciones y permitir el acceso</li>
        </ul>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cerrar</Button>
        <Button onClick={handleRetry} color="primary" variant="contained">
          Intentar de nuevo
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default LocationPermissionModal;