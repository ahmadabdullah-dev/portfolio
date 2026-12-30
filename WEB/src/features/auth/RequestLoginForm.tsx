import { useForm } from "react-hook-form";
import { useState } from "react";
import LoginForm from "./LoginForm";
import {
  Container,
  Box,
  Paper,
  Typography,
  Stack,
  TextField,
  InputAdornment,
  IconButton,
  FormControlLabel,
  Checkbox,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import type { RequestLoginDTO } from "../../lib/types/auth";
import { useRequestLogin } from "../../lib/hooks/useAuth";

export default function RequestLoginForm() {
  const requestLogin = useRequestLogin();

  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors },
  } = useForm<RequestLoginDTO>({
    defaultValues: { email: "", password: "" },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isPersistence, setIsPersistence] = useState(false);
  const [verifyEmail, setVerifyEmail] = useState<string | null>(null);

  const onSubmit = (creds: RequestLoginDTO) => {
    requestLogin.mutate(creds, {
      onSuccess: () => setVerifyEmail(creds.email),
      onError: () => resetField("password"),
    });
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 4,
        }}
      >
        <Paper
          sx={{
            p: { xs: 3, sm: 4 },
            width: "100%",
            border: 1,
            borderColor: "divider",
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{ mb: 3, textAlign: "center" }}
          >
            Login
          </Typography>

          {verifyEmail ? (
            <LoginForm
              email={verifyEmail}
              isPersistence={isPersistence}
              onBack={() => {
                setVerifyEmail(null);
                requestLogin.reset();
              }}
            />
          ) : (
            <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={2.5}>
                <TextField
                  label="Email"
                  type="email"
                  autoComplete="email"
                  fullWidth
                  disabled={requestLogin.isPending}
                  {...register("email", { required: "Email is required" })}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
                <TextField
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  disabled={requestLogin.isPending}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                  })}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  fullWidth
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            onClick={() => setShowPassword((v) => !v)}
                            edge="end"
                            disabled={requestLogin.isPending}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={isPersistence}
                      color="secondary"
                      disabled={requestLogin.isPending}
                      onChange={(e) => setIsPersistence(e.target.checked)}
                    />
                  }
                  label="Remember me"
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={requestLogin.isPending}
                  startIcon={
                    requestLogin.isPending && (
                      <CircularProgress size={18} color="inherit" />
                    )
                  }
                >
                  {requestLogin.isPending ? "Sending code" : "Send login code"}
                </Button>

                {requestLogin.error && (
                  <Alert
                    severity="error"
                    variant="outlined"
                    onClose={() => requestLogin.reset()}
                  >
                    {requestLogin.error.message}
                  </Alert>
                )}
              </Stack>
            </Box>
          )}
        </Paper>
      </Box>
    </Container>
  );
}
