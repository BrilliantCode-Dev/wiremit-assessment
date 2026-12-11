import { Button } from "@mui/material";

function ActionButton({ className = "", ...props }) {
  return (
    <Button
      {...props}
      className={`dashboard-action ${className}`.trim()}
      variant="contained"
      size="large"
    />
  );
}

export default ActionButton;
