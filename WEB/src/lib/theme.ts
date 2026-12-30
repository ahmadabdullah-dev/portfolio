import { createTheme } from "@mui/material/styles";

// Brand palette
const SOIL_DARK = "#14110C"; // Main background
const FURROW_BROWN = "#1F1A12"; // Cards and surfaces
const WHEAT_CREAM = "#EDE3C8"; // Typography and details
const LEAF_GREEN = "#7CB342"; // Primary actions
const HARVEST_GOLD = "#E0A526"; // Accent and highlights

export const theme = () =>
  createTheme({
    palette: {
      mode: "dark",
      background: {
        default: SOIL_DARK,
        paper: FURROW_BROWN,
      },
      primary: {
        main: LEAF_GREEN,
        contrastText: SOIL_DARK,
      },
      secondary: {
        main: HARVEST_GOLD,
        contrastText: SOIL_DARK,
      },
      text: {
        primary: WHEAT_CREAM,
        secondary: "#A89F88",
      },
      divider: "rgba(237,227,200,0.12)",
      error: { main: "#E0603F" }, // Terracotta
      warning: { main: "#F08C2E" }, // Pumpkin
      info: { main: "#6BA8C9" }, // Irrigation blue
      success: { main: "#4CAF6D" }, // Sprout green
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
            outline: `2px solid ${HARVEST_GOLD}`,
            outlineOffset: 2,
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 0, padding: "12px 32px", fontWeight: 600 },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: "none", borderRadius: 0 },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: { border: "1px solid rgba(237,227,200,0.12)", borderRadius: 0 },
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

export default theme();
