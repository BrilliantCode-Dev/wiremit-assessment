import {
  Avatar,
  Badge,
  Box,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import AddCardRoundedIcon from "@mui/icons-material/AddCardRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";

function DashboardShell({ children }) {
  return (
    <Box className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Box className="brand">
          <Box className="brand-mark">
            <SwapHorizRoundedIcon />
          </Box>
          <Box>
            <Typography className="brand-name">Wiremit</Typography>
          </Box>
        </Box>

        <Typography className="nav-label">Workspace</Typography>
        <List className="navigation-list">
          <ListItemButton className="nav-item active">
            <ListItemIcon><AccountBalanceWalletRoundedIcon /></ListItemIcon>
            <ListItemText primary="Transfers" />
          </ListItemButton>
          <ListItemButton className="nav-item">
            <ListItemIcon><AddCardRoundedIcon /></ListItemIcon>
            <ListItemText primary="New transfer" />
          </ListItemButton>
        </List>

        <Box className="sidebar-system-card">
          <Box className="system-status">
            <span />
            System operational
          </Box>
          <Typography>Transfer services are available.</Typography>
        </Box>
      </aside>

      <Box className="dashboard-main">
        <Toolbar className="dashboard-topbar" disableGutters>
          <Typography className="topbar-title">Transfers</Typography>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <IconButton className="notification-button" aria-label="Notifications">
              <Badge variant="dot" color="error">
                <NotificationsNoneRoundedIcon />
              </Badge>
            </IconButton>
            <Divider orientation="vertical" flexItem />
            <Avatar className="user-avatar">OP</Avatar>
            <Box className="user-details">
              <Typography>Operations</Typography>
              <Typography>Administrator</Typography>
            </Box>
          </Stack>
        </Toolbar>
        <Box component="main" className="dashboard-content">
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export default DashboardShell;
