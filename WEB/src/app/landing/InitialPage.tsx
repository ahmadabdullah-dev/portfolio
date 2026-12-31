import {
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { Link } from "react-router";

const LOGO_SRC = "/public/logo_no_bg_red.png";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/ahmadabdullah-dev",
    icon: <GitHubIcon />,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ahmadabdullah-dev/",
    icon: <LinkedInIcon />,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/2aabdullah7?evlk=NnMwY3F2YWZ2eDhm&utm_source=qr",
    icon: <InstagramIcon />,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:ahmadabdullah.formal@gmail.com",
    icon: <EmailOutlinedIcon />,
    external: false,
  },
];

export default function InitialPage() {
  return (
    <Container maxWidth="md">
      <Stack
        component="section"
        aria-labelledby="hero-title"
        direction={{ xs: "column-reverse", md: "row" }}
        spacing={{ xs: 3, md: 6 }}
        sx={{ alignItems: "center" }}
      >
        <Stack
          spacing={{ xs: 2, md: 3 }}
          sx={{
            flex: 1,
            width: "100%",
            alignItems: { xs: "center", md: "flex-start" },
            textAlign: { xs: "center", md: "start" },
          }}
        >
          <Typography
            variant="overline"
            color="primary"
            sx={{ letterSpacing: 2, lineHeight: 1.6 }}
          >
            Software Engineer
          </Typography>

          <Typography
            id="hero-title"
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2.25rem", sm: "3rem", md: "3.75rem" },
              lineHeight: 1.1,
            }}
          >
            Ahmad Abdullah
          </Typography>

          <Typography
            variant="h6"
            component="p"
            color="text.secondary"
            sx={{
              maxWidth: 580,
              fontWeight: 400,
              fontSize: { xs: "1rem", sm: "1.25rem" },
            }}
          >
      
            Hi, I'm a Software Engineering graduate and full-stack developer. I
            am taking an idea and building it into something people can actually
            use, mostly with .NET and React. I've worked on a range of projects,
            especially in agriculture, services and marketing. <br />
            <br /> Have a look around at my projects, blog posts and skills. If
            you'd like to chat, you can reach me through the contact page or my
            social links.
          </Typography>

          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/contact"
            sx={{
              width: { xs: "100%", sm: "auto" },
              maxWidth: { xs: 360, sm: "none" },
            }}
          >
            Contact me
          </Button>

          <Stack
            direction="row"
            spacing={1}
            sx={{
              flexWrap: "wrap",
              justifyContent: { xs: "center", md: "flex-start" },
            }}
          >
            {SOCIAL_LINKS.map((item) => (
              <Tooltip key={item.label} title={item.label}>
                <IconButton
                  component="a"
                  href={item.href}
                  aria-label={item.label}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  sx={{
                    color: "text.secondary",
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 0,
                    transition: "color 150ms ease, border-color 150ms ease",
                    "&:hover": {
                      color: "primary.main",
                      borderColor: "primary.main",
                      bgcolor: "transparent",
                    },
                    "&:focus-visible": {
                      outline: "2px solid",
                      outlineColor: "primary.main",
                      outlineOffset: 2,
                    },
                  }}
                >
                  {item.icon}
                </IconButton>
              </Tooltip>
            ))}
          </Stack>
        </Stack>

        <Box
          component="img"
          src={LOGO_SRC}
          alt="Ahmad Abdullah personal brand logo"
          fetchPriority="high"
          sx={{
            display: "block",
            objectFit: "contain",
            flexShrink: 0,
            width: { xs: 140, sm: 180, md: 240 },
            height: { xs: 140, sm: 180, md: 240 },
          }}
        />
      </Stack>
    </Container>
  );
}
