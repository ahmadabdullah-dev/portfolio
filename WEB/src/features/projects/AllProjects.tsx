import { useState } from "react";
import { Link } from "react-router";
import {
  Alert,
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  Pagination,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { useGetAllProjects } from "../../lib/hooks/useProjects";
import { formatDate } from "../../lib/common";
import SectionHeader from "../../app/shared/SectionHeader";

const PAGE_SIZE = 12;

type FilterValue = "all" | "featured";

export default function AllProjects() {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<FilterValue>("all");

  const { data, isPending, isError, error } = useGetAllProjects({
    page,
    pageSize: PAGE_SIZE,
    ...(filter === "featured" ? { isFeatured: true } : {}),
  });

  const handleFilterChange = (next: FilterValue) => {
    setFilter(next);
    setPage(1);
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <SectionHeader component="h1" variant="h2">
        Projects
      </SectionHeader>

      <Stack direction="row" spacing={1} sx={{ mb: 4, flexWrap: "wrap" }}>
        <Chip
          label="All"
          clickable
          color={filter === "all" ? "secondary" : "default"}
          variant={filter === "all" ? "filled" : "outlined"}
          aria-pressed={filter === "all"}
          onClick={() => handleFilterChange("all")}
        />
        <Chip
          icon={<StarIcon fontSize="small" />}
          label="Featured"
          clickable
          color={filter === "featured" ? "secondary" : "default"}
          variant={filter === "featured" ? "filled" : "outlined"}
          aria-pressed={filter === "featured"}
          onClick={() => handleFilterChange("featured")}
        />
      </Stack>

      {isPending && (
        <Grid container spacing={3}>
          {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Skeleton
                variant="rectangular"
                height={300}
                sx={{ bgcolor: "divider" }}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {!isPending && isError && (
        <Alert severity="error" variant="outlined">
          {error.message}
        </Alert>
      )}

      {!isPending && !isError && !data?.items.length && (
        <Alert severity="info" variant="outlined">
          {filter === "featured"
            ? "No featured projects found."
            : "No projects found."}
        </Alert>
      )}

      {!isPending && !isError && !!data?.items.length && (
        <>
          <Grid container spacing={3}>
            {data.items.map((project) => {
              const date = formatDate(project.createdAt);
              return (
                <Grid key={project.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                  <Card
                    sx={{
                      height: "100%",
                      transition:
                        "border-color 200ms ease, transform 200ms ease",
                      "&:hover": {
                        borderColor: "secondary.main",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    <CardActionArea
                      component={Link}
                      to={`/project/${encodeURIComponent(project.slug)}`}
                      sx={{
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "stretch",
                        justifyContent: "flex-start",
                        "&.Mui-focusVisible": {
                          outline: "2px solid",
                          outlineColor: "secondary.main",
                          outlineOffset: -2,
                        },
                      }}
                    >
                      {project.imageUrl && (
                        <CardMedia
                          component="img"
                          image={project.imageUrl}
                          alt={project.title}
                          loading="lazy"
                          sx={{ aspectRatio: "16 / 9", filter: "grayscale(0.4)" }}
                        />
                      )}
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Stack
                          direction="row"
                          sx={{
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          {date && (
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                              }}
                            >
                              {date}
                            </Typography>
                          )}
                          {project.isFeatured && (
                            <Chip
                              icon={<StarIcon fontSize="small" />}
                              label="Featured"
                              size="small"
                              color="secondary"
                              variant="outlined"
                            />
                          )}
                        </Stack>

                        <Typography
                          variant="h6"
                          component="h3"
                          sx={{ mt: 0.5, fontWeight: 600 }}
                        >
                          {project.title}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 1 }}
                        >
                          {project.summary}
                        </Typography>

                        {!!project.technologies?.length && (
                          <Stack
                            direction="row"
                            sx={{ flexWrap: "wrap", gap: 0.5, mt: 1.5 }}
                          >
                            {project.technologies.map((tech) => (
                              <Chip
                                key={tech}
                                label={tech}
                                size="small"
                                variant="outlined"
                                sx={{
                                  color: "text.secondary",
                                  borderColor: "divider",
                                }}
                              />
                            ))}
                          </Stack>
                        )}
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          {data.totalPages > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
              <Pagination
                count={data.totalPages}
                page={data.currentPage}
                onChange={(_, p) => setPage(p)}
                color="secondary"
                shape="rounded"
              />
            </Box>
          )}
        </>
      )}
    </Container>
  );
}
