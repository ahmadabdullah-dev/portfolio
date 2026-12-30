import { Navigate, Outlet, useLocation } from "react-router";
import { useCurrentUser } from "../../lib/hooks/useUser";
import LoadingState from "../shared/LoadingState";

const ALLOWED_ROLES = ["Admin"];

export default function RequireAdminRole() {
  const currentUser = useCurrentUser();
  const location = useLocation();

  if (currentUser.isLoading) {
    return <LoadingState label="Checking permissions..." />;
  }

  const role = currentUser.data?.role;

  if (currentUser.isError || !role || !ALLOWED_ROLES.includes(role)) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
