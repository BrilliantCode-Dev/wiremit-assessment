import { TextField } from "@mui/material";

function FormTextField({ inputProps, ...props }) {
  return (
    <TextField
      {...props}
      inputProps={inputProps}
      className={`form-text-field ${props.className || ""}`.trim()}
    />
  );
}

export default FormTextField;
