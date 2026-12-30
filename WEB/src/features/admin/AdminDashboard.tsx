import { useState } from "react";
import { Link } from "react-router";
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import WorkOutlineIcon from "@mui/icons-material/WorkOutlined";
import Contacts from "../contact/Contacts";
import IsDbConnected from "../system/IsDbConnected";
import LogoutButton from "../auth/LogoutButton";
import AddBlogForm from "../blogs/AddBlogForm";
import AddProjectForm from "../projects/AddProjectForm";
import AddSkill from "../skills/AddSkills";
import DeleteSkill from "../skills/DeleteSkill";

type AdminTab = "projects" | "blogs" | "skills" | "messages";

export default function AdminDashboard() {
  const [tab, setTab] = useState<AdminTab>("projects");

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Paper
        sx={{
          p: { xs: 3, md: 4 },
          mb: 4,
          border: 1,
          borderColor: "divider",
          borderLeft: 3,
          borderLeftColor: "secondary.main",
        }}
      >
        <Stack spacing={3}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: 2,
            }}
          >
            <Box>
              <Typography
                variant="h3"
                component="h1"
                sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}
              >
                Admin dashboard
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                Manage projects, blogs, skills, and incoming messages.
              </Typography>
            </Box>

            <LogoutButton />
          </Stack>

          <IsDbConnected />
        </Stack>
      </Paper>

      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
        <Tabs
          value={tab}
          onChange={(_, value: AdminTab) => setTab(value)}
          variant="scrollable"
          scrollButtons="auto"
          textColor="secondary"
          indicatorColor="secondary"
          aria-label="Admin dashboard sections"
          sx={{
            "& .MuiTab-root": {
              minHeight: 52,
              fontWeight: 600,
              letterSpacing: "0.08em",
              px: 2.5,
            },
          }}
        >
          <Tab
            value="projects"
            label="Projects"
            icon={<WorkOutlineIcon fontSize="small" />}
            iconPosition="start"
          />
          <Tab
            value="blogs"
            label="Blogs"
            icon={<ArticleOutlinedIcon fontSize="small" />}
            iconPosition="start"
          />
          <Tab
            value="skills"
            label="Skills"
            icon={<BuildOutlinedIcon fontSize="small" />}
            iconPosition="start"
          />
          <Tab
            value="messages"
            label="Messages"
            icon={<MailOutlineIcon fontSize="small" />}
            iconPosition="start"
          />
        </Tabs>
      </Box>

      {tab === "projects" && (
        <Box
          sx={{
            "& > .MuiContainer-root": {
              py: 0,
              px: 0,
            },
          }}
        >
          <Stack
            direction="row"
            sx={{ justifyContent: "flex-end", mb: 2 }}
          >
            <Button
              component={Link}
              to="/projects"
              variant="outlined"
              color="inherit"
              size="small"
              endIcon={<OpenInNewIcon fontSize="small" />}
            >
              View all projects
            </Button>
          </Stack>
          <AddProjectForm />
        </Box>
      )}

      {tab === "blogs" && (
        <Box
          sx={{
            "& > .MuiContainer-root": {
              py: 0,
              px: 0,
            },
          }}
        >
          <Stack
            direction="row"
            sx={{ justifyContent: "flex-end", mb: 2 }}
          >
            <Button
              component={Link}
              to="/blogs"
              variant="outlined"
              color="inherit"
              size="small"
              endIcon={<OpenInNewIcon fontSize="small" />}
            >
              View all blogs
            </Button>
          </Stack>
          <AddBlogForm />
        </Box>
      )}

      {tab === "skills" && (
        <Grid container spacing={3}>
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              "& > .MuiContainer-root": { px: 0, maxWidth: "none" },
              "& > .MuiContainer-root > .MuiBox-root": { py: 0 },
              "& > .MuiContainer-root > .MuiBox-root > .MuiPaper-root": {
                border: 1,
                borderColor: "divider",
              },
            }}
          >
            <AddSkill />
          </Grid>
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              "& > .MuiContainer-root": { px: 0, maxWidth: "none" },
              "& > .MuiContainer-root > .MuiBox-root": { py: 0 },
              "& > .MuiContainer-root > .MuiBox-root > .MuiPaper-root": {
                border: 1,
                borderColor: "divider",
              },
            }}
          >
            <DeleteSkill />
          </Grid>
        </Grid>
      )}

      {tab === "messages" && (
        <Box
          sx={{
            "& > .MuiContainer-root": {
              py: 0,
              px: 0,
            },
          }}
        >
          <Contacts />
        </Box>
      )}
    </Container>
  );
}
