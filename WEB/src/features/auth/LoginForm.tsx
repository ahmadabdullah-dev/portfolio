import { useForm } from "react-hook-form";
import {
  Box,
  Stack,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Typography,
} from "@mui/material";
import { useLogin } from "../../lib/hooks/useAuth";
import type { LoginDTO } from "../../lib/types/auth";

type LoginFormProps = {
  email: string;
  isPersistence: boolean;
  onBack?: () => void;
};

export default function LoginForm({
  email,
  isPersistence,
  onBack,
}: LoginFormProps) {
  const login = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDTO>({
    defaultValues: { email, code: "", isPersistence },
  });

  const onSubmit = (creds: LoginDTO) => {
    login.mutate({ ...creds, code: creds.code.trim() });
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2.5}>
        <Typography variant="body2" color="text.secondary">
          Enter the verification code sent to {email}
        </Typography>

        <TextField
          label="Verification code"
          autoComplete="one-time-code"
          fullWidth
          disabled={login.isPending}
          {...register("code", {
            validate: (v) =>
              v.trim().length > 0 || "Verification code is required",
          })}
          error={!!errors.code}
          helperText={errors.code?.message}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={login.isPending}
          startIcon={
            login.isPending && <CircularProgress size={18} color="inherit" />
          }
        >
          {login.isPending ? "Verifying" : "Verify"}
        </Button>

        {onBack && (
          <Button
            color="inherit"
            variant="outlined"
            fullWidth
            disabled={login.isPending}
            onClick={onBack}
          >
            Change email or resend code
          </Button>
        )}

        {login.error && (
          <Alert
            severity="error"
            variant="outlined"
            onClose={() => login.reset()}
          >
            {login.error.message}
          </Alert>
        )}
      </Stack>
    </Box>
  );
}
