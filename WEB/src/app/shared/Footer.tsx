import { Box, Button, IconButton, Typography } from "@mui/material";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import { Link } from "react-router";
import { useCookieConsent } from "../../lib/hooks/useCookieConsent";

export default function Footer() {
  const { openBanner } = useCookieConsent();

  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        py: 2,
        px: 2,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: 1.5,
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Ahmad Abdullah. All rights reserved.
      </Typography>

      <Button
        variant="text"
        color="inherit"
        size="small"
        onClick={openBanner}
        sx={{
          color: "text.secondary",
          px: 1,
          py: 0.25,
          minWidth: "auto",
          fontSize: "0.75rem",
          "&:hover": { color: "primary.main", backgroundColor: "transparent" },
        }}
      >
        Cookie settings
      </Button>

      <IconButton
        component={Link}
        to="/admin"
        aria-label="Admin dashboard"
        size="small"
        sx={{
          color: "text.secondary",
          borderRadius: 0,
          "&:hover": { color: "primary.main" },
        }}
      >
        <AdminPanelSettingsOutlinedIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}
