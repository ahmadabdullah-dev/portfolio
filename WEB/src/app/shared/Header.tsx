import { AppBar, Toolbar, Box, Stack, Link as MuiLink } from "@mui/material";
import { NavLink } from "react-router";
import TemporaryDrawer from "./TemporaryDrawer";
import { useEffect, useState } from "react";
import AppLogoWithName from "./AppLogoWithName";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={(theme) => ({
        backgroundColor: scrolled
          ? theme.palette.background.paper
          : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: `1px solid ${scrolled ? theme.palette.divider : "transparent"}`,
        transition: "background-color 200ms ease, border-color 200ms ease",
        boxShadow: "none",
      })}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 56, md: 64 },
          px: { xs: 2, md: 3 },
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <AppLogoWithName />

        <Stack
          component="nav"
          aria-label="Primary navigation"
          direction="row"
          spacing={4}
          sx={{ display: { xs: "none", md: "flex" } }}
        >
          {NAV_LINKS.map((link) => (
            <MuiLink
              key={link.label}
              component={NavLink}
              to={link.href}
              end={link.href === "/"}
              underline="none"
              sx={{
                color: "text.primary",
                fontWeight: 600,
                fontSize: 12,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                position: "relative",
                pb: 0.5,
                transition: "color 150ms ease",
                "&:hover": { color: "primary.main" },
                "&:hover::after, &.active::after": { width: "100%" },
                "&.active": { color: "primary.main" },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  width: 0,
                  height: "1px",
                  backgroundColor: "primary.main",
                  transition: "width 150ms ease",
                },
              }}
            >
              {link.label}
            </MuiLink>
          ))}
        </Stack>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <ThemeToggle />
          <Box sx={{ display: { xs: "flex", md: "none" }, alignItems: "center" }}>
            <TemporaryDrawer items={NAV_LINKS} />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
