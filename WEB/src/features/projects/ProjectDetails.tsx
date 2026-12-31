import { useNavigate, useParams } from "react-router";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CodeIcon from "@mui/icons-material/Code";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import StarIcon from "@mui/icons-material/Star";
import { useGetProjectBySlug } from "../../lib/hooks/useProjects";
import { formatDate } from "../../lib/common";
import { useCurrentUser } from "../../lib/hooks/useUser";
import DeleteProject from "./DeleteProject";

export default function ProjectDetails() {
  const { slug = "" } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data: project, isLoading, error } = useGetProjectBySlug(slug);
  const currentUser = useCurrentUser();

  if (isLoading) {
    return (
      <Container maxWidth="md" sx={{ py: "32px" }}>
        <Skeleton
          variant="rectangular"
          sx={{ height: { xs: 220, md: 320 }, mb: "32px" }}
        />
        <Skeleton height={20} />
        <Skeleton height={20} />
        <Skeleton width="80%" height={20} />
      </Container>
    );
  }

  if (error || !project) {
    return (
      <Container maxWidth="md" sx={{ py: "64px" }}>
        <Alert severity={error ? "error" : "info"} variant="outlined">
          {error
            ? error.message || "Couldn't load this project. Refresh the page or try again later."
            : "This project doesn't exist or was removed."}
        </Alert>
      </Container>
    );
  }

  const createdDate = formatDate(project.createdAt);
  const updatedDate = formatDate(project.updatedAt);

  const headerSx = project.imageUrl
    ? ((theme: import("@mui/material/styles").Theme) => {
        const paper = (theme.vars ?? theme).palette.background.paper;
        const fade = `linear-gradient(to top, color-mix(in srgb, ${paper} 95%, transparent) 0%, color-mix(in srgb, ${paper} 65%, transparent) 55%, color-mix(in srgb, ${paper} 25%, transparent) 100%)`;
        return {
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          minHeight: { xs: 220, sm: 280, md: 340 },
          p: { xs: "20px", md: "40px" },
          border: 1,
          borderColor: "divider",
          borderBottom: 3,
          borderBottomColor: "secondary.main",
          bgcolor: "background.paper",
          backgroundImage: `${fade}, url("${project.imageUrl}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        };
      })
    : {
        pl: { xs: "16px", md: "24px" },
        borderLeft: 3,
        borderColor: "secondary.main",
      };

  return (
    <Container
      component="article"
      maxWidth="md"
      sx={{ py: { xs: "16px", md: "24px" }, pb: "80px" }}
    >
      <Button
        color="inherit"
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{
          mb: "16px",
          px: 0,
          py: "8px",
          color: "text.secondary",
          "&:hover": { color: "primary.main", bgcolor: "transparent" },
          "&:focus-visible": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: 2,
          },
        }}
      >
        Back
      </Button>

      {currentUser.data?.role === "Admin" && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1.5,
            mb: "16px",
          }}
        >
          <Button
            variant="outlined"
            onClick={() =>
              navigate(`/project/update/${encodeURIComponent(project.slug)}`)
            }
          >
            Update project
          </Button>

          <DeleteProject id={project.id} title={project.title} />
        </Box>
      )}

      <Box
        component="header"
        sx={(theme) => ({
          mb: "32px",
          ...(typeof headerSx === "function" ? headerSx(theme) : headerSx),
        })}
      >
        {project.isFeatured && (
          <Box sx={{ mb: 1.5 }}>
            <Chip
              icon={<StarIcon fontSize="small" />}
              label="Featured"
              size="small"
              color="secondary"
            />
          </Box>
        )}

        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontSize: { xs: 28, sm: 36, md: 44 },
            lineHeight: 1.1,
            letterSpacing: "-0.01em",
            wordBreak: "break-word",
            maxWidth: project.imageUrl ? 640 : undefined,
          }}
        >
          {project.title}
        </Typography>

        {(createdDate || updatedDate) && (
          <Stack
            direction="row"
            spacing={2}
            sx={{ mt: "16px", flexWrap: "wrap", fontSize: 14, color: "text.secondary" }}
          >
            {createdDate && (
              <Box component="time" dateTime={project.createdAt}>
                {createdDate}
              </Box>
            )}
            {updatedDate && (
              <Box component="time" dateTime={project.updatedAt ?? undefined}>
                Updated {updatedDate}
              </Box>
            )}
          </Stack>
        )}
      </Box>

      {(project.liveUrl || project.repositoryUrl) && (
        <Stack
          direction="row"
          spacing={2}
          sx={{ mb: "24px", flexWrap: "wrap", rowGap: 1.5 }}
        >
          {project.liveUrl && (
            <Button
              component="a"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              startIcon={<OpenInNewIcon />}
            >
              Live demo
            </Button>
          )}
          {project.repositoryUrl && (
            <Button
              component="a"
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              color="inherit"
              startIcon={<CodeIcon />}
            >
              Source code
            </Button>
          )}
        </Stack>
      )}

      {!!project.technologies?.length && (
        <Stack
          direction="row"
          sx={{ flexWrap: "wrap", gap: "8px", mb: "24px" }}
        >
          {project.technologies.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              variant="outlined"
              sx={{
                borderColor: "divider",
                "&:hover": { borderColor: "secondary.main" },
              }}
            />
          ))}
        </Stack>
      )}

      <Typography
        variant="h6"
        component="p"
        color="text.secondary"
        sx={{ mb: "24px", fontWeight: 400, maxWidth: 720 }}
      >
        {project.summary}
      </Typography>

      {project.description && (
        <Typography
          component="div"
          sx={{
            maxWidth: 720,
            fontSize: { xs: 17, md: 18 },
            lineHeight: { xs: "28px", md: "32px" },
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
          }}
        >
          {project.description}
        </Typography>
      )}
    </Container>
  );
}
