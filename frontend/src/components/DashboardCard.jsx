import { Card, CardContent } from "@mui/material";

function DashboardCard({ children, className = "" }) {
  return (
    <Card className={`transfer-card ${className}`.trim()} elevation={0}>
      <CardContent className="transfer-card-content">{children}</CardContent>
    </Card>
  );
}

export default DashboardCard;
