import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import { useCookieConsent } from "../../lib/hooks/useCookieConsent";

export default function CookieBanner() {
  const { consent, isBannerOpen, acceptCookies, rejectCookies, closeBanner } =
    useCookieConsent();

  if (!isBannerOpen) return null;

  return (
    <Paper
      role="region"
      aria-label="Cookie consent"
      elevation={0}
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: (theme) => theme.zIndex.snackbar,
        borderTop: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
        px: { xs: 2, md: 4 },
        py: 2.5,
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box sx={{ maxWidth: 720 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }} gutterBottom>
            Cookie Preferences
          </Typography>
          <Typography variant="body2" color="text.secondary">
            I use strictly necessary cookies for authentication and security.
            Optional cookies for analytics or third-party scripts are only
            used if you accept.
            {consent !== null && ` Current choice: ${consent}.`}
          </Typography>
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ flexShrink: 0 }}
        >
          <Button
            variant="outlined"
            color="inherit"
            onClick={rejectCookies}
            size="small"
          >
            Reject
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={acceptCookies}
            size="small"
          >
            Accept
          </Button>
          {consent !== null && (
            <Button
              variant="text"
              color="inherit"
              onClick={closeBanner}
              size="small"
            >
              Cancel
            </Button>
          )}
        </Stack>
      </Box>
    </Paper>
  );
}
