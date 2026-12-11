import { useState } from "react";
import { Box, Stack } from "@mui/material";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ActionButton from "./components/ActionButton";
import DashboardCard from "./components/DashboardCard";
import FormTextField from "./components/FormTextField";
import SectionHeader from "./components/SectionHeader";
import StatusAlert from "./components/StatusAlert";

function CreateTransfer() {
  const [customerId, setCustomerId] = useState("");
  const [recipientId, setRecipientId] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleSend(event) {
    event.preventDefault();

    const body = {
      customerId: parseInt(customerId),
      recipientId: parseInt(recipientId),
      amount: parseFloat(amount),
    };

    try {
      const response = await fetch("/transfers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();

      if (response.status === 201) {
        setIsError(false);
        setMessage(
          `Transfer #${data.id} created. Fee: ${Number(data.fee).toFixed(2)}, Total: ${Number(data.total).toFixed(2)}, Status: ${data.status}`
        );
      } else {
        setIsError(true);
        setMessage(data.error);
      }
    } catch {
      setIsError(true);
      setMessage("Could not reach the API. Is the Django server running?");
    }
  }

  return (
    <DashboardCard>
      <SectionHeader
        title="Create a transfer"
        description="Enter the customer, recipient, and amount to start a transfer."
      />

      <Box component="form" onSubmit={handleSend}>
        <Stack spacing={2}>
          <FormTextField
            fullWidth
            required
            type="number"
            label="Customer ID"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
          />
          <FormTextField
            fullWidth
            required
            type="number"
            label="Recipient ID"
            value={recipientId}
            onChange={(e) => setRecipientId(e.target.value)}
          />
          <FormTextField
            fullWidth
            required
            type="number"
            label="Amount (USD)"
            value={amount}
            inputProps={{ step: "0.01", min: "0" }}
            onChange={(e) => setAmount(e.target.value)}
          />
          <ActionButton
            className="primary-action"
            type="submit"
            endIcon={<SendRoundedIcon />}
          >
            Send transfer
          </ActionButton>
        </Stack>
      </Box>

      <StatusAlert message={message} isError={isError} />
    </DashboardCard>
  );
}

export default CreateTransfer;