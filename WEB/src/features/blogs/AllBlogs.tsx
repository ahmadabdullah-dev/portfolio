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
import { useGetAllBlogs } from "../../lib/hooks/useBlogs";
import { formatDate } from "../../lib/common";
import SectionHeader from "../../app/shared/SectionHeader";

const PAGE_SIZE = 12;

export default function AllBlogs() {
  const [page, setPage] = useState(1);
  const { data, isPending, isError, error } = useGetAllBlogs({
    page,
    pageSize: PAGE_SIZE,
  });

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <SectionHeader component="h1" variant="h2">
        Blogs
      </SectionHeader>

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
          No blogs found.
        </Alert>
      )}

      {!isPending && !isError && !!data?.items.length && (
        <>
          <Grid container spacing={3}>
            {data.items.map((blog) => {
              const date = formatDate(blog.createdAt);
              return (
                <Grid key={blog.id} size={{ xs: 12, sm: 6, lg: 4 }}>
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
                      to={`/blog/${encodeURIComponent(blog.slug)}`}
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
                      {blog.imageUrl && (
                        <CardMedia
                          component="img"
                          image={blog.imageUrl}
                          alt={blog.title}
                          loading="lazy"
                          sx={{ aspectRatio: "16 / 9", filter: "grayscale(0.4)" }}
                        />
                      )}
                      <CardContent sx={{ flexGrow: 1 }}>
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
                        <Typography
                          variant="h6"
                          component="h3"
                          sx={{ mt: 0.5, fontWeight: 600 }}
                        >
                          {blog.title}
                        </Typography>
                        {!!blog.tags?.length && (
                          <Stack
                            direction="row"
                            sx={{ flexWrap: "wrap", gap: 0.5, mt: 1.5 }}
                          >
                            {blog.tags.map((tag) => (
                              <Chip
                                key={tag}
                                label={tag}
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
