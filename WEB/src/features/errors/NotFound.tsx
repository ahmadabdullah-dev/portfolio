import { Link as RouterLink } from "react-router";
import { Container, Box, Typography, Button, Paper } from "@mui/material";

export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, sm: 6 },
          textAlign: "center",
          border: 1,
          borderColor: "divider",
          borderTop: 3,
          borderTopColor: "secondary.main",
        }}
      >
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: "3rem", md: "5rem" },
            fontWeight: 800,
            color: "secondary.main",
            lineHeight: 1,
            mb: 2,
          }}
        >
          404
        </Typography>

        <Typography
          variant="h3"
          component="h2"
          sx={{ fontSize: { xs: "1.5rem", md: "2rem" }, mb: 2 }}
        >
          Page Not Found
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, lineHeight: 1.6 }}
        >
          The page you're looking for doesn't exist or has been moved.
        </Typography>

        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          color="secondary"
          size="large"
        >
          Return Home
        </Button>
      </Paper>

      <Box
        aria-hidden="true"
        sx={{ display: "flex", gap: 2, justifyContent: "center", mt: 4 }}
      >
        {[1, 2, 3].map((item) => (
          <Box
            key={item}
            sx={{
              width: 8,
              height: 8,
              bgcolor: "secondary.main",
              opacity: 0.5 - item * 0.1,
            }}
          />
        ))}
      </Box>
    </Container>
  );
}
