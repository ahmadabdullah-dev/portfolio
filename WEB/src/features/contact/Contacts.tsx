import { useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Grid,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import type { PaginationParams } from "../../lib/types/common";
import { useGetAllContacts } from "../../lib/hooks/useContact";
import { formatDate } from "../../lib/common";
import SectionHeader from "../../app/shared/SectionHeader";

export default function Contacts() {
  const [pagination, setPagination] = useState<PaginationParams>({
    page: 1,
    pageSize: 9,
  });
  const {
    data: list,
    isLoading,
    isError,
    error,
  } = useGetAllContacts(pagination);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <SectionHeader>Messages</SectionHeader>

      {isLoading && (
        <Box sx={{ py: 6, display: "flex", justifyContent: "center" }}>
          <CircularProgress color="secondary" />
        </Box>
      )}

      {!isLoading && (isError || !list) && (
        <Alert severity="error" variant="outlined">
          {error?.message ?? "Unable to load messages."}
        </Alert>
      )}

      {!isLoading && !isError && list && list.items.length === 0 && (
        <Alert severity="info" variant="outlined">
          No messages yet.
        </Alert>
      )}

      {!isLoading && !isError && list && list.items.length > 0 && (
        <>
          <Grid container spacing={3}>
            {list.items.map((c) => {
              const date = formatDate(c.sentAt);
              return (
                <Grid
                  key={`${c.email}-${c.sentAt}`}
                  size={{ xs: 12, sm: 6, md: 4 }}
                >
                  <Card
                    variant="outlined"
                    sx={{
                      height: "100%",
                      transition: "border-color .15s, transform .15s",
                      "&:hover": {
                        borderColor: "secondary.main",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    <CardContent>
                      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                        <Avatar
                          sx={{
                            bgcolor: "secondary.main",
                            color: "secondary.contrastText",
                            borderRadius: 0,
                          }}
                        >
                          {c.fullName.charAt(0).toUpperCase()}
                        </Avatar>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography noWrap sx={{ fontWeight: 600 }}>
                            {c.fullName}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            noWrap
                          >
                            {c.email}
                          </Typography>
                        </Box>
                      </Stack>

                      <Typography
                        variant="body2"
                        sx={{
                          mb: 2,
                          whiteSpace: "pre-line",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {c.message}
                      </Typography>

                      {date && (
                        <Typography variant="caption" color="text.secondary">
                          {date}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          {list.totalPages > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
              <Pagination
                count={list.totalPages}
                page={list.currentPage}
                onChange={(_, page) => setPagination((p) => ({ ...p, page }))}
                shape="rounded"
                color="secondary"
              />
            </Box>
          )}
        </>
      )}
    </Container>
  );
}
