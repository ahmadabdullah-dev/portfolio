import { Box, IconButton, Typography } from "@mui/material";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import { Link } from "react-router";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        py: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Ahmad Abdullah. All rights reserved.
      </Typography>

      <IconButton
        component={Link}
        to="/admin"
        aria-label="Admin dashboard"
        size="small"
        sx={{
          color: "text.secondary",
          borderRadius: 0,
          "&:hover": { color: "secondary.main" },
        }}
      >
        <AdminPanelSettingsOutlinedIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}
