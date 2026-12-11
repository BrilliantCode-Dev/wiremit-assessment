import {
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

function statusColor(status) {
  if (status === "PAID") return "success";
  if (status === "PENDING") return "warning";
  if (status === "FAILED" || status === "CANCELLED") return "error";
  return "default";
}

function TransferTable({ transfers }) {
  return (
    <TableContainer component={Paper} className="table-container" elevation={0}>
      <Table aria-label="Customer transfers">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Recipient</TableCell>
            <TableCell align="right">Amount</TableCell>
            <TableCell align="right">Fee</TableCell>
            <TableCell align="right">Total</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Created</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {transfers.map((transfer) => (
            <TableRow key={transfer.id} hover>
              <TableCell className="table-id">#{transfer.id}</TableCell>
              <TableCell>{transfer.recipientId}</TableCell>
              <TableCell align="right">{Number(transfer.amount).toFixed(2)}</TableCell>
              <TableCell align="right">{Number(transfer.fee).toFixed(2)}</TableCell>
              <TableCell align="right" className="table-total">
                {Number(transfer.total).toFixed(2)}
              </TableCell>
              <TableCell>
                <Chip
                  className="status-chip"
                  label={transfer.status}
                  size="small"
                  color={statusColor(transfer.status)}
                />
              </TableCell>
              <TableCell>
                {transfer.createdAt.slice(0, 16).replace("T", " ")}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TransferTable;
