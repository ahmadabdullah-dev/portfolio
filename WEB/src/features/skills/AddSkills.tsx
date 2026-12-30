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
} from "@mui/material";
import type { SkillDto } from "../../lib/types/skill";
import { useAddSkill } from "../../lib/hooks/useSkill";

export default function AddSkill() {
  const addSkillAsync = useAddSkill();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SkillDto>({
    defaultValues: { category: "", name: "" },
  });

  const onSubmit = (creds: SkillDto) => {
    addSkillAsync.mutate(
      { category: creds.category.trim(), name: creds.name.trim() },
      { onSuccess: () => reset() },
    );
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: 6 }}>
        <Paper sx={{ p: 4, border: 1, borderColor: "divider" }}>
          <Typography variant="h3" component="h2" sx={{ mb: 3 }}>
            Create Skill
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
                disabled={addSkillAsync.isPending}
              />
              <TextField
                label="Name"
                fullWidth
                {...register("name", {
                  validate: (v) => v.trim().length > 0 || "Name is required",
                })}
                error={!!errors.name}
                helperText={errors.name?.message}
                disabled={addSkillAsync.isPending}
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={addSkillAsync.isPending}
                startIcon={
                  addSkillAsync.isPending && (
                    <CircularProgress size={18} color="inherit" />
                  )
                }
              >
                {addSkillAsync.isPending ? "Adding" : "Add skill"}
              </Button>
              {addSkillAsync.error && (
                <Alert
                  severity="error"
                  variant="outlined"
                  onClose={() => addSkillAsync.reset()}
                >
                  {addSkillAsync.error.message}
                </Alert>
              )}
              {addSkillAsync.isSuccess && (
                <Alert
                  severity="success"
                  variant="outlined"
                  onClose={() => addSkillAsync.reset()}
                >
                  {addSkillAsync.data}
                </Alert>
              )}
            </Stack>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
