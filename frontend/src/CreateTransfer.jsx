import { useState } from "react";

function CreateTransfer() {
  const [customerId, setCustomerId] = useState("");
  const [recipientId, setRecipientId] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleSend() {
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
    <div>
      <h2>Create a transfer</h2>
      <input
        type="number"
        placeholder="Customer ID"
        value={customerId}
        onChange={(e) => setCustomerId(e.target.value)}
      />
      <br />
      <input
        type="number"
        placeholder="Recipient ID"
        value={recipientId}
        onChange={(e) => setRecipientId(e.target.value)}
      />
      <br />
      <input
        type="number"
        step="0.01"
        placeholder="Amount (USD)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <br />
      <button onClick={handleSend}>Send</button>
      <p className={isError ? "error" : "success"}>{message}</p>
    </div>
  );
}

export default CreateTransfer;