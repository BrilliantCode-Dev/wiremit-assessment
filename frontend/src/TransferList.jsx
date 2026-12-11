import { useState } from "react";

function TransferList() {
  const [customerId, setCustomerId] = useState("");
  const [status, setStatus] = useState("");
  const [transfers, setTransfers] = useState([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleShow() {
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
    <div>
      <h2>View a customer's transfers</h2>
      <input
        type="number"
        placeholder="Customer ID"
        value={customerId}
        onChange={(e) => setCustomerId(e.target.value)}
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">All statuses</option>
        <option>PENDING</option>
        <option>PAID</option>
        <option>FAILED</option>
        <option>CANCELLED</option>
      </select>
      <button onClick={handleShow}>Show</button>
      <p className={isError ? "error" : "success"}>{message}</p>

      {transfers.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Recipient</th>
              <th>Amount</th>
              <th>Fee</th>
              <th>Total</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {transfers.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.recipientId}</td>
                <td>{Number(t.amount).toFixed(2)}</td>
                <td>{Number(t.fee).toFixed(2)}</td>
                <td>{Number(t.total).toFixed(2)}</td>
                <td>{t.status}</td>
                <td>{t.createdAt.slice(0, 16).replace("T", " ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TransferList;