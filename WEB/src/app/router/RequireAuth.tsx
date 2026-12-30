import { Navigate, Outlet, useLocation } from "react-router";
import { useCurrentUser } from "../../lib/hooks/useUser";
import LoadingState from "../shared/LoadingState";

export default function RequireAuth() {
  const currentUser = useCurrentUser();
  const location = useLocation();

  if (currentUser.isLoading) {
    return <LoadingState label="Checking authentication..." />;
  }

  if (currentUser.isError || !currentUser.data) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
