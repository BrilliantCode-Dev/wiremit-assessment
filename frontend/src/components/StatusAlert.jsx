import { Alert } from "@mui/material";

function StatusAlert({ message, isError }) {
  if (!message) return null;

  return (
    <Alert className="status-alert" severity={isError ? "error" : "success"}>
      {message}
    </Alert>
  );
}

export default StatusAlert;
