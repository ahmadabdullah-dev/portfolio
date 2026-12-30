import { Typography } from "@mui/material";
import type { TypographyProps } from "@mui/material";

type Props = {
  children: string;
  component?: "h1" | "h2" | "h3";
  variant?: TypographyProps["variant"];
};

export default function SectionHeader({
  children,
  component = "h2",
  variant = "h3",
}: Props) {
  return (
    <Typography
      variant={variant}
      component={component}
      sx={{
        mb: 4,
        pb: 1.5,
        borderBottom: 1,
        borderColor: "divider",
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        "&::before": {
          content: '""',
          width: 28,
          height: 3,
          flexShrink: 0,
          bgcolor: "secondary.main",
        },
      }}
    >
      {children}
    </Typography>
  );
}
