import { Box, CircularProgress, Typography } from "@mui/material";

type Props = {
  label?: string;
};

export default function LoadingState({ label = "Loading..." }: Props) {
  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        minHeight: "50vh",
      }}
    >
      <CircularProgress color="secondary" size={32} />
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Box>
  );
}
