import { Box, Typography } from "@mui/material";

function SectionHeader({ title, description, action }) {
  return (
    <Box className="section-heading">
      <Box className="section-heading-copy">
        <Typography component="h2" variant="h5">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Box>
      {action}
    </Box>
  );
}

export default SectionHeader;
