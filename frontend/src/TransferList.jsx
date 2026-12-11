import { useState } from "react";
import { Box, Stack } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ActionButton from "./components/ActionButton";
import DashboardCard from "./components/DashboardCard";
import FormTextField from "./components/FormTextField";
import SectionHeader from "./components/SectionHeader";
import StatusAlert from "./components/StatusAlert";
import StatusSelect from "./components/StatusSelect";
import TransferTable from "./components/TransferTable";

function TransferList() {
  const [customerId, setCustomerId] = useState("");
  const [status, setStatus] = useState("");
  const [transfers, setTransfers] = useState([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleShow(event) {
    event.preventDefault();
    setTransfers([]);

    if (!customerId) {
      setIsError(true);
      setMessage("Enter a customer ID");
      return;
    }

    let url = `/customers/${customerId}/transfers`;
    if (status) {
      url += `?status=${status}`;
    }

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        setIsError(true);
        setMessage(data.error);
        return;
      }

      setIsError(false);
      setMessage(`${data.length} transfer(s) found`);
      setTransfers(data);
    } catch {
      setIsError(true);
      setMessage("Could not reach the API. Is the Django server running?");
    }
  }

  return (
    <DashboardCard className="transfer-list-card">
      <SectionHeader
        title="View customer transfers"
        description="Search by customer ID and optionally filter by status."
      />

      <Box component="form" onSubmit={handleShow}>
        <Stack className="filter-row" direction={{ xs: "column", sm: "row" }} spacing={2}>
          <FormTextField
            required
            type="number"
            label="Customer ID"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
          />
          <StatusSelect
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          />
          <ActionButton
            className="secondary-action"
            type="submit"
            startIcon={<SearchRoundedIcon />}
          >
            Show transfers
          </ActionButton>
        </Stack>
      </Box>

      <StatusAlert message={message} isError={isError} />

      {transfers.length > 0 && <TransferTable transfers={transfers} />}
    </DashboardCard>
  );
}

export default TransferList;