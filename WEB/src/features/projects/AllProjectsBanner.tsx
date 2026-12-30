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

const PAGE_SIZE = 3;

export default function AllProjectsBanner() {
  const [page, setPage] = useState(1);
  const { data, isPending, isError, error } = useGetAllProjects({
    page,
    pageSize: PAGE_SIZE,
  });

  return (
    <Box component="section" sx={{ py: 5 }}>
      <SectionHeader>Projects</SectionHeader>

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
          No projects found.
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
    </Box>
  );
}
