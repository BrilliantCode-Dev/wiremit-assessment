import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";

function StatusSelect({ value, onChange }) {
  return (
    <FormControl className="status-select">
      <InputLabel id="status-filter-label">Status</InputLabel>
      <Select
        labelId="status-filter-label"
        label="Status"
        value={value}
        onChange={onChange}
      >
        <MenuItem value="">All statuses</MenuItem>
        <MenuItem value="PENDING">Pending</MenuItem>
        <MenuItem value="PAID">Paid</MenuItem>
        <MenuItem value="FAILED">Failed</MenuItem>
        <MenuItem value="CANCELLED">Cancelled</MenuItem>
      </Select>
    </FormControl>
  );
}

export default StatusSelect;
