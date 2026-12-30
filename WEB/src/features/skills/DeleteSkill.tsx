import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Container,
  Paper,
  Typography,
  Box,
  Stack,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { useDeleteSkill } from "../../lib/hooks/useSkill";
import type { SkillDto } from "../../lib/types/skill";

export default function DeleteSkill() {
  const deleteSkill = useDeleteSkill();
  const [pendingSkill, setPendingSkill] = useState<SkillDto | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SkillDto>({
    defaultValues: { category: "", name: "" },
  });

  const onSubmit = (creds: SkillDto) => {
    setPendingSkill({
      category: creds.category.trim(),
      name: creds.name.trim(),
    });
  };

  const confirmDelete = () => {
    if (!pendingSkill) return;
    deleteSkill.mutate(pendingSkill, {
      onSuccess: () => {
        setPendingSkill(null);
        reset();
      },
      onError: () => setPendingSkill(null),
    });
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: 6 }}>
        <Paper sx={{ p: 4, border: 1, borderColor: "divider" }}>
          <Typography variant="h3" component="h2" sx={{ mb: 3 }}>
            Delete Skill
          </Typography>

          <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2.5}>
              <TextField
                label="Category"
                fullWidth
                {...register("category", {
                  validate: (v) =>
                    v.trim().length > 0 || "Category is required",
                })}
                error={!!errors.category}
                helperText={errors.category?.message}
                disabled={deleteSkill.isPending}
              />
              <TextField
                label="Name"
                fullWidth
                {...register("name", {
                  validate: (v) => v.trim().length > 0 || "Name is required",
                })}
                error={!!errors.name}
                helperText={errors.name?.message}
                disabled={deleteSkill.isPending}
              />
              <Button
                type="submit"
                color="error"
                variant="contained"
                size="large"
                fullWidth
                disabled={deleteSkill.isPending}
              >
                Delete skill
              </Button>
              {deleteSkill.error && (
                <Alert
                  severity="error"
                  variant="outlined"
                  onClose={() => deleteSkill.reset()}
                >
                  {deleteSkill.error.message}
                </Alert>
              )}
              {deleteSkill.isSuccess && (
                <Alert
                  severity="success"
                  variant="outlined"
                  onClose={() => deleteSkill.reset()}
                >
                  {deleteSkill.data}
                </Alert>
              )}
            </Stack>
          </Box>
        </Paper>
      </Box>

      <Dialog
        open={!!pendingSkill}
        onClose={() => !deleteSkill.isPending && setPendingSkill(null)}
      >
        <DialogTitle>Delete skill?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {pendingSkill
              ? `"${pendingSkill.name}" in "${pendingSkill.category}" will be permanently deleted. `
              : ""}
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            color="inherit"
            onClick={() => setPendingSkill(null)}
            disabled={deleteSkill.isPending}
          >
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={confirmDelete}
            disabled={deleteSkill.isPending}
            startIcon={
              deleteSkill.isPending && (
                <CircularProgress size={16} color="inherit" />
              )
            }
          >
            {deleteSkill.isPending ? "Deleting" : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
