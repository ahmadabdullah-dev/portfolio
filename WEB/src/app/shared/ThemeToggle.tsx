import { IconButton, Tooltip } from "@mui/material";
import { useColorScheme } from "@mui/material/styles";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";

export default function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();
  const effectiveMode = mode === "system" ? systemMode : mode;
  const isDark = effectiveMode === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <Tooltip title={label}>
      <IconButton
        onClick={() => setMode(isDark ? "light" : "dark")}
        aria-label={label}
        sx={{
          color: "text.primary",
          borderRadius: 0,
          transition: "color 150ms ease, background-color 150ms ease",
          "&:hover": {
            color: "primary.main",
            backgroundColor: "action.hover",
          },
        }}
      >
        {isDark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
      </IconButton>
    </Tooltip>
  );
}
