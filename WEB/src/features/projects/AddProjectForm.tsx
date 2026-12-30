import { useEffect, useMemo, useState } from "react";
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
import { useAddProject } from "../../lib/hooks/useProjects";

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

const defaultValues: FormValues = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  image: null,
  repositoryUrl: "",
  liveUrl: "",
  technologies: [],
  isFeatured: false,
  displayOrder: "0",
};

export default function AddProjectForm() {
  const { mutate, isPending } = useAddProject();
  const [feedback, setFeedback] = useState<{
    severity: "success" | "error";
    message: string;
  } | null>(null);

  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues,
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
    setFeedback(null);

    mutate(
      {
        title: values.title.trim(),
        slug: values.slug.trim(),
        summary: values.summary.trim(),
        description: values.description.trim() || null,
        image: values.image ?? null,
        repositoryUrl: values.repositoryUrl.trim() || null,
        liveUrl: values.liveUrl.trim() || null,
        technologies: values.technologies,
        isFeatured: values.isFeatured,
        displayOrder: Number(values.displayOrder || 0),
      },
      {
        onSuccess: (data) => {
          reset(defaultValues);
          setFeedback({
            severity: "success",
            message:
              typeof data === "string" ? data : "Project added successfully.",
          });
        },
        onError: (error) =>
          setFeedback({ severity: "error", message: error.message }),
      },
    );
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Typography variant="h3" sx={{ mb: 4 }}>
        Add project
      </Typography>

      <Paper
        component="form"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        sx={{ p: { xs: 3, sm: 4 }, border: 1, borderColor: "divider" }}
      >
        <Stack
          component="fieldset"
          disabled={isPending}
          spacing={3}
          sx={{ border: 0, p: 0, m: 0, minWidth: 0 }}
        >
          {feedback && (
            <Alert
              severity={feedback.severity}
              onClose={() => setFeedback(null)}
            >
              {feedback.message}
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
                {preview && (
                  <Box
                    component="img"
                    src={preview}
                    alt="Selected project cover"
                    sx={{
                      display: "block",
                      width: "100%",
                      maxHeight: 240,
                      objectFit: "contain",
                      mb: 2,
                      border: 1,
                      borderColor: "divider",
                    }}
                  />
                )}

                <Stack direction="row" spacing={2}>
                  <Button component="label" variant="outlined" color="inherit">
                    {preview ? "Change image" : "Choose image"}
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
                      Remove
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

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isPending}
            startIcon={
              isPending && <CircularProgress size={18} color="inherit" />
            }
          >
            {isPending ? "Adding project" : "Add project"}
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}
