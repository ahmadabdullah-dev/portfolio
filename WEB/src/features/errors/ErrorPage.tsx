import { useRouteError, Link as RouterLink } from "react-router";
import {
  Container,
  Box,
  Typography,
  Button,
  Paper,
  Divider,
  Stack,
} from "@mui/material";
import WarningIcon from "@mui/icons-material/Warning";

export default function ErrorPage() {
  const error = useRouteError() as { message?: string; statusText?: string };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          minHeight: "100vh",
          py: 6,
          gap: 3,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, sm: 6 },
            textAlign: "center",
            border: 1,
            borderColor: "divider",
            borderTop: 3,
            borderTopColor: "error.main",
          }}
        >
          <WarningIcon sx={{ fontSize: "3.5rem", color: "error.main", mb: 2 }} />

          <Typography
            variant="h3"
            component="h1"
            sx={{ fontSize: { xs: "1.5rem", md: "2rem" }, mb: 2 }}
          >
            Something Went Wrong
          </Typography>

          <Divider
            sx={{
              bgcolor: "error.main",
              height: 2,
              width: 60,
              mx: "auto",
              my: 2.5,
              opacity: 0.6,
            }}
          />

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 4, lineHeight: 1.6 }}
          >
            {error?.statusText ||
              error?.message ||
              "An unexpected error occurred. Please try again or return to the home page."}
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ justifyContent: "center" }}
          >
            <Button
              component={RouterLink}
              to="/"
              variant="contained"
              color="error"
              size="large"
            >
              Return Home
            </Button>

            <Button
              onClick={() => window.location.reload()}
              variant="outlined"
              color="secondary"
              size="large"
            >
              Reload Page
            </Button>
          </Stack>
        </Paper>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ textAlign: "center" }}
        >
          If this problem persists, please contact support or try again later.
        </Typography>
      </Box>
    </Container>
  );
}
