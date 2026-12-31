import { alpha, createTheme, type Theme } from "@mui/material/styles";

const OBSIDIAN_BLACK = "#080808"; // Main background
const CHROME_SILVER = "#CDCBCA"; // Portrait, typography, and details
const LASER_CRIMSON = "#D41514"; // Accent and highlights

// Crimson shades that stay readable as text in each mode
const CRIMSON_DEEP = "#9E0F0E"; // Light mode text, button hover
const CRIMSON_BRIGHT = "#F0403F"; // Dark mode text

const primary = {
  main: LASER_CRIMSON,
  dark: CRIMSON_DEEP,
  contrastText: "#FFFFFF",
};

// Crimson for text and thin lines
const accentText = (theme: Theme) => ({
  color: CRIMSON_DEEP,
  ...theme.applyStyles("dark", { color: CRIMSON_BRIGHT }),
});

export const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-mui-color-scheme",
  },
  colorSchemes: {
    light: {
      palette: {
        background: { default: CHROME_SILVER, paper: "#E4E3E2" },
        primary,
        secondary: { main: OBSIDIAN_BLACK, contrastText: CHROME_SILVER },
        text: { primary: OBSIDIAN_BLACK, secondary: "#3A3938" },
        divider: alpha(OBSIDIAN_BLACK, 0.18),
        action: {
          hover: alpha(LASER_CRIMSON, 0.08),
          selected: alpha(LASER_CRIMSON, 0.14),
        },
        error: { main: "#8E0B3A", contrastText: "#FFFFFF" },
        warning: { main: "#6E3F00", contrastText: "#FFFFFF" },
        info: { main: "#1F5673", contrastText: "#FFFFFF" },
        success: { main: "#2A5A22", contrastText: "#FFFFFF" },
      },
    },
    dark: {
      palette: {
        background: { default: OBSIDIAN_BLACK, paper: "#141414" },
        primary,
        secondary: { main: CHROME_SILVER, contrastText: OBSIDIAN_BLACK },
        text: { primary: CHROME_SILVER, secondary: "#9B9998" },
        divider: alpha(CHROME_SILVER, 0.14),
        action: {
          hover: alpha(LASER_CRIMSON, 0.12),
          selected: alpha(LASER_CRIMSON, 0.22),
        },
        error: { main: "#FF7A90", contrastText: OBSIDIAN_BLACK },
        warning: { main: "#E5A84B", contrastText: OBSIDIAN_BLACK },
        info: { main: "#72B0CE", contrastText: OBSIDIAN_BLACK },
        success: { main: "#85B86A", contrastText: OBSIDIAN_BLACK },
      },
    },
  },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif',
    h1: { fontWeight: 700, fontSize: "3.5rem", textTransform: "uppercase" },
    h2: { fontWeight: 700, fontSize: "2.5rem", textTransform: "uppercase" },
    h3: { fontWeight: 600, fontSize: "1.75rem", textTransform: "uppercase" },
    button: { textTransform: "uppercase", fontWeight: 600 },
  },
  shape: {
    borderRadius: 0,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "a:focus-visible, button:focus-visible": {
          outline: `2px solid ${LASER_CRIMSON}`,
          outlineOffset: 2,
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          borderRadius: 0,
          padding: "12px 32px",
          fontWeight: 600,
          ...(ownerState.color === "primary" &&
            ownerState.variant !== "contained" &&
            accentText(theme)),
        }),
      },
    },
    MuiLink: {
      styleOverrides: {
        root: ({ theme }) => accentText(theme),
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: ({ theme }) => ({
          "&.Mui-focused:not(.Mui-error)": accentText(theme),
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none", borderRadius: 0 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          border: `1px solid ${(theme.vars ?? theme).palette.divider}`,
          borderRadius: 0,
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 999 },
      },
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: { borderRadius: 0 },
      },
    },
    MuiTextField: {
      defaultProps: { variant: "outlined" },
    },
  },
});

export default theme;
