import { useForm } from "react-hook-form";
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { CreateContactDTO } from "../../lib/types/contact";
import { useCreateContact } from "../../lib/hooks/useContact";

export default function CreateContact() {
  const contact = useCreateContact();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateContactDTO>({
    defaultValues: { fullName: "", email: "", message: "" },
  });

  const onSubmit = (values: CreateContactDTO) => {
    contact.mutate(
      {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      },
      { onSuccess: () => reset() },
    );
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 8 } }}>
      <Paper
        variant="outlined"
        sx={{ p: { xs: 3, sm: 5 }, borderColor: "divider" }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1">
            Get in touch
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Send me a message and I'll get back to you soon.
          </Typography>
        </Box>

        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2.5}>
            <TextField
              label="Full name"
              autoComplete="name"
              disabled={contact.isPending}
              {...register("fullName", {
                validate: (v) =>
                  v.trim().length > 0 || "Full name is required",
                maxLength: { value: 36, message: "Max 36 characters" },
              })}
              error={!!errors.fullName}
              helperText={errors.fullName?.message}
            />

            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              disabled={contact.isPending}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <TextField
              label="Message"
              multiline
              minRows={5}
              disabled={contact.isPending}
              {...register("message", {
                validate: (v) => v.trim().length > 0 || "Message is required",
                maxLength: { value: 2048, message: "Max 2048 characters" },
              })}
              error={!!errors.message}
              helperText={errors.message?.message}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              loading={contact.isPending}
              sx={{ py: 1.4 }}
            >
              Send message
            </Button>

            {contact.isError && (
              <Alert
                severity="error"
                variant="outlined"
                onClose={() => contact.reset()}
              >
                {contact.error.message}
              </Alert>
            )}
            {contact.isSuccess && (
              <Alert
                severity="success"
                variant="outlined"
                onClose={() => contact.reset()}
              >
                {contact.data}
              </Alert>
            )}
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}
