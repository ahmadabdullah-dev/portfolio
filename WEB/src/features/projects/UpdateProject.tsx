import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router";
import { Controller, useForm, useWatch } from "react-hook-form";
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Container,
  FormControlLabel,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  useGetProjectBySlug,
  useUpdateProject,
} from "../../lib/hooks/useProjects";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const validateOptionalUrl = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === "http:" ||
      parsed.protocol === "https:" ||
      "Use a valid http:// or https:// URL"
    );
  } catch {
    return "Use a valid http:// or https:// URL";
  }
};

type FormValues = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  image: File | null;
  repositoryUrl: string;
  liveUrl: string;
  technologies: string[];
  isFeatured: boolean;
  displayOrder: string;
};

export default function UpdateProject() {
  const { slug = "" } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data: project, isLoading, isError, error } = useGetProjectBySlug(slug);
  const update = useUpdateProject();

  const { control, handleSubmit } = useForm<FormValues>({
    values: project && {
      title: project.title ?? "",
      slug: project.slug ?? "",
      summary: project.summary ?? "",
      description: project.description ?? "",
      image: null,
      repositoryUrl: project.repositoryUrl ?? "",
      liveUrl: project.liveUrl ?? "",
      technologies: project.technologies ?? [],
      isFeatured: project.isFeatured ?? false,
      displayOrder: String(project.displayOrder ?? 0),
    },
    resetOptions: { keepDirtyValues: true },
  });

  const image = useWatch({ control, name: "image" });
  const preview = useMemo(
    () => (image ? URL.createObjectURL(image) : null),
    [image],
  );

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const onSubmit = (values: FormValues) => {
    if (!project) return;
    const newSlug = values.slug.trim();

    update.mutate(
      {
        id: project.id,
        title: values.title.trim(),
        slug: newSlug,
        summary: values.summary.trim(),
        description: values.description.trim(),
        image: values.image ?? undefined,
        repositoryUrl: values.repositoryUrl.trim(),
        liveUrl: values.liveUrl.trim(),
        technologies: values.technologies,
        isFeatured: values.isFeatured,
        displayOrder: Number(values.displayOrder || 0),
      },
      {
        onSuccess: () => navigate(`/project/${encodeURIComponent(newSlug)}`),
      },
    );
  };

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !project) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity={isError ? "error" : "info"} variant="outlined">
          {isError
            ? error?.message || "Couldn't load this project. Refresh the page or try again later."
            : "This project doesn't exist or was removed."}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Typography variant="h3" sx={{ mb: 4 }}>
        Update project
      </Typography>

      <Paper
        component="form"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        sx={{ p: { xs: 3, sm: 4 }, border: 1, borderColor: "divider" }}
      >
        <Stack
          component="fieldset"
          disabled={update.isPending}
          spacing={3}
          sx={{ border: 0, p: 0, m: 0, minWidth: 0 }}
        >
          {update.isError && (
            <Alert severity="error" onClose={() => update.reset()}>
              {update.error.message}
            </Alert>
          )}

          <Controller
            name="title"
            control={control}
            rules={{
              validate: (v) => v.trim().length > 0 || "Title is required",
              maxLength: { value: 100, message: "Use 100 characters or fewer" },
            }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Title"
                fullWidth
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="slug"
            control={control}
            rules={{
              validate: (v) => {
                const trimmed = v.trim();
                if (!trimmed) return "Slug is required";
                if (!SLUG_PATTERN.test(trimmed))
                  return "Lowercase letters, numbers and hyphens only";
                return true;
              },
              maxLength: { value: 100, message: "Use 100 characters or fewer" },
            }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Slug"
                fullWidth
                error={!!fieldState.error}
                helperText={fieldState.error?.message ?? "e.g. my-app"}
              />
            )}
          />

          <Controller
            name="summary"
            control={control}
            rules={{
              validate: (v) => v.trim().length > 0 || "Summary is required",
              maxLength: { value: 250, message: "Use 250 characters or fewer" },
            }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Summary"
                fullWidth
                multiline
                minRows={2}
                error={!!fieldState.error}
                helperText={
                  fieldState.error?.message ?? "Short text shown on cards."
                }
              />
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Description"
                fullWidth
                multiline
                minRows={6}
                error={!!fieldState.error}
                helperText={
                  fieldState.error?.message ??
                  "Optional. Shown on the project detail page."
                }
              />
            )}
          />

          <Controller
            name="image"
            control={control}
            rules={{
              validate: (file) => {
                if (!file) return true;
                if (!ALLOWED_TYPES.includes(file.type))
                  return "Use a JPG, PNG or WEBP image";
                if (file.size > MAX_IMAGE_SIZE)
                  return "Image must be 5 MB or smaller";
                return true;
              },
            }}
            render={({ field: { onChange }, fieldState }) => (
              <Box>
                {(project.imageUrl || preview) && (
                  <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                    {[
                      { label: "Current image", src: project.imageUrl },
                      { label: "New image", src: preview },
                    ]
                      .filter((img) => img.src)
                      .map((img) => (
                        <Box key={img.label} sx={{ flex: 1, minWidth: 0 }}>
                          <Typography variant="caption" color="text.secondary">
                            {img.label}
                          </Typography>
                          <Box
                            component="img"
                            src={img.src!}
                            alt={img.label}
                            sx={{
                              display: "block",
                              width: "100%",
                              aspectRatio: "16 / 9",
                              objectFit: "cover",
                              mt: 1,
                              border: 1,
                              borderColor: "divider",
                            }}
                          />
                        </Box>
                      ))}
                  </Stack>
                )}

                <Stack direction="row" spacing={2}>
                  <Button component="label" variant="outlined" color="inherit">
                    {project.imageUrl || preview ? "Change image" : "Choose image"}
                    <input
                      hidden
                      type="file"
                      accept={ALLOWED_TYPES.join(",")}
                      onChange={(e) => {
                        onChange(e.target.files?.[0] ?? null);
                        e.target.value = "";
                      }}
                    />
                  </Button>

                  {preview && (
                    <Button color="inherit" onClick={() => onChange(null)}>
                      Undo change
                    </Button>
                  )}
                </Stack>

                <Typography
                  variant="caption"
                  color={fieldState.error ? "error" : "text.secondary"}
                  sx={{ display: "block", mt: 1 }}
                >
                  {fieldState.error?.message ??
                    "Optional. JPG, PNG or WEBP, up to 5 MB."}
                </Typography>
              </Box>
            )}
          />

          <Controller
            name="repositoryUrl"
            control={control}
            rules={{ validate: validateOptionalUrl }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Repository URL"
                fullWidth
                error={!!fieldState.error}
                helperText={fieldState.error?.message ?? "Optional."}
              />
            )}
          />

          <Controller
            name="liveUrl"
            control={control}
            rules={{ validate: validateOptionalUrl }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Live URL"
                fullWidth
                error={!!fieldState.error}
                helperText={fieldState.error?.message ?? "Optional."}
              />
            )}
          />

          <Controller
            name="technologies"
            control={control}
            rules={{
              validate: (items) =>
                items.every((t) => t.length <= 50) ||
                "Each technology must be 50 characters or fewer",
            }}
            render={({ field, fieldState }) => (
              <Autocomplete<string, true, false, true>
                multiple
                freeSolo
                autoSelect
                options={[]}
                value={field.value}
                onChange={(_, value) =>
                  field.onChange(
                    Array.from(
                      new Set(value.map((t) => t.trim()).filter(Boolean)),
                    ),
                  )
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Technologies"
                    error={!!fieldState.error}
                    helperText={
                      fieldState.error?.message ??
                      "Optional. Press Enter to add a technology."
                    }
                  />
                )}
              />
            )}
          />

          <Controller
            name="displayOrder"
            control={control}
            rules={{
              validate: (v) => {
                if (v.trim() === "") return true;
                const parsed = Number(v);
                return Number.isInteger(parsed) || "Enter a whole number";
              },
            }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                type="number"
                label="Display order"
                fullWidth
                error={!!fieldState.error}
                helperText={
                  fieldState.error?.message ??
                  "Lower numbers appear first (default 0)."
                }
              />
            )}
          />

          <Controller
            name="isFeatured"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                    color="secondary"
                  />
                }
                label="Featured project"
              />
            )}
          />

          <Stack direction="row" spacing={2}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={update.isPending}
              startIcon={
                update.isPending && (
                  <CircularProgress size={18} color="inherit" />
                )
              }
              sx={{ flex: 1 }}
            >
              {update.isPending ? "Saving changes" : "Save changes"}
            </Button>

            <Button
              size="large"
              color="inherit"
              variant="outlined"
              onClick={() => navigate(-1)}
              disabled={update.isPending}
            >
              Cancel
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Container>
  );
}
