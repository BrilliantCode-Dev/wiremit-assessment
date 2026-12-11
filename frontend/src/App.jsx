import { Box, Typography } from "@mui/material";
import CreateTransfer from "./CreateTransfer";
import TransferList from "./TransferList";
import DashboardShell from "./components/DashboardShell";
import "./App.css";

function App() {
  return (
    <DashboardShell>
      <Box className="page-heading">
        <Box>
          <Typography component="h1" variant="h3">
            Transfer dashboard
          </Typography>
          <Typography className="page-description">
            Create secure transfers and review customer activity from one workspace.
          </Typography>
        </Box>
      </Box>

      <Box className="dashboard-grid">
        <CreateTransfer />
        <TransferList />
      </Box>
    </DashboardShell>
  );
}

export default App;