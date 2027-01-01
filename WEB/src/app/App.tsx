import { Box } from "@mui/material";
import { Outlet } from "react-router";
import Header from "./shared/Header";
import Footer from "./shared/Footer";
import CookieBanner from "./shared/CookieBanner";
import { CookieConsentProvider } from "./shared/CookieConsentProvider";

export default function App() {
  return (
    <CookieConsentProvider>
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Box sx={{ height: { xs: 56, md: 64 } }} />
        <Header />
        <Box component="main" sx={{ flex: 1 }}>
          <Outlet />
        </Box>
        <Footer />
        <CookieBanner />
      </Box>
    </CookieConsentProvider>
  );
}
